import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import EcetWordmark from './EcetWordmark';
import SectionHeading from './SectionHeading';
import { brand, contactInfo } from '@/data/ecetData';

export default function AboutSection() {
  return (
    <section id="qui-sommes-nous" className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Bienvenue chez ECET" />

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/team-ecet.jpg"
                alt="Équipe d’ingénieurs et de cadres du bureau d’études ECET"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-forest/10" />
            </div>
            <div className="absolute bottom-4 left-4 rounded-md bg-cream/95 px-4 py-3 shadow-sm">
              <EcetWordmark size="sm" />
            </div>
          </div>

          <div>
            <p className="text-sm leading-relaxed text-body md:text-[15px]">
              <strong className="font-semibold text-heading">
                {brand.fullName} ({brand.name})
              </strong>{' '}
              est votre partenaire de confiance dans le domaine du génie civil, du BTP et de la
              construction. Basé à Casablanca, notre bureau d’études techniques vous accompagne en
              conception, planification et gestion de projets.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-body md:text-[15px]">
              Nos missions couvrent les études, le dimensionnement, les pièces écrites et la
              maîtrise d’œuvre : de l’esquisse aux plans d’exécution, puis au suivi des travaux.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-5 text-xs text-body">
              <span>Depuis {brand.since}</span>
              <span className="h-3 w-px bg-border" aria-hidden="true" />
              <span>{brand.city}</span>
              <span className="h-3 w-px bg-border" aria-hidden="true" />
              <span>Bâtiment, TP et fluides</span>
            </div>

            <p className="mt-4 text-xs text-body">{contactInfo.addressShort}</p>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest underline-offset-4 hover:underline"
            >
              En savoir plus sur ECET
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
