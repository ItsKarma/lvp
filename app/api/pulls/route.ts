import sharp from 'sharp';
import { NextResponse } from 'next/server';
import { pullLocations, savePendingPull } from '@/lib/pulls';
import { siteConfig } from '@/lib/site';

/** Vercel rejects request bodies over 4.5 MB. The form shrinks photos well under this first. */
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const MAX_SIDE = 1600;

function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

/** Trim, drop control characters, and cap the length of a free-text field. */
function cleanText(value: FormDataEntryValue | null, max: number) {
  if (typeof value !== 'string') return undefined;
  const text = value.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
  return text || undefined;
}

async function notifyReviewer(details: { machine: string; card?: string; name?: string }) {
  const project = process.env.NEXT_PUBLIC_FORMSPREE_PROJECT;
  // Only production emails, so testing locally or on previews does not fill the inbox.
  if (!project || process.env.VERCEL_ENV !== 'production') return;
  try {
    const response = await fetch(`https://formspree.io/p/${project}/f/pullSubmission`, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        _subject: 'New pull waiting for review',
        machine: details.machine,
        card: details.card ?? '',
        name: details.name ?? '',
        review: `${siteConfig.url}/pulls/review`,
      }),
    });
    if (!response.ok) console.error('Pull Wall notification failed', response.status, await response.text());
  } catch (error) {
    console.error('Pull Wall notification failed', error);
  }
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail('That upload did not come through. Please try again.');
  }

  // Honeypot: bots fill every field. Pretend it worked.
  if (cleanText(form.get('_gotcha'), 200)) return NextResponse.json({ ok: true });

  const location = pullLocations().find((item) => item.slug === form.get('location'));
  if (!location) return fail('Pick the machine you pulled it from.');
  if (form.get('permission') !== 'yes') return fail('Please confirm we can post your photo.');

  const photo = form.get('photo');
  if (!(photo instanceof File) || photo.size === 0) return fail('Add a photo of your pull.');
  if (photo.size > MAX_UPLOAD_BYTES) return fail('That photo is too large. Try a smaller one.');

  let image: { data: Buffer; info: sharp.OutputInfo };
  try {
    // rotate() applies the phone's orientation. Sharp drops all metadata (GPS included) by default.
    image = await sharp(Buffer.from(await photo.arrayBuffer()), { limitInputPixels: 50_000_000 })
      .rotate()
      .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer({ resolveWithObject: true });
  } catch {
    return fail('We could not read that photo. Try a JPG or PNG.');
  }

  const card = cleanText(form.get('card'), 60);
  const name = cleanText(form.get('name'), 30);

  try {
    await savePendingPull(image.data, {
      locationSlug: location.slug,
      card,
      name,
      width: image.info.width,
      height: image.info.height,
    });
  } catch (error) {
    console.error('Could not save pull', error);
    return fail('Something went wrong saving your pull. Please try again.', 500);
  }

  await notifyReviewer({ machine: location.name, card, name });
  return NextResponse.json({ ok: true });
}
