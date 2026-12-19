import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import HostFlyer from '@/components/HostFlyer';
import PrintButton from '@/components/PrintButton';

// One full US Letter flyer. It lives under /assets, so it inherits noindex from
// app/assets/layout.tsx and the X-Robots-Tag header in next.config.ts, and it is not
// in the sitemap. Edit the flyer itself in components/HostFlyer.tsx.

export const metadata: Metadata = {
  title: 'Host Flyer',
};

export default function HostFlyerPage() {
  return (
    <main className="host-flyer-page host-flyer-letter min-h-screen px-4 py-10 md:px-6">
      <div className="host-flyer-toolbar mx-auto mb-8 flex max-w-[8.5in] flex-wrap items-center justify-between gap-4">
        <Link href="/assets" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
          <ArrowLeft size={16} /> All assets
        </Link>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/assets/host-flyer/half" className="text-sm text-white/70 underline hover:text-white">
            Half sheet (2 per page)
          </Link>
          <PrintButton />
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="host-flyer-print mx-auto w-fit shadow-2xl">
          <HostFlyer size="letter" />
        </div>
      </div>
    </main>
  );
}
