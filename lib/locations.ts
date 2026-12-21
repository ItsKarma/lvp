import type { StaticImageData } from 'next/image';
import abeAirportPhoto from '@/public/location-photos/LVPABEAirport.jpeg';
import abeAirportConcoursePhoto from '@/public/location-photos/LVPABEAirportConcourse.jpeg';
import abeAirportWidePhoto from '@/public/location-photos/LVPABEAirportWide.jpeg';
import fifteenthSunocoPhoto from '@/public/location-photos/LVP15thSunoco.jpeg';
import allentownFarmersMarketPhoto from '@/public/location-photos/LVPAllentownFarmersMarket.jpeg';
import barbershopEastPhoto from '@/public/location-photos/LVPBarbershopEast.jpeg';
import barbershopEastWidePhoto from '@/public/location-photos/LVPBarbershopEastWide.jpeg';
import gravityVaultPhoto from '@/public/location-photos/LVPGravityVault.jpeg';
import gravityVaultWidePhoto from '@/public/location-photos/LVPGravityVaultWide.jpeg';
import hamiltonSunocoPhoto from '@/public/location-photos/LVPHamiltonSunoco.jpeg';
import hereAndGonePhoto from '@/public/location-photos/LVPHereAndGone.jpeg';
import northamptonExxonPhoto from '@/public/location-photos/LVPNorthamptonExxon.jpeg';
import placeholderPhoto from '@/public/location-photos/placeholder.svg';
import smpSteaksPhoto from '@/public/location-photos/LVPSMPSteaks.jpeg';
import smpSteaksWidePhoto from '@/public/location-photos/LVPSMPSteaksWide.jpeg';
import whitehallMiniMartPhoto from '@/public/location-photos/LVPWhitehallMiniMart.jpeg';
import whitehallMiniMartWidePhoto from '@/public/location-photos/LVPWhitehallMiniMartWide.jpeg';

export interface MachineLocation {
  /** URL path segment: /locations/<slug>. Give Google this full URL. */
  slug: string;
  name: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  /** Short line about where the machine sits inside the business. */
  placement?: string;
  /**
   * The machine is not on site yet. Pages label this "Coming soon" with no date.
   * A missing photo is separate: use the placeholder image for that.
   */
  comingSoon?: boolean;
  /**
   * Photo of the machine at this location. To add one: shrink it, drop it in
   * public/location-photos/, import it at the top of this file, and set it here.
   * Imported photos get a blurred preview and long browser caching automatically.
   */
  photo: StaticImageData;
  photoAlt: string;
  /**
   * Extra photos that only show in the homepage carousel. Add one the same way
   * as the main photo. `position` is a CSS object-position ("30% 50%") for when
   * the machine sits off-center and the crop would cut it out (default "50% 30%").
   */
  morePhotos?: LocationPhoto[];
}

export interface LocationPhoto {
  photo: StaticImageData;
  alt: string;
  position?: string;
}

