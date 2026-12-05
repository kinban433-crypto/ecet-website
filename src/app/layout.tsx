import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { Inter, Playfair_Display } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ecet.ma'),
  title: {
    default: 'ECET – Expert Civil Engineering Technologie | Casablanca',
    template: '%s | ECET – Bureau d’études',
  },
  description:
    'ECET, Expert Civil Engineering Technologie, bureau d’études techniques à Casablanca : structure, électricité, fluides, VRD, environnement, management de projet, chiffrage et sécurité incendie.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'ECET – Expert Civil Engineering Technologie',
    description:
      'Bureau d’études techniques à Casablanca : structure, électricité, fluides, VRD, environnement, management de projet et sécurité incendie.',
    url: 'https://ecet.ma/',
    siteName: 'ECET – Bureau d’études',
    type: 'website',
    locale: 'fr_MA',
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
    title: 'ECET – Bureau d’études',
    description:
      'Bureau d’études techniques à Casablanca : structure, électricité, fluides, VRD, environnement, management de projet et sécurité incendie.',
    images: ['/images/og-cover.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: '#1d4a39',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <a href="#accueil" className="skip-link">
          Aller au contenu principal
        </a>
        {children}
      </body>
    </html>
  );
}
