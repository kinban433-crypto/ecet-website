'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  recentClients,
  trustedClients,
  type ClientReference,
} from '@/data/ecetData';

gsap.registerPlugin(ScrollTrigger);

function initials(name: string) {
  const cleaned = name.replace(/^(Sté|Société)\s+/i, '').trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 1) return cleaned.slice(0, 2).toUpperCase();
  return words
    .filter((word) => word.length > 2)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

function Monogram({ name, large = false }: { name: string; large?: boolean }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-lg bg-[#F1F4EF] font-serif text-forest ${
        large ? 'h-12 w-12 text-[15px]' : 'h-9 w-9 text-[12px]'
      }`}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}

function ClientLogo({
  client,
  variant,
}: {
  client: ClientReference;
  variant: 'marquee' | 'grid';
}) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(client.logo) && !failed;
  const box = variant === 'marquee' ? 'h-8 max-w-[170px]' : 'h-9 max-w-[150px]';

  if (!showImage) {
    if (variant === 'marquee') {
      return (
        <span className="flex items-center gap-3">
          <Monogram name={client.name} />
          <span className="text-[13px] leading-snug text-heading">{client.name}</span>
        </span>
      );
    }
    return <Monogram name={client.name} large />;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={client.logo}
      alt={`Logo ${client.name}`}
      decoding="async"
      onError={() => setFailed(true)}
      className={`${box} w-auto object-contain grayscale opacity-80 transition-[filter,opacity] duration-300 group-hover:grayscale-0 group-hover:opacity-100`}
    />
  );
}

function TrackGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate ? 'true' : undefined}
      className="flex shrink-0 gap-3 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center"
    >
      {trustedClients.map((client) => (
        <li
          key={`${client.name}-${duplicate ? 'copy' : 'main'}`}
          className="group flex min-h-[84px] min-w-[180px] items-center justify-center rounded-xl border border-border bg-white px-5 py-4 sm:min-w-[224px]"
        >
          <ClientLogo client={client} variant="marquee" />
        </li>
      ))}
    </ul>
  );
}

export default function ClientsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tween = gsap.to(track, {
      xPercent: -50,
      repeat: -1,
      duration: 46,
      ease: 'none',
    });

    const region = track.parentElement;
    const pause = () => tween.pause();
    const resume = () => tween.resume();
    region?.addEventListener('mouseenter', pause);
    region?.addEventListener('mouseleave', resume);
    region?.addEventListener('focusin', pause);
    region?.addEventListener('focusout', resume);

    return () => {
      tween.kill();
      region?.removeEventListener('mouseenter', pause);
      region?.removeEventListener('mouseleave', resume);
      region?.removeEventListener('focusin', pause);
      region?.removeEventListener('focusout', resume);
    };
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const context = gsap.context(() => {
      gsap.from(grid.querySelectorAll('[data-client-card]'), {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: grid,
          start: 'top 85%',
          once: true,
        },
      });
    }, grid);

    return () => context.revert();
  }, []);

  return (
    <section id="clients" className="bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-[28px] leading-tight text-heading md:text-[34px]">
              Ils nous font confiance
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-body">
              Maîtres d’ouvrage, industriels et institutions accompagnés par ECET.
            </p>
          </div>
          <p className="text-xs text-body">Le défilement s’arrête au survol ou au focus.</p>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="Clients institutionnels et industriels d’ECET"
          className="client-marquee mt-7 overflow-hidden motion-reduce:overflow-visible"
        >
          <div ref={trackRef} className="flex w-max gap-3 motion-reduce:w-full">
            <TrackGroup />
            <div className="contents motion-reduce:hidden">
              <TrackGroup duplicate />
            </div>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="text-[28px] leading-tight text-heading md:text-[34px]">
            Nos clients récents
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-body">
            Une sélection de références récentes, du secteur bancaire à l’industrie.
          </p>

          <ul ref={gridRef} className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {recentClients.map((client) => (
              <li
                key={client.name}
                data-client-card
                className="group flex min-h-[112px] flex-col justify-between rounded-xl border border-border bg-white px-5 py-4 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-forest/35"
              >
                <div className="flex h-12 items-center">
                  <ClientLogo client={client} variant="grid" />
                </div>
                <span className="mt-3 text-[13px] leading-snug text-heading">{client.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