export const machineLocations: MachineLocation[] = [
  {
    slug: 'smp-steaks-whitehall',
    name: 'SMP Steaks',
    street: '1050 Schadt Ave',
    city: 'Whitehall',
    state: 'PA',
    postalCode: '18052',
    photo: smpSteaksPhoto,
    photoAlt: 'Pokémon card vending machine at SMP Steaks',
    morePhotos: [
      {
        photo: smpSteaksWidePhoto,
        alt: 'Pokémon card vending machine in the dining area at SMP Steaks',
        position: '15% 50%',
      },
    ],
  },
  {
    slug: 'allentown-farmers-market',
    name: 'Allentown Farmers Market',
    street: '1825 W Chew St',
    city: 'Allentown',
    state: 'PA',
    postalCode: '18104',
    photo: allentownFarmersMarketPhoto,
    photoAlt: 'Pokémon card vending machine at Allentown Farmers Market',
  },
  {
    slug: 'whitehall-mini-mart',
    name: 'Whitehall Mini Mart',
    street: '3690 Lehigh St',
    city: 'Whitehall',
    state: 'PA',
    postalCode: '18052',
    photo: whitehallMiniMartPhoto,
    photoAlt: 'Pokémon card vending machine at Whitehall Mini Mart',
    morePhotos: [
      {
        photo: whitehallMiniMartWidePhoto,
        alt: 'Pokémon card vending machine inside Whitehall Mini Mart',
      },
    ],
  },
  {
    slug: 'northampton-exxon',
    name: 'Northampton Exxon',
    street: '2428 Main St',
    city: 'Northampton',
    state: 'PA',
    postalCode: '18067',
    photo: northamptonExxonPhoto,
    photoAlt: 'Pokémon card vending machine at Northampton Exxon',
  },
  {
    slug: '15th-street-sunoco',
    name: '15th Street Sunoco',
    street: '1501 Mauch Chunk Rd',
    city: 'Allentown',
    state: 'PA',
    postalCode: '18102',
    photo: fifteenthSunocoPhoto,
    photoAlt: 'Pokémon card vending machine at 15th Street Sunoco',
  },
  {
    slug: 'hamilton-sunoco',
    name: 'Hamilton Sunoco',
    street: '2138 Hamilton St',
    city: 'Allentown',
    state: 'PA',
    postalCode: '18104',
    photo: hamiltonSunocoPhoto,
    photoAlt: 'Pokémon card vending machine at Hamilton Sunoco',
  },
  {
    slug: 'gravity-vault-whitehall',
    name: 'The Gravity Vault',
    street: '1951 Whitehall Mall',
    city: 'Whitehall',
    state: 'PA',
    postalCode: '18052',
    placement: 'Inside the Whitehall Mall.',
    photo: gravityVaultPhoto,
    photoAlt: 'Pokémon card vending machine at The Gravity Vault',
    morePhotos: [
      {
        photo: gravityVaultWidePhoto,
        alt: 'Pokémon card vending machine beside the climbing wall at The Gravity Vault',
      },
    ],
  },
  {
    slug: 'lehigh-valley-barbershop-east',
    name: 'Lehigh Valley Barbershop East',
    street: '1320 Hanover Ave',
    city: 'Allentown',
    state: 'PA',
    postalCode: '18109',
    photo: barbershopEastPhoto,
    photoAlt: 'Pokémon card vending machine at Lehigh Valley Barbershop East',
    morePhotos: [
      {
        photo: barbershopEastWidePhoto,
        alt: 'Pokémon card vending machine under the barbershop sign at Lehigh Valley Barbershop East',
      },
    ],
  },
  {
    slug: 'here-and-gone',
    name: 'Here & Gone Cards and Collectibles',
    street: '14 E 21st St',
    city: 'Northampton',
    state: 'PA',
    postalCode: '18067',
    photo: hereAndGonePhoto,
    photoAlt: 'Pokémon card vending machine at Here & Gone Cards and Collectibles',
  },
  {
    slug: 'lehigh-valley-international-airport',
    name: 'Lehigh Valley International Airport (ABE)',
    street: '3311 Airport Rd',
    city: 'Allentown',
    state: 'PA',
    postalCode: '18109',
    placement: 'Inside the terminal, by the kids’ play area.',
    photo: abeAirportPhoto,
    photoAlt: 'Pokémon card vending machine at Lehigh Valley International Airport',
    morePhotos: [
      {
        photo: abeAirportWidePhoto,
        alt: 'Pokémon card vending machine beside the kids’ play area at Lehigh Valley International Airport',
        position: '80% 50%',
      },
      {
        photo: abeAirportConcoursePhoto,
        alt: 'Pokémon card vending machine along the terminal concourse at Lehigh Valley International Airport',
        position: '25% 50%',
      },
    ],
  },
];

export interface CarouselSlide extends LocationPhoto {
  slug: string;
  name: string;
  city: string;
}

/**
 * Homepage carousel: every live location's main photo in list order, then the
 * extra photos. Coming soon locations and placeholders are skipped.
 */
export function carouselSlides(): CarouselSlide[] {
  const live = machineLocations.filter(
    (location) => !location.comingSoon && location.photo !== placeholderPhoto,
  );
  const slide = (location: MachineLocation, photo: LocationPhoto) => ({
    ...photo,
    slug: location.slug,
    name: location.name,
    city: location.city,
  });
  return [
    ...live.map((location) => slide(location, { photo: location.photo, alt: location.photoAlt })),
    ...live.flatMap((location) => (location.morePhotos ?? []).map((photo) => slide(location, photo))),
  ];
}

export function getMachineLocation(slug: string) {
  return machineLocations.find((location) => location.slug === slug);
}

export function formatAddress(location: MachineLocation) {
  return `${location.street}, ${location.city}, ${location.state} ${location.postalCode}`;
}

/**
 * Street address only. Adding the business name lets Google guess a different
 * nearby business (it pinned the wrong Sunoco), so the exact address is safer.
 */
function mapsQuery(location: MachineLocation) {
  return encodeURIComponent(formatAddress(location));
}

/** Keyless Google Maps embed URL for an iframe. */
export function mapEmbedUrl(location: MachineLocation) {
  return `https://maps.google.com/maps?q=${mapsQuery(location)}&z=15&output=embed`;
}

export function directionsUrl(location: MachineLocation) {
  return `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery(location)}`;
}
