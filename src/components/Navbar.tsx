'use client';

import { useState, type MouseEvent } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import EcetLogo from './EcetLogo';
import SocialIcon from './SocialIcons';
import { navLinks, socials } from '@/data/ecetData';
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
      <div className="bg-navy text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-2 sm:flex-row">
          <span className="text-xs">
            © 2026 ECET — Expert Civil Engineering Technologies. Tous droits réservés.
          </span>
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                className="text-white/80 transition-colors hover:text-white"
              >
                {s.label === 'Email' ? (
                  <Mail className="h-4 w-4" />
                ) : (
                  <SocialIcon label={s.label} className="h-4 w-4" />
                )}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
          <a href="#accueil" onClick={goToSection('#accueil')} className="flex items-center gap-3">
            <EcetLogo className="h-10 w-10" />
            <span className="leading-tight">
              <span className="block text-xl font-bold text-heading">ECET</span>
              <span className="block text-xs text-body">Bureau d’Études</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={goToSection(link.href)}
                className="text-body transition-colors hover:text-steel"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={openQuoteModal}
              className="rounded-md bg-steel px-4 py-2 text-sm font-semibold text-white"
            >
              Contact
            </button>
          </div>

          <button
            className="rounded p-2 text-heading md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Ouvrir le menu"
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
                className="rounded px-3 py-2 text-body hover:bg-surface-subtle"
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
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
