import Image, { type StaticImageData } from 'next/image';
import { Check, MapPin, Plane } from 'lucide-react';
import { siteConfig } from '@/lib/site';
import farmersMarketPhoto from '@/public/flyers/host-flyer-allentown-farmers-market.jpg';
import smpPhoto from '@/public/location-photos/LVPSMPSteaks.jpeg';
import sunocoPhoto from '@/public/location-photos/LVP15thSunoco.jpeg';

// Leave-behind flyer for pitching host locations (store owners). Shown at
// /assets/host-flyer (one US Letter sheet) and /assets/host-flyer/half (two half-letter
// flyers on one landscape Letter sheet, to cut in half). Edit the copy and photos here
// and both versions update.

/** Update this as the fleet grows. Keep it a round "N+" number. */
const LOCATIONS_LINE = '10+ locations across the Lehigh Valley';

/** Matt's direct line for owner outreach (not the public 610 number on the site). */
const CONTACT = {
  name: 'Matt Karmazyn',
  title: `Owner, ${siteConfig.name}`,
  phone: '484-393-5276',
  email: 'matt@lvpvending.com',
};

/**
 * The four spots shown on the flyer. A spot with no photo yet (photo: null) shows a
 * "Photo coming soon" tile. To add one: drop the photo in public/flyers/, import it
 * at the top of this file, and set it here.
 */
const photos: { photo: StaticImageData | null; alt: string; name: string; street: string }[] = [
  {
    photo: farmersMarketPhoto,
    alt: 'Lehigh Valley Pokémon card machine at the Allentown Farmers Market',
    name: 'Allentown Farmers Market',
    street: 'Chew St, Allentown',
  },
  {
    // Install is scheduled; swap in the real photo once the machine is placed.
    photo: null,
    alt: 'Lehigh Valley Pokémon card machine at ABE International Airport',
    name: 'ABE International Airport',
    street: 'Airport Rd, Allentown',
  },
  {
    photo: smpPhoto,
    alt: 'Lehigh Valley Pokémon card machine at SMP Steaks',
    name: 'SMP Steaks',
    street: 'Schadt Ave, Whitehall',
  },
  {
    photo: sunocoPhoto,
    alt: 'Lehigh Valley Pokémon card machine at 15th Street Sunoco',
    name: '15th Street Sunoco',
    street: '15th St, Allentown',
  },
];

const noCost = [
  'Machine and inventory provided',
  'We install, stock and restock it',
  'We handle maintenance and support',
  'Cashless: cards and mobile pay',
];

export type FlyerSize = 'letter' | 'half';

// Every size-dependent class in one place. Tailwind needs the full class names written out.
const sizes = {
  letter: {
    sheet: 'h-[11in] w-[8.5in]',
    pad: 'px-12',
    header: 'gap-4 pb-7 pt-8',
    brand: 'text-xl',
    site: 'text-[15px]',
    h1: 'text-[56px]',
    sub: 'text-[19px]',
    sectionTop: 'pt-6',
    locations: 'text-[26px]',
    few: 'text-[13px]',
    photo: 'h-[184px]',
    caption: 'text-[13px]',
    body: 'text-[15px]',
    mapsBox: 'mx-12 mt-5 gap-[18px] px-[22px] py-[18px]',
    mapsIcon: 40,
    mapsTitle: 'text-[22px]',
    listTitle: 'text-[21px]',
    listGap: 'gap-7',
    check: 16,
    footer: 'mx-12 mb-10 pt-[18px]',
    name: 'text-[26px]',
    contact: 'text-[17px]',
    website: 'text-2xl',
  },
  half: {
    sheet: 'h-[8.5in] w-[5.5in]',
    pad: 'px-7',
    header: 'gap-2 pb-4 pt-5',
    brand: 'text-[13px]',
    site: 'text-[10px]',
    h1: 'text-[36px]',
    sub: 'text-[12.5px]',
    sectionTop: 'pt-4',
    locations: 'text-[17px]',
    few: 'text-[9.5px]',
    photo: 'h-[150px]',
    caption: 'text-[10.5px]',
    body: 'text-[11.5px]',
    mapsBox: 'mx-7 mt-3.5 gap-3 px-3.5 py-3',
    mapsIcon: 28,
    mapsTitle: 'text-[14.5px]',
    listTitle: 'text-[14px]',
    listGap: 'gap-4',
    check: 12,
    footer: 'mx-7 mb-6 pt-3',
    name: 'text-[17px]',
    contact: 'text-[12px]',
    website: 'text-[15px]',
  },
} as const;

