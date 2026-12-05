import Link from 'next/link';
import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { agencies, contactInfo } from '@/data/ecetData';
import EcetWordmark from './EcetWordmark';

export default function AgenciesSection() {
  const agency = agencies[0];

  return (
    <section id="zones" className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="relative overflow-hidden rounded-2xl bg-forest-deep">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={agency.image}
              alt="Immeuble de bureaux à Casablanca abritant l’agence ECET"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/60 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 rounded-md bg-cream/95 px-4 py-3 shadow-sm">
              <EcetWordmark size="sm" />
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-forest">Notre agence</p>
            <h2 className="mt-2 max-w-lg text-[30px] leading-tight text-heading md:text-[38px]">
              Une seule adresse, à Casablanca
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-body md:text-[15px]">
              Nos ingénieurs travaillent depuis notre siège d’Aïn Chock et interviennent sur
              l’ensemble du territoire marocain, aux côtés des maîtres d’ouvrage publics et privés.
            </p>

            <dl className="mt-7 space-y-4 border-t border-border pt-6 text-sm text-body">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-heading">{agency.city}</dt>
                  <dd>{contactInfo.address}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-heading">Téléphone</dt>
                  <dd>
                    <a
                      href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                      className="transition-colors hover:text-forest"
                    >
                      {contactInfo.phone}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-heading">Horaires</dt>
                  <dd>{contactInfo.hours}</dd>
                </div>
              </div>
            </dl>

            <Link
              href={contactInfo.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
            >
              Voir l’itinéraire
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
