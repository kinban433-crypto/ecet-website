'use client';

import { useState, type MouseEvent } from 'react';
import { Mail, Menu, Phone, X } from 'lucide-react';
import EcetLogo from './EcetLogo';
import SocialIcon from './SocialIcons';
import { navLinks, socials, contactInfo } from '@/data/ecetData';
import { scrollToSection } from '@/lib/scroll';
import { openQuoteModal } from '@/lib/quoteModal';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const goToSection =
    (href: string) =>
    (e: MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      scrollToSection(href.slice(1));
      setOpen(false);
    };

  return (
    <header className="sticky top-0 z-50">
      {/* Top utility bar */}
      <div className="bg-navy-deep text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-2 text-xs sm:flex-row">
          <div className="flex items-center gap-4 text-white/80">
            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              {contactInfo.phone}
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              {contactInfo.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                className="text-white/70 transition-colors hover:text-white"
              >
                {s.label === 'Email' ? (
                  <Mail className="h-3.5 w-3.5" />
                ) : (
                  <SocialIcon label={s.label} className="h-3.5 w-3.5" />
                )}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="border-b border-border/60 bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <a href="#accueil" onClick={goToSection('#accueil')} className="flex items-center gap-3">
            <EcetLogo className="h-9 w-9" />
            <span className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-heading">ECET</span>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-body">
                Bureau d’Études
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={goToSection(link.href)}
                className="relative text-sm font-medium text-body transition-colors hover:text-steel after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-steel after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={openQuoteModal}
              className="rounded-md bg-steel px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-navy"
            >
              Demander une étude
            </button>
          </div>

          <button
            className="rounded p-2 text-heading md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-surface md:hidden">
          <nav className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={goToSection(link.href)}
                className="rounded px-3 py-2 text-body transition-colors hover:bg-surface-subtle hover:text-steel"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                openQuoteModal();
              }}
              className="mt-2 rounded-md bg-steel px-4 py-2 text-sm font-semibold text-white"
            >
              Demander une étude
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
