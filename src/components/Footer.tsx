'use client';

import { contactInfo, agencies, socials } from '@/data/ecetData';
import { openQuoteModal } from '@/lib/quoteModal';
import { Mail, Phone } from 'lucide-react';
import EcetLogo from './EcetLogo';

export default function Footer() {
  return (
    <footer id="blog" className="bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <EcetLogo className="h-10 w-10" />
              <span className="leading-tight">
                <span className="block text-lg font-bold tracking-tight">ECET</span>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-white/60">
                  Bureau d’Études
                </span>
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/70">
              Expert Civil Engineering Technologies — bureau d’études techniques multidisciplinaire au
              Maroc.
            </p>
            <button
              type="button"
              onClick={openQuoteModal}
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-steel px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy"
            >
              Demander une étude
            </button>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>{contactInfo.address}</li>
              <li>
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {contactInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {contactInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={contactInfo.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Réseaux */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
              Réseaux
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Agences */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
              Nos Agences
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {agencies.map((a) => (
                <li key={a.city}>
                  <a href="#agences" className="text-white/70 transition-colors hover:text-white">
                    {a.city}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row">
          <span>© 2026 ECET — Expert Civil Engineering Technologies. Tous droits réservés.</span>
          <span>Bureau d’Études Techniques · Maroc</span>
        </div>
      </div>
    </footer>
  );
}
