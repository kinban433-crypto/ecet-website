'use client';

import { contactInfo, agencies, socials } from '@/data/ecetData';
import { openQuoteModal } from '@/lib/quoteModal';

export default function Footer() {
  return (
    <footer id="blog" className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* ECET Maroc */}
          <div>
            <h3 className="text-lg font-bold">ECET Maroc</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li>{contactInfo.address}</li>
              <li>{contactInfo.phone}</li>
              <li>
                <a href={`mailto:${contactInfo.email}`} className="text-white/80 hover:text-white">
                  {contactInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={contactInfo.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/80 hover:text-white"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Réseaux & Contact */}
          <div>
            <h3 className="text-lg font-bold">Réseaux &amp; Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="text-white/80 transition-colors hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={openQuoteModal}
                  className="rounded-md bg-steel px-4 py-2 text-sm font-semibold text-white"
                >
                  Demander une Étude / Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Nos Agences */}
          <div>
            <h3 className="text-lg font-bold">Nos Agences</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {agencies.map((a) => (
                <li key={a.city}>
                  <a href="#agences" className="transition-colors hover:text-white">
                    {a.city}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-4 text-center text-xs text-white/60">
          © 2026 ECET — Expert Civil Engineering Technologies. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
