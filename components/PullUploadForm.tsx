'use client';

import { useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2 } from 'lucide-react';
import { fieldClass, labelClass } from '@/components/HostLeadForm';

interface PullUploadFormProps {
  locations: { slug: string; name: string }[];
}

/** Long side in pixels. Phone photos are 4-6 MB; this keeps uploads around 0.5 MB. */
const SHRINK_TO = 2000;

/**
 * Shrink the photo in the browser so it fits under the upload limit. The browser
 * applies the phone's rotation while drawing. If it cannot read the file
 * (some HEIC photos on desktop), send the original and let the server try.
 */
async function shrinkPhoto(file: File): Promise<Blob> {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const scale = Math.min(1, SHRINK_TO / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
    return blob ?? file;
  } catch {
    return file;
  }
}

export default function PullUploadForm({ locations }: PullUploadFormProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const data = new FormData(event.currentTarget);
    const photo = data.get('photo');
    if (!(photo instanceof File) || photo.size === 0) {
      setError('Add a photo of your pull.');
      return;
    }

    setStatus('sending');
    try {
      data.set('photo', await shrinkPhoto(photo), 'pull.jpg');
      const response = await fetch('/api/pulls', { method: 'POST', body: data });
      const result = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? 'Something went wrong. Please try again.');
      setStatus('sent');
    } catch (problem) {
      setStatus('idle');
      setError(problem instanceof Error ? problem.message : 'Something went wrong. Please try again.');
    }
  }

  function reset() {
    formRef.current?.reset();
    setPreview(null);
    setStatus('idle');
  }

  if (status === 'sent') {
    return (
      <div className="card-surface p-8 text-center">
        <CheckCircle2 size={44} className="mx-auto mb-4 text-mint" />
        <h3 className="display text-2xl text-white">Got it. Nice pull!</h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-white/70">
          Every photo is reviewed before it goes up, so yours will show on the wall once it is
          approved.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 text-sm font-bold uppercase tracking-[0.12em] text-bolt underline underline-offset-4 hover:text-white"
        >
          Share another
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="card-surface space-y-5 p-6 md:p-8">
      {/* Honeypot: real users never see or fill this. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div>
        <span className={labelClass}>Photo of your pull</span>
        <label
          htmlFor="photo"
          className="relative flex aspect-[4/3] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-white/20 bg-ink text-center transition-colors hover:border-bolt/60"
        >
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element -- local preview of the chosen file
            <img src={preview} alt="Your chosen photo" className="absolute inset-0 h-full w-full object-contain" />
          ) : (
            <>
              <Camera size={32} className="mb-2 text-bolt" />
              <span className="font-semibold text-white">Tap to choose a photo</span>
              <span className="mt-1 text-sm text-white/50">Just the card, please. No faces.</span>
            </>
          )}
        </label>
        <input
          id="photo"
          name="photo"
          type="file"
          accept="image/*"
          required
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            setPreview(file ? URL.createObjectURL(file) : null);
          }}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="location">
          Which machine did you pull it from?
        </label>
        <select id="location" name="location" required defaultValue="" className={fieldClass}>
          <option value="" disabled>
            Select a machine
          </option>
          {locations.map((location) => (
            <option key={location.slug} value={location.slug}>
              {location.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="card">
            What did you pull? <span className="font-normal text-white/45">(optional)</span>
          </label>
          <input
            id="card"
            name="card"
            type="text"
            maxLength={60}
            placeholder="Charizard ex SIR"
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="name">
            First name or handle <span className="font-normal text-white/45">(optional)</span>
          </label>
          <input id="name" name="name" type="text" maxLength={30} autoComplete="nickname" className={fieldClass} />
        </div>
      </div>

      <label className="flex items-start gap-3 text-sm leading-relaxed text-white/75">
        <input
          type="checkbox"
          name="permission"
          value="yes"
          required
          className="mt-1 h-4 w-4 shrink-0 accent-bolt"
        />
        I took this photo, and you can post it on the Pull Wall.
      </label>

      {error && (
        <p role="alert" className="rounded-xl bg-flare/15 px-4 py-3 text-sm font-bold text-flare">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full rounded-xl bg-bolt px-6 py-4 text-sm font-bold uppercase tracking-[0.06em] text-ink transition-colors hover:bg-bolt-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'sending' ? 'Uploading...' : 'Share my pull'}
      </button>

      <p className="text-center text-xs text-white/45">
        Photos are reviewed before they go up. Location info is removed from every photo.
      </p>
    </form>
  );
}
