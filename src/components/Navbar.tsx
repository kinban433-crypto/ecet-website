'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Menu, X } from 'lucide-react';
import EcetWordmark from './EcetWordmark';
import SocialIcon from './SocialIcons';
import { navLinks, pageLinks, socials } from '@/data/ecetData';
import { scrollToSection } from '@/lib/scroll';

const watchedSections = ['accueil', 'expertise', 'projets', 'clients'];

type LenisLike = {
  on?: (event: string, cb: () => void) => void;
  off?: (event: string, cb: () => void) => void;
};

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#accueil');

  useEffect(() => {
    if (!isHome) return;

    const updateActive = () => {
      let current = '#accueil';
      for (const id of watchedSections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = `#${id}`;
      }
      setActive(current);
    };

    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    lenis?.on?.('scroll', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
      lenis?.off?.('scroll', updateActive);
    };
  }, [isHome]);

  const goToSection =
    (hash: string) =>
    (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      scrollToSection(hash);
      setOpen(false);
    };

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-forest-deep text-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2">
          <p className="hidden text-[11px] text-cream/70 sm:block">
            © 2026 ECET – Bureau d’études.
          </p>
          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                className="text-cream/70 transition-colors hover:text-cream"
              >
                {social.label === 'Email' ? (
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <SocialIcon label={social.label} className="h-3.5 w-3.5" />
                )}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Link
            href="/"
            aria-label="ECET – Bureau d’études, accueil"
            className="shrink-0"
          >
            <EcetWordmark size="md" />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
            {navLinks.map((link) => {
              const hash = link.href.split('#')[1];
              return (
                <a
                  key={link.label}
                  href={isHome ? `#${hash}` : link.href}
                  onClick={isHome ? goToSection(hash) : undefined}
                  className={`text-[13px] transition-colors ${
                    isHome && active === `#${hash}`
                      ? 'font-semibold text-forest'
                      : 'font-medium text-heading/75 hover:text-forest'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            {pageLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[13px] transition-colors ${
                  pathname === link.href
                    ? 'font-semibold text-forest'
                    : 'font-medium text-heading/75 hover:text-forest'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="rounded p-2 text-heading lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-b border-border bg-cream lg:hidden">
          <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Navigation mobile">
            {navLinks.map((link) => {
              const hash = link.href.split('#')[1];
              return (
                <a
                  key={link.label}
                  href={isHome ? `#${hash}` : link.href}
                  onClick={isHome ? goToSection(hash) : () => setOpen(false)}
                  className={`rounded px-3 py-2 text-sm transition-colors hover:bg-cream-deep ${
                    isHome && active === `#${hash}`
                      ? 'font-semibold text-forest'
                      : 'text-heading/80'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            {pageLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded px-3 py-2 text-sm transition-colors hover:bg-cream-deep ${
                  pathname === link.href ? 'font-semibold text-forest' : 'text-heading/80'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
