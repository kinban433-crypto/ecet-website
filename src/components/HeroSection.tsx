'use client';

import { ArrowRight, FileText } from 'lucide-react';
import { openQuoteModal } from '@/lib/quoteModal';
import { scrollToSection } from '@/lib/scroll';

const trustItems = [
  'ISO 9001',
  '4 agences au Maroc',
  '6 domaines d’expertise',
  'Normes marocaines & internationales',
];

export default function HeroSection() {
  return (
    <section id="accueil" className="relative isolate overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero.jpg"
          alt="Équipe d’ingénieurs ECET en visite de chantier et lecture de plans"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/90 via-navy/80 to-navy-deep/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,110,156,0.25),transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/90 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-steel" />
            Bureau d’Études Techniques — Maroc
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
            Expert Civil Engineering Technologies
            <span className="block text-steel">ECET</span>
          </h1>

          <p className="mt-5 max-w-2xl text-lg text-white/85 md:text-xl">
            Études, conception et maîtrise d’œuvre pour les infrastructures, les bâtiments et
            l’aménagement — de la planification à la réception des ouvrages.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={openQuoteModal}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-steel px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-steel/30 transition-all hover:bg-white hover:text-navy"
            >
              <FileText className="h-4 w-4" />
              Demander une étude
            </button>
            <a
              href="#projets"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projets');
              }}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-white hover:bg-white/10"
            >
              Voir nos projets
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Trust strip */}
        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-6">
          {trustItems.map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-white/80">
              <span className="h-1 w-1 rounded-full bg-steel" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
