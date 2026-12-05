import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { agencies, contactInfo, socials } from '@/data/ecetData';
import SocialIcon from './SocialIcons';
import EcetWordmark from './EcetWordmark';

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <EcetWordmark size="md" light />
          <ul className="mt-5 space-y-4 text-[13px] text-cream/75">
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
          </ul>
        </div>

        <div>
          <h2 className="text-[15px] font-semibold text-cream">Réseaux</h2>
          <div className="mt-4 flex items-center gap-2.5">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                className="flex h-9 w-9 items-center justify-center rounded bg-cream/10 text-cream/80 transition-colors hover:bg-gold hover:text-forest-deep"
              >
                {social.label === 'Email' ? (
                  <Mail className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <SocialIcon label={social.label} className="h-4 w-4" />
                )}
              </a>
            ))}
          </div>
          <p className="mt-4 max-w-[18rem] text-[12px] leading-relaxed text-cream/60">
            Expert Civil Engineering Technologie (ECET), bureau d’études techniques à
            Casablanca.
          </p>
        </div>

        <div>
          <h2 className="text-[15px] font-semibold text-cream">Notre agence</h2>
          <ul className="mt-4 space-y-3 text-[13px] text-cream/75">
            {agencies.map((agency) => (
              <li key={agency.city} className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <Link href="/#zones" className="transition-colors hover:text-cream">
                  {agency.city}, {agency.region}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-1 px-5 py-5 text-center text-[11px] text-cream/55">
          <span>© 2026 ECET – Bureau d’études. Tous droits réservés.</span>
          <span>Bureau d’études techniques, Casablanca</span>
        </div>
      </div>
    </footer>
  );
}
