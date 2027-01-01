import Link from 'next/link';
import { ArrowLeft, Printer } from 'lucide-react';
import { ads, adCategories, adGroups } from '@/public/assets/ad-catalog';
import { packIcons, headers, headerMachines, iconFile, headerFile } from '@/public/assets/still-catalog';
import AdGroupTile from '@/components/AdGroupTile';

export default function AssetsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-14 md:py-24">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
        <ArrowLeft size={16} /> Back to site
      </Link>
      <p className="mt-12 text-xs font-bold uppercase tracking-[0.24em] text-bolt">Creative library</p>
      <h1 className="display mt-4 text-5xl md:text-6xl">Assets</h1>
      <p className="mt-5 max-w-2xl text-lg text-white/65">
        Editable screen ads. Pick a collection to preview its animations, open a clean playback view, or render
        MP4s locally for your machine.
      </p>

      <p className="mt-4 text-sm text-white/55">
        {ads.length} displays in {adGroups.length} collections, with local exports in 5, 10, 15, 30, 45, or 60 seconds.
        Rendered videos stay in the Git-ignored exports folder; website downloads are not currently hosted.
      </p>
      <section className="mt-14" aria-labelledby="category-print">
        <h2 id="category-print" className="display text-3xl">Print</h2>
        <p className="mt-2 text-white/60">Flyers to print or save as PDF.</p>
        <Link
          href="/assets/host-flyer"
          className="card-surface mt-6 flex max-w-md items-center justify-between gap-4 p-5 hover:border-bolt/60"
        >
          <span>
            <span className="block font-bold">Host flyer</span>
            <span className="block text-sm text-white/60">One-page leave-behind for store owners (Letter)</span>
          </span>
          <Printer size={20} className="shrink-0 text-bolt" aria-hidden="true" />
        </Link>
      </section>

      <section className="mt-14" aria-labelledby="category-stills">
        <h2 id="category-stills" className="display text-3xl">Machine Images</h2>
        <p className="mt-2 text-white/60">Still images to download and upload to a machine.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            { href: '/assets/pack-icons', title: 'Pack icons', note: `${packIcons.length} product images`, src: iconFile(packIcons[0]) },
            { href: '/assets/headers', title: 'Machine headers', note: `${headers.length} designs, sized for VTM and BuzzBot`, src: headerFile(headers[0], headerMachines[0]) },
          ].map((tile) => (
            <Link key={tile.href} href={tile.href} className="card-surface overflow-hidden hover:border-bolt/60">
              {/* eslint-disable-next-line @next/next/no-img-element -- shown exactly as exported */}
              <img src={tile.src} alt="" className="h-40 w-full bg-white object-contain" />
              <span className="block p-4">
                <span className="block font-bold">{tile.title}</span>
                <span className="block text-sm text-white/60">{tile.note}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {adCategories.map((category) => {
        const groups = adGroups.filter((group) => group.category === category.id);
        return (
          <section key={category.id} className="mt-14" aria-labelledby={`category-${category.id}`}>
            <h2 id={`category-${category.id}`} className="display text-3xl">{category.title}</h2>
            <p className="mt-2 text-white/60">{category.description}</p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {groups.map((group) => (
                <AdGroupTile key={group.id} group={group} count={ads.filter((ad) => ad.group === group.id).length} />
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
