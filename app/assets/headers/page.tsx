import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { headers, headerMachines, headerFile } from '@/public/assets/still-catalog';

export const metadata: Metadata = { title: 'Machine Headers' };

export default function HeadersPage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-14 md:py-24">
      <Link href="/assets" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
        <ArrowLeft size={16} /> All assets
      </Link>
      <h1 className="display mt-12 text-5xl md:text-6xl">Machine headers</h1>
      <p className="mt-5 max-w-2xl text-lg text-white/65">
        The image above the products on the machine screen. Each design comes in the exact shape for VTM and BuzzBot.
      </p>
      {headers.map((header) => (
        <section key={header.id} className="mt-12" aria-labelledby={`header-${header.id}`}>
          <h2 id={`header-${header.id}`} className="display text-3xl">{header.title}</h2>
          <p className="mt-1 text-white/60">{header.note}</p>
          <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-start">
            {headerMachines.map((machine) => (
              <figure key={machine.id} style={{ flex: machine.width / machine.height }}>
                {/* eslint-disable-next-line @next/next/no-img-element -- shown exactly as exported */}
                <img
                  src={headerFile(header, machine)}
                  alt={`${header.lines.join(' ')} header for ${machine.title}`}
                  width={machine.width * machine.scale}
                  height={machine.height * machine.scale}
                  loading="lazy"
                  className="h-auto w-full rounded-lg"
                />
                <figcaption className="mt-2 text-sm text-white/60">
                  {machine.title}, {machine.width * machine.scale} × {machine.height * machine.scale}{' '}
                  <a href={headerFile(header, machine)} download aria-label={`Download ${header.title} for ${machine.title}`} className="ml-2 font-semibold text-bolt underline">Download</a>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
