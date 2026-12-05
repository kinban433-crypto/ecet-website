import type { Metadata } from 'next';
import { Check, Mail } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CareersForm from '@/components/CareersForm';
import { contactInfo } from '@/data/ecetData';

export const metadata: Metadata = {
  title: 'Carrières',
  description:
    'Rejoignez ECET – Bureau d’études à Casablanca : ingénieurs structure, électricité et fluides, techniciens VRD, chefs de projet. Envoyez votre candidature au bureau d’études ECET.',
  alternates: { canonical: '/carrieres' },
  openGraph: {
    title: 'Carrières, ECET – Bureau d’études',
    description:
      'Rejoignez une équipe d’ingénierie pluridisciplinaire à Casablanca : structure, fluides, électricité, VRD et management de projet.',
    url: '/carrieres',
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
    title: 'Carrières, ECET – Bureau d’études',
    description:
      'Rejoignez une équipe d’ingénierie pluridisciplinaire à Casablanca : structure, fluides, électricité, VRD et management de projet.',
    images: ['/images/og-cover.jpg'],
  },
};

const reasons = [
  'Un bureau d’études techniques basé à Casablanca.',
  'Des projets de bâtiment, de génie civil et de VRD.',
  'Une équipe pluridisciplinaire : structure, fluides, électricité.',
  'Un suivi de proximité, de l’étude à l’exécution.',
];

export default function CarrieresPage() {
  return (
    <>
      <Navbar />
      <main className="bg-cream pb-20 pt-12">
        <div className="mx-auto max-w-6xl px-5">
          <h1 className="max-w-2xl text-[30px] leading-tight text-heading sm:text-[38px] md:text-[48px]">
            Construisez avec nous
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-body md:text-[15px]">
            ECET recrute des profils techniques motivés par l’ingénierie et le suivi de projets.
            Déposez votre candidature : nous étudions chaque profil.
          </p>

          <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <CareersForm />

            <aside className="rounded-2xl bg-forest-deep p-7 text-cream">
              <h2 className="text-2xl text-cream">Pourquoi rejoindre ECET ?</h2>
              <ul className="mt-5 space-y-3 text-sm text-cream/80">
                {reasons.map((reason) => (
                  <li key={reason} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-cream/15 pt-5">
                <p className="text-xs text-cream/60">Candidature par email</p>
                <a
                  href={`mailto:${contactInfo.careersEmail}?subject=${encodeURIComponent(
                    'Candidature spontanée, ECET – Bureau d’études'
                  )}`}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-cream underline-offset-4 hover:underline"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {contactInfo.careersEmail}
                </a>
                <p className="mt-3 text-xs leading-relaxed text-cream/60">
                  Pensez à joindre votre CV et, le cas échéant, des références de projets.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
