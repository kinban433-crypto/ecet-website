import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ECET — Expert Civil Engineering Technologies | Bureau d’Études au Maroc',
  description:
    'ECET — Expert Civil Engineering Technologies : bureau d’études techniques multidisciplinaire au Maroc. Études, conception et maîtrise d’œuvre pour infrastructures, bâtiments et aménagement.',
  openGraph: {
    title: 'ECET — Expert Civil Engineering Technologies',
    description:
      'Bureau d’études techniques multidisciplinaire au Maroc : infrastructures, bâtiments, eau et environnement.',
    type: 'website',
    locale: 'fr_MA',
  },
};

export const viewport = {
  themeColor: '#1B365D',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body>
      <a href="#accueil" className="skip-link">
        Aller au contenu principal
      </a>
      {children}
    </body>
    </html>
  );
}
