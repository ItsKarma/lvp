import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { packIcons, iconFile, iconWidth, iconHeight, iconScale } from '@/public/assets/still-catalog';

export const metadata: Metadata = { title: 'Pack Icons' };

export default function PackIconsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-14 md:py-24">
      <Link href="/assets" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
        <ArrowLeft size={16} /> All assets
      </Link>
      <h1 className="display mt-12 text-5xl md:text-6xl">Pack icons</h1>
      <p className="mt-5 max-w-2xl text-lg text-white/65">
        Product images, {iconWidth * iconScale} × {iconHeight * iconScale}, cropped to the pack like the booster photos. PNG has a
        transparent background; JPG is on white.
      </p>
      <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
        {packIcons.map((icon) => (
          <article key={icon.id} className="card-surface overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element -- shown exactly as exported */}
            <img src={iconFile(icon)} alt={icon.title} width={iconWidth * iconScale} height={iconHeight * iconScale} loading="lazy" className="h-auto w-full bg-white p-3" />
            <div className="p-4">
              <h2 className="font-bold">{icon.title}</h2>
              <p className="text-sm text-white/60">{icon.note}</p>
              <p className="mt-3 flex gap-4 text-sm font-semibold text-bolt">
                <a href={iconFile(icon)} download aria-label={`PNG, ${icon.title}`} className="underline">PNG</a>
                <a href={iconFile(icon, 'jpg')} download aria-label={`JPG, ${icon.title}`} className="underline">JPG</a>
              </p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
