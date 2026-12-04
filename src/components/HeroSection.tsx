'use client';

import { openQuoteModal } from '@/lib/quoteModal';
import { scrollToSection } from '@/lib/scroll';

export default function HeroSection() {
  return (
    <section id="accueil" className="relative overflow-hidden">
      {/* Full-width engineering backdrop with navy overlay */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero.jpg"
          alt="Équipe d’ingénieurs ECET en visite de chantier et lecture de plans"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/80" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 text-center md:py-32">
        <h1 className="text-4xl font-bold text-white md:text-6xl">
          Expert Civil Engineering Technologies (ECET)
        </h1>
        <p className="mt-4 text-xl text-white/90 md:text-2xl">
          Leader en Ingénierie et Conseil au Maroc
        </p>
        <p className="mt-2 text-lg text-white/70">Innover pour Construire l’Avenir du Maroc</p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={openQuoteModal}
            className="rounded-md bg-steel px-6 py-3 font-semibold text-white"
          >
            Demander une Étude
          </button>
          <a
            href="#projets"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('projets');
            }}
            className="rounded-md border border-white px-6 py-3 font-semibold text-white"
          >
            Voir nos Projets
          </a>
        </div>
      </div>
    </section>
  );
}