function CheckItem({ size, children }: { size: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-2">
      <Check size={size} strokeWidth={3} className="mt-[3px] shrink-0 text-wave" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

export default function HostFlyer({ size = 'letter' }: { size?: FlyerSize }) {
  const s = sizes[size];
  const websiteLabel = siteConfig.domain.replace(/^www\./, '');

  return (
    <article
      className={`host-flyer-sheet flex shrink-0 flex-col overflow-hidden bg-white text-[#141414] ${s.sheet}`}
      aria-label="Host location flyer"
    >
      <header className={`flex flex-col bg-ink-800 ${s.pad} ${s.header}`}>
        <div className="flex items-baseline justify-between gap-3">
          <span className={`display font-bold uppercase tracking-[0.14em] text-white ${s.brand}`}>{siteConfig.name}</span>
          <span className={`font-semibold text-bolt ${s.site}`}>{websiteLabel}</span>
        </div>
        <h1 className={`display m-0 font-bold leading-[1.02] tracking-tight text-white ${s.h1}`}>
          Bring card collectors
          <br />
          into your store.
        </h1>
        <p className={`m-0 font-semibold leading-snug text-bolt ${s.sub}`}>
          A Pokémon and trading card machine, placed and run by us. Free to you.
        </p>
      </header>

      <section className={`flex flex-col gap-2 ${s.pad} ${s.sectionTop}`}>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h2 className={`display m-0 font-bold text-ink-800 ${s.locations}`}>{LOCATIONS_LINE}</h2>
          <span className={`font-bold uppercase tracking-[0.12em] text-wave ${s.few}`}>Here are a few</span>
        </div>
        <ul className="m-0 grid list-none grid-cols-4 gap-2.5 p-0">
          {photos.map((item) => (
            <li key={item.name} className="flex flex-col gap-1">
              {item.photo ? (
                <Image
                  src={item.photo}
                  alt={item.alt}
                  sizes="2.2in"
                  quality={85}
                  priority
                  className={`block w-full rounded-lg object-cover ${s.photo}`}
                />
              ) : (
                <div
                  className={`flex w-full flex-col items-center justify-center gap-1.5 rounded-lg bg-cloud text-center text-ink-600 ${s.photo}`}
                >
                  <Plane size={size === 'half' ? 22 : 32} aria-hidden="true" />
                  <span className={`font-semibold ${s.caption}`}>Photo coming soon</span>
                </div>
              )}
              <span className={`leading-snug ${s.caption}`}>
                <b>{item.name}</b>
                <br />
                {item.street}
              </span>
            </li>
          ))}
        </ul>
        <p className={`m-0 leading-snug text-[#3A3F55] ${s.body}`}>We&apos;re growing fast. Your store could be next.</p>
      </section>

      <section className={`flex items-center rounded-xl bg-bolt text-ink-800 ${s.mapsBox}`}>
        <MapPin size={s.mapsIcon} strokeWidth={2} className="shrink-0" aria-hidden="true" />
        <div className="flex flex-col gap-1">
          <h2 className={`display m-0 font-bold ${s.mapsTitle}`}>We put your store on Google Maps.</h2>
          <p className={`m-0 leading-snug ${s.body}`}>
            When people search &quot;Pokémon cards near me,&quot; your store shows up. The machine brings new customers
            through your door, not just something to do while they&apos;re there.
          </p>
        </div>
      </section>

      <section className={`grid grid-cols-2 ${s.listGap} ${s.pad} ${s.sectionTop}`}>
        <div className="flex flex-col gap-2">
          <h2 className={`display m-0 font-bold text-ink-800 ${s.listTitle}`}>No cost to you</h2>
          <ul className={`m-0 flex list-none flex-col gap-1.5 p-0 leading-snug ${s.body}`}>
            {noCost.map((line) => (
              <CheckItem key={line} size={s.check}>
                {line}
              </CheckItem>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className={`display m-0 font-bold text-ink-800 ${s.listTitle}`}>What you get</h2>
          <ul className={`m-0 flex list-none flex-col gap-1.5 p-0 leading-snug ${s.body}`}>
            <CheckItem size={s.check}>
              <b>{siteConfig.revenueSharePercent}% of sales</b>, paid to you
            </CheckItem>
            <CheckItem size={s.check}>Freestanding or wall-mounted, your pick</CheckItem>
            <CheckItem size={s.check}>
              <b>{siteConfig.trialDays}-day trial:</b>{' '}if it doesn&apos;t work out, we pull it right away. No hard
              feelings.
            </CheckItem>
          </ul>
        </div>
      </section>

      <div className="min-h-3 flex-1" />

      <footer className={`flex items-end justify-between gap-4 border-t-2 border-ink-800 ${s.footer}`}>
        <div className="flex flex-col gap-0.5">
          <span className={`font-bold uppercase tracking-[0.12em] text-wave ${s.few}`}>Let&apos;s talk</span>
          <span className={`display font-bold text-ink-800 ${s.name}`}>{CONTACT.name}</span>
          <span className={`text-[#3A3F55] ${s.contact}`}>{CONTACT.title}</span>
        </div>
        <div className={`flex flex-col gap-0.5 text-right leading-snug text-ink-800 ${s.contact}`}>
          <span className={`display font-bold text-wave ${s.website}`}>{websiteLabel}</span>
          <span className="font-bold">{CONTACT.phone}</span>
          <span>{CONTACT.email}</span>
        </div>
      </footer>
    </article>
  );
}
