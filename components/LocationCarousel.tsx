'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import type { CarouselSlide } from '@/lib/locations';

const SLIDE_MS = 5000;

/**
 * Crossfading photos of the machines at each location. Pauses while hovered or
 * focused, and stays on one photo for visitors who prefer reduced motion.
 */
export default function LocationCarousel({ slides }: { slides: CarouselSlide[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || slides.length < 2) return;
    const timer = window.setTimeout(() => setCurrent((index) => (index + 1) % slides.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [current, paused, reducedMotion, slides.length]);

  const slide = slides[current];

  return (
    <div
      className="relative h-full w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Our machines at their locations"
    >
      {slides.map((item, index) => (
        <Image
          key={item.photo.src}
          src={item.photo}
          alt={item.alt}
          aria-hidden={index !== current}
          placeholder={item.photo.blurDataURL ? 'blur' : 'empty'}
          fill
          priority={index === 0}
          sizes="(min-width: 1024px) 440px, 92vw"
          className={`object-cover transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ objectPosition: item.position ?? '50% 30%' }}
        />
      ))}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
        <Link
          href={`/locations/${slide.slug}`}
          className="flex min-w-0 items-center gap-1.5 text-sm font-semibold text-white drop-shadow hover:text-bolt"
          aria-live="polite"
        >
          <MapPin size={15} className="shrink-0 text-bolt" />
          <span className="truncate">
            {slide.name}
            <span className="font-normal text-white/70"> · {slide.city}</span>
          </span>
        </Link>

        {slides.length > 1 && (
          <div className="flex shrink-0 items-center">
            {slides.map((item, index) => (
              <button
                key={item.photo.src}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Show photo ${index + 1} of ${slides.length}: ${item.name}`}
                aria-current={index === current}
                className="group p-1"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all ${
                    index === current ? 'w-4 bg-bolt' : 'w-1.5 bg-white/50 group-hover:bg-white'
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
