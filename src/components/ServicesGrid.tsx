'use client';

import { useEffect, useRef, useState } from 'react';
import { services } from '@/data/ecetData';

export default function ServicesGrid() {
  const gridRef = useRef<HTMLUListElement | null>(null);
  const [revealed, setRevealed] = useState<number | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-service-card]'));

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      cards.forEach((card) => card.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -48px 0px' }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="expertise" className="bg-[#F6F6F2] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <h2 className="text-[30px] leading-tight text-heading md:text-[38px]">Nos services</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-body md:text-[15px]">
            Huit expertises complémentaires pour accompagner votre projet, de la conception au
            suivi de chantier.
          </p>
        </div>

        <ul
          ref={gridRef}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          aria-label="Services d’ingénierie ECET"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            const isRevealed = revealed === index;
            return (
              <li
                key={service.title}
                data-service-card
                className="service-card"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <article
                  tabIndex={0}
                  onClick={() => setRevealed((prev) => (prev === index ? null : index))}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E1D7] bg-white p-6 md:p-7 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-[#1B4332] hover:shadow-[0_16px_32px_rgba(20,60,45,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
                >
                  {/* Background image: hidden on desktop until hover/focus/tap, shown by default on small screens */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.slides[0].src}
                      alt=""
                      loading="lazy"
                      className={`h-full w-full object-cover transition-all duration-300 ease-out scale-100 ${
                        isRevealed
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-hover:scale-105 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:scale-105 group-active:translate-y-0 group-active:opacity-100 group-active:scale-105 max-md:translate-y-0 max-md:opacity-100'
                      }`}
                    />
                    <div
                      className={`absolute inset-0 bg-forest-deep/70 opacity-0 transition-opacity duration-300 ease-out ${
                        isRevealed
                          ? 'opacity-100'
                          : 'group-hover:opacity-100 group-focus-within:opacity-100 group-active:opacity-100 max-md:opacity-100'
                      }`}
                    />
                  </div>
                  <div className="relative z-10 flex flex-1 flex-col">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1F4EF] text-forest transition-[transform,background-color,color] duration-300 ease-out group-hover:scale-[1.06] group-hover:bg-cream/15 group-hover:text-cream group-focus-within:scale-[1.06] group-focus-within:bg-cream/15 group-focus-within:text-cream group-active:scale-[1.06] group-active:bg-cream/15 group-active:text-cream max-md:bg-cream/15 max-md:text-cream ${
                        isRevealed ? 'scale-[1.06] bg-cream/15 text-cream' : ''
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h3
                      className={`mt-5 text-[18px] leading-snug transition-colors duration-300 ease-out ${
                        isRevealed
                          ? 'text-cream'
                          : 'text-heading group-hover:text-cream group-focus-within:text-cream group-active:text-cream max-md:text-cream'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`mt-2 text-[13px] leading-relaxed transition-colors duration-300 ease-out ${
                        isRevealed
                          ? 'text-cream/85'
                          : 'text-body group-hover:text-cream/85 group-focus-within:text-cream/85 group-active:text-cream/85 max-md:text-cream/85'
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
