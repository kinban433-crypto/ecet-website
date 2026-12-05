'use client';

import { ArrowRight, Phone } from 'lucide-react';
import ParticleField from './ParticleField';
import { brand, contactInfo } from '@/data/ecetData';
import { openQuoteModal } from '@/lib/quoteModal';
import { scrollToSection } from '@/lib/scroll';

export default function HeroSection() {
  return (
    <section id="accueil" className="relative isolate overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-engineers.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,41,31,0.9)_0%,rgba(16,41,31,0.72)_35%,rgba(16,41,31,0.18)_65%,transparent_82%)]" />
      <ParticleField className="-z-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-16 pt-14 lg:pb-20 lg:pt-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cream/85">
            Bureau d’études techniques, Casablanca
          </p>

          <h1 className="mt-4 text-[32px] leading-[1.06] text-cream sm:text-[46px] lg:text-[54px]">
            L’<span className="text-[#c9e4b7]">ingénierie</span> du bâtiment et des infrastructures
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-cream/85">
            ECET, bureau d’études techniques à Casablanca, accompagne maîtres d’ouvrage et
            promoteurs, de la conception structurelle au suivi de chantier.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openQuoteModal}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-forest shadow-lg shadow-forest-deep/20 transition-colors hover:bg-white sm:w-auto"
            >
              Demander un devis
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href="#expertise"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('expertise');
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cream/45 bg-cream/10 px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-cream hover:bg-cream/15 sm:w-auto"
            >
              Découvrir nos services
            </a>
          </div>

          <p className="mt-4 text-sm font-medium text-cream/85">
            Depuis {brand.since}, bureau d’études indépendant
          </p>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-cream/75">
            <span>{contactInfo.addressShort}</span>
            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-cream"
            >
              <Phone className="h-3.5 w-3.5 text-[#c9e4b7]" aria-hidden="true" />
              {contactInfo.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
