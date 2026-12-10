import type { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import CTA from '@/components/CTA';
import PullCard from '@/components/PullCard';
import PullUploadForm from '@/components/PullUploadForm';
import Section from '@/components/Section';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { approvedPulls, pullLocations } from '@/lib/pulls';
import { siteConfig } from '@/lib/site';

// Built ahead of time like the rest of the site. Approving or removing a pull
// rebuilds it right away; the hourly refresh is only a fallback.
export const dynamic = 'force-static';
export const revalidate = 3600;

const title = 'Pull Wall';
const description =
  'The best pulls from Lehigh Valley Pokémon vending machines. Pulled something great? Share it on the wall.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/pulls' },
  openGraph: { title, description, url: `${siteConfig.url}/pulls` },
};

export default async function PullWallPage() {
  const pulls = await approvedPulls();

  return (
    <>
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden px-4 pb-12 pt-32 text-center md:pt-40">
          <div className="grid-texture pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-bolt">Pull Wall</p>
            <h1 className="display text-4xl leading-[1.05] md:text-6xl">
              Pulled from <span className="text-gradient-bolt">our machines.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
              Real hits from real packs, pulled right here in the Lehigh Valley. Got a good one? Put
              it on the wall.
            </p>
            <div className="mt-8">
              <CTA href="#share">Share your pull</CTA>
            </div>
          </div>
        </section>

        <Section width="wide" className="!pt-6">
          {pulls.length > 0 ? (
            <div className="flex flex-wrap justify-center gap-4 [&>*]:w-[calc(50%-0.5rem)] md:[&>*]:w-[calc(33.333%-0.667rem)] lg:[&>*]:w-[calc(25%-0.75rem)]">
              {pulls.map((pull) => (
                <PullCard
                  key={pull.id}
                  pull={pull}
                  sizes="(min-width: 1024px) 280px, (min-width: 768px) 33vw, 50vw"
                />
              ))}
            </div>
          ) : (
            <div className="card-surface mx-auto max-w-xl p-10 text-center">
              <Sparkles size={32} className="mx-auto mb-4 text-bolt" />
              <p className="display text-2xl text-white">No pulls yet.</p>
              <p className="mt-3 text-white/65">Be the first one on the wall.</p>
            </div>
          )}
        </Section>

        <Section
          panel
          eyebrow="Share your pull"
          title="Pulled something great?"
          subtitle="Snap a photo of the card and tell us which machine it came from."
        >
          <div id="share" className="mx-auto max-w-2xl scroll-mt-28">
            <PullUploadForm locations={pullLocations()} />
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}
