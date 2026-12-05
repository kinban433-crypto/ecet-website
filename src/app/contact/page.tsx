import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { contactInfo } from '@/data/ecetData';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contactez ECET – Bureau d’études à Casablanca : 161, Centre Tah, 4e étage, bureau 15, Bd Tah, Aïn Chock. Téléphone +212 6 64 42 74 68, email contact@ecet.ma.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact, ECET – Bureau d’études',
    description:
      'Bureau d’études techniques à Casablanca : structure, électricité, fluides, VRD, environnement et management de projet.',
    url: '/contact',
    images: [
      {
        url: '/images/og-cover.jpg',
        width: 1392,
        height: 752,
        alt: 'ECET – Bureau d’études, bureau d’études techniques à Casablanca',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact, ECET – Bureau d’études',
    description:
      'Bureau d’études techniques à Casablanca : structure, électricité, fluides, VRD, environnement et management de projet.',
    images: ['/images/og-cover.jpg'],
  },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="bg-cream pb-20 pt-12">
        <div className="mx-auto max-w-6xl px-5">
          <h1 className="max-w-2xl text-[30px] leading-tight text-heading sm:text-[38px] md:text-[48px]">
            Parlons de votre projet
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-body md:text-[15px]">
            Une étude, une conception, un suivi de chantier ou une expertise technique ? Écrivez-nous
            et notre équipe vous répondra rapidement.
          </p>

          <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <ContactForm />

            <aside className="rounded-2xl bg-forest-deep p-7 text-cream">
              <h2 className="text-2xl text-cream">Nos coordonnées</h2>

              <ul className="mt-5 space-y-4 text-sm text-cream/80">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{contactInfo.address}</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <a
                    href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                    className="transition-colors hover:text-cream"
                  >
                    {contactInfo.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="break-all transition-colors hover:text-cream"
                  >
                    {contactInfo.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{contactInfo.hours}</span>
                </li>
              </ul>

              <Link
                href={contactInfo.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
              >
                Itinéraire Google Maps
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <p className="mt-6 border-t border-cream/15 pt-4 text-xs leading-relaxed text-cream/60">
                ECET – Bureau d’études. Expert Civil Engineering Technologie, Casablanca,
                Maroc.
              </p>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
