/**
 * Pull Wall storage. Server only: it uses the Blob read-write token.
 *
 * Each pull is two files in the Vercel Blob store `lvp-pulls`:
 *   pulls/<status>/<id>.jpg   the photo, re-encoded with all metadata (GPS) stripped
 *   pulls/<status>/<id>.json  the details below
 * Approving renames both from pending/ to approved/. Rejecting deletes them.
 * Pending photos have unguessable URLs and are only shown on the review page.
 */
import { del, list, put, rename } from '@vercel/blob';
import { machineLocations } from '@/lib/locations';

export type PullStatus = 'pending' | 'approved';

export interface PullDetails {
  id: string;
  locationSlug: string;
  card?: string;
  name?: string;
  width: number;
  height: number;
  createdAt: string;
}

export interface Pull extends PullDetails {
  status: PullStatus;
  imageUrl: string;
  locationName: string;
}

const prefix = (status: PullStatus) => `pulls/${status}/`;

/** Machines people can say they pulled from. Coming soon locations have no packs yet. */
export function pullLocations() {
  return machineLocations
    .filter((location) => !location.comingSoon)
    .map((location) => ({ slug: location.slug, name: location.name }));
}

export async function savePendingPull(
  photo: Buffer,
  details: Omit<PullDetails, 'id' | 'createdAt'>,
) {
  const id = `${Date.now().toString(36)}-${crypto.randomUUID().replace(/-/g, '')}`;
  const full: PullDetails = { ...details, id, createdAt: new Date().toISOString() };
  const base = `${prefix('pending')}${id}`;
  await put(`${base}.jpg`, photo, { access: 'public', contentType: 'image/jpeg', addRandomSuffix: false });
  await put(`${base}.json`, JSON.stringify(full), {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: false,
  });
  return full;
}

/** Newest first. */
export async function listPulls(status: PullStatus): Promise<Pull[]> {
  const blobs: { pathname: string; url: string }[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: prefix(status), cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  const images = new Map<string, string>();
  const details: string[] = [];
  for (const blob of blobs) {
    const file = blob.pathname.slice(prefix(status).length);
    if (file.endsWith('.jpg')) images.set(file.slice(0, -4), blob.url);
    if (file.endsWith('.json')) details.push(blob.url);
  }

  const names = new Map(machineLocations.map((location) => [location.slug, location.name]));
  const pulls = await Promise.all(
    details.map(async (url): Promise<Pull | null> => {
      const response = await fetch(url);
      if (!response.ok) return null;
      const item = (await response.json()) as PullDetails;
      const imageUrl = images.get(item.id);
      if (!imageUrl) return null;
      return { ...item, status, imageUrl, locationName: names.get(item.locationSlug) ?? 'One of our machines' };
    }),
  );

  return pulls
    .filter((pull): pull is Pull => pull !== null)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** The public wall. Returns nothing instead of failing the page if storage is unreachable. */
export async function approvedPulls(limit?: number) {
  try {
    const pulls = await listPulls('approved');
    return limit ? pulls.slice(0, limit) : pulls;
  } catch (error) {
    console.error('Could not load the Pull Wall', error);
    return [];
  }
}

const validId = (id: string) => /^[a-z0-9]+-[a-f0-9]{32}$/.test(id);

export async function approvePull(id: string) {
  if (!validId(id)) throw new Error('Bad pull id');
  for (const ext of ['jpg', 'json']) {
    await rename(`${prefix('pending')}${id}.${ext}`, `${prefix('approved')}${id}.${ext}`, {
      access: 'public',
    });
  }
}

export async function deletePull(id: string, status: PullStatus) {
  if (!validId(id)) throw new Error('Bad pull id');
  await del([`${prefix(status)}${id}.jpg`, `${prefix(status)}${id}.json`]);
}
