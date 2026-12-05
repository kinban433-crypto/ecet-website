import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import EcetWordmark from '@/components/EcetWordmark';

export const metadata: Metadata = {
  title: 'Page introuvable (404)',
  description:
    'La page demandée est introuvable. Retrouvez les services, projets et coordonnées d’ECET – Bureau d’études à Casablanca.',
  alternates: { canonical: '/404' },
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Page introuvable (404), ECET – Bureau d’études',
    description:
      'La page demandée est introuvable. Retrouvez les services, projets et coordonnées d’ECET – Bureau d’études à Casablanca.',
    url: '/404',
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
    title: 'Page introuvable (404), ECET – Bureau d’études',
    description:
      'La page demandée est introuvable. Retrouvez les services, projets et coordonnées d’ECET – Bureau d’études à Casablanca.',
    images: ['/images/og-cover.jpg'],
  },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-5 py-16 text-center">
      <Link href="/" aria-label="ECET – Bureau d’études, accueil">
        <EcetWordmark size="lg" />
      </Link>

      <h1 className="mt-10 text-[44px] leading-tight text-heading md:text-[56px]">
        Page introuvable
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-body">
        La page que vous cherchez a peut-être été déplacée ou n’existe plus. Retrouvez nos services
        et nos projets depuis l’accueil.
      </p>

      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Retour à l’accueil
      </Link>
    </main>
  );
}
