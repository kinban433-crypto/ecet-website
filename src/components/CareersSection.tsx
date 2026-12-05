import Link from 'next/link';
import { ArrowRight, BriefcaseBusiness } from 'lucide-react';
import { contactInfo } from '@/data/ecetData';

export default function CareersSection() {
  return (
    <section id="carrieres" className="border-y border-border bg-surface py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="flex items-center gap-2 text-sm font-medium text-forest">
            <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
            Carrières
          </p>
          <h2 className="mt-2 text-[26px] text-heading">Rejoignez nos équipes</h2>
          <p className="mt-2 text-sm leading-relaxed text-body">
            Ingénieurs, techniciens et chefs de projet : participez à des ouvrages d’envergure au
            Maroc. Envoyez votre candidature à{' '}
            <a
              href={`mailto:${contactInfo.careersEmail}`}
              className="font-medium text-forest underline-offset-2 hover:underline"
            >
              {contactInfo.careersEmail}
            </a>
            .
          </p>
        </div>

        <Link
          href="/carrieres"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
        >
          Voir les offres &amp; candidater
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
