import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import type { Pull } from '@/lib/pulls';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'America/New_York',
});

export default function PullCard({ pull, sizes }: { pull: Pull; sizes: string }) {
  return (
    <figure className="card-surface overflow-hidden">
      <div className="relative aspect-[3/4] bg-ink">
        <Image
          src={pull.imageUrl}
          alt={pull.card ? `${pull.card} pulled at ${pull.locationName}` : `A pull from ${pull.locationName}`}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </div>
      <figcaption className="space-y-1 p-4">
        {pull.card && <p className="font-bold leading-snug text-white">{pull.card}</p>}
        <p className="text-sm text-white/60">
          {pull.name ?? 'Anonymous'} · {dateFormat.format(new Date(pull.createdAt))}
        </p>
        <Link
          href={`/locations/${pull.locationSlug}`}
          className="flex items-center gap-1.5 text-sm font-semibold text-bolt hover:text-white"
        >
          <MapPin size={14} className="shrink-0" />
          Pulled at {pull.locationName}
        </Link>
      </figcaption>
    </figure>
  );
}
