import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import HostFlyer from '@/components/HostFlyer';
import PrintButton from '@/components/PrintButton';

// Two half-letter flyers (5.5 x 8.5 in) side by side on one landscape Letter sheet.
// Print on cardstock and cut down the middle. Edit the flyer in components/HostFlyer.tsx.

export const metadata: Metadata = {
  title: 'Host Flyer (Half Sheet)',
};

export default function HostFlyerHalfPage() {
  return (
    <main className="host-flyer-page host-flyer-half min-h-screen px-4 py-10 md:px-6">
      <div className="host-flyer-toolbar mx-auto mb-8 flex max-w-[11in] flex-wrap items-center justify-between gap-4">
        <Link href="/assets" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
          <ArrowLeft size={16} /> All assets
        </Link>
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-sm text-white/60">Prints landscape. Cut down the middle.</span>
          <Link href="/assets/host-flyer" className="text-sm text-white/70 underline hover:text-white">
            Full page version
          </Link>
          <PrintButton />
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="host-flyer-print mx-auto flex w-fit shadow-2xl">
          <HostFlyer size="half" />
          <div className="host-flyer-cut w-0 border-l border-dashed border-[#9AA0B5]" aria-hidden="true" />
          <HostFlyer size="half" />
        </div>
      </div>
    </main>
  );
}
