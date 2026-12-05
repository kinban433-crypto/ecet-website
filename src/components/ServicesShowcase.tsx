'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { gsap } from 'gsap';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { services } from '@/data/ecetData';
import SectionHeading from './SectionHeading';

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function StageImage({
  src,
  alt,
  imageRef,
}: {
  src: string;
  alt: string;
  imageRef?: React.RefObject<HTMLImageElement | null>;
}) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-xl"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </>
  );
}

export default function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const [slide, setSlide] = useState(0);
  const [drawer, setDrawer] = useState(false);
  const direction = useRef(1);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const drawerImageRef = useRef<HTMLImageElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const activeService = services[active];
  const current = activeService.slides[slide];

  const move = useCallback(
    (delta: number) => {
      direction.current = delta;
      setSlide(
        (previous) =>
          (previous + delta + activeService.slides.length) % activeService.slides.length
      );
    },
    [activeService.slides.length]
  );

  const choose = (index: number) => {
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop) {
      if (index !== active) {
        direction.current = 1;
        setActive(index);
        setSlide(0);
      }
      setDrawer(true);
      return;
    }
    if (index === active) {
      move(1);
      return;
    }
    direction.current = 1;
    setActive(index);
    setSlide(0);
  };

  useLayoutEffect(() => {
    const image = drawer ? drawerImageRef.current : imageRef.current;
    if (!image || prefersReduced()) return;
    gsap.fromTo(
      image,
      {
        xPercent: direction.current * 9,
        opacity: 0,
        scale: 1.04,
        clipPath:
          direction.current > 0 ? 'inset(0 0 0 14%)' : 'inset(0 14% 0 0)',
      },
      {
        xPercent: 0,
        opacity: 1,
        scale: 1,
        clipPath: 'inset(0 0 0 0)',
        duration: 0.65,
        ease: 'power3.out',
        overwrite: true,
      }
    );
    return () => {
      gsap.killTweensOf(image);
    };
  }, [active, slide, drawer]);

  useEffect(() => {
    if (!drawer) return;
    closeRef.current?.focus();
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setDrawer(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawer]);

  useLayoutEffect(() => {
    if (!drawer || !panelRef.current || prefersReduced()) return;
    gsap.fromTo(
      panelRef.current,
      { yPercent: 100 },
      { yPercent: 0, duration: 0.45, ease: 'power3.out' }
    );
  }, [drawer]);

  const onStageKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
    }
  };

  return (
    <section id="expertise" className="bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          title="Nos services"
          subtitle="Huit expertises complémentaires, du dimensionnement structurel au suivi de chantier. Sélectionnez un service pour parcourir ses réalisations."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <ol className="divide-y divide-border border-y border-border">
            {services.map((service, index) => {
              const isActive = index === active;
              return (
                <li key={service.title}>
                  <button
                    type="button"
                    onClick={() => choose(index)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`group flex w-full items-start gap-4 py-4 text-left transition-colors ${
                      isActive ? 'text-heading' : 'text-heading/75 hover:text-heading'
                    }`}
                  >
                    <span className="w-7 shrink-0 pt-1 text-[11px] tabular-nums text-body">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-3">
                        <span
                          className={`font-serif text-[18px] leading-snug ${
                            isActive ? 'text-forest' : ''
                          }`}
                        >
                          {service.title}
                        </span>
                        <ArrowRight
                          className={`h-4 w-4 shrink-0 transition-opacity ${
                            isActive
                              ? 'text-forest opacity-100'
                              : 'text-body opacity-0 group-hover:opacity-70'
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                      <span
                        className={`mt-1 block text-xs leading-relaxed ${
                          isActive ? 'text-body' : 'text-body/70'
                        }`}
                      >
                        {service.description}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="lg:sticky lg:top-[112px]">
            <div
              tabIndex={0}
              onKeyDown={onStageKey}
              aria-label={`Photos du service ${activeService.title}. Utilisez les flèches gauche et droite.`}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <div key={`${active}-${slide}`} className="absolute inset-0">
                <StageImage src={current.src} alt={current.alt} imageRef={imageRef} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/10 to-transparent" />

              <p className="absolute bottom-4 left-4 right-24 text-[13px] leading-relaxed text-cream">
                {current.caption}
              </p>

              <div className="absolute right-4 top-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Photo précédente"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/15 text-cream backdrop-blur transition-colors hover:bg-cream/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cream"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Photo suivante"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/15 text-cream backdrop-blur transition-colors hover:bg-cream/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cream"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="absolute bottom-4 right-4 text-[11px] tabular-nums text-cream/80">
                {String(slide + 1).padStart(2, '0')} /{' '}
                {String(activeService.slides.length).padStart(2, '0')}
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between gap-4">
              <p className="text-xs text-body">{activeService.title}</p>
              <p className="text-xs text-body lg:hidden">Touchez un service pour ouvrir la galerie</p>
            </div>
          </div>
        </div>
      </div>

      {drawer && (
        <div
          className="fixed inset-0 z-[60] flex items-end bg-forest-deep/60 p-0 lg:hidden"
          onClick={() => setDrawer(false)}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Galerie du service ${activeService.title}`}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-surface p-4"
          >
            <div className="flex items-start justify-between gap-4 px-1">
              <div>
                <p className="text-xs text-body">Service</p>
                <h3 className="mt-0.5 text-xl text-heading">{activeService.title}</h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setDrawer(false)}
                aria-label="Fermer la galerie"
                className="rounded-full p-2 text-body transition-colors hover:bg-cream hover:text-heading"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div
              tabIndex={0}
              onKeyDown={onStageKey}
              aria-label={`Photos du service ${activeService.title}. Utilisez les flèches gauche et droite.`}
              className="relative mt-3 aspect-[4/3] overflow-hidden rounded-xl bg-forest-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <div key={`drawer-${active}-${slide}`} className="absolute inset-0">
                <StageImage
                  src={current.src}
                  alt={current.alt}
                  imageRef={drawerImageRef}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/10 to-transparent" />
              <p className="absolute bottom-3 left-3 right-20 text-[12px] leading-snug text-cream">
                {current.caption}
              </p>
              <div className="absolute right-3 top-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Photo précédente"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/15 text-cream backdrop-blur"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Photo suivante"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/15 text-cream backdrop-blur"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-body">
              <span>
                {String(slide + 1).padStart(2, '0')} /{' '}
                {String(activeService.slides.length).padStart(2, '0')}
              </span>
              <span>{activeService.description}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
