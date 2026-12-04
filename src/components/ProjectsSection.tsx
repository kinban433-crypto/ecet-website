'use client';

import { useEffect, useState } from 'react';
import { X, MapPin, Tag } from 'lucide-react';
import { projects, type Project } from '@/data/ecetData';

export default function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section id="projets" className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-steel">
            Réalisations
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-heading md:text-4xl">
            Projets Réalisés
          </h2>
          <p className="mt-4 text-body">
            Sélection d’ouvrages emblématiques réalisés par ECET.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(p)}
              data-reveal
              className="group text-left"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur">
                    <MapPin className="h-3 w-3" />
                    {p.localisation}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/80">{p.caption}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/70 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selected.image}
                alt={selected.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-transparent" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fermer"
                className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white backdrop-blur transition-colors hover:bg-white/40"
              >
                <X className="h-5 w-5" />
              </button>
              <h3 className="absolute bottom-4 left-5 text-2xl font-bold tracking-tight text-white">
                {selected.title}
              </h3>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-steel/10 px-3 py-1 text-xs font-medium text-steel">
                  <MapPin className="h-3 w-3" />
                  {selected.localisation}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-subtle px-3 py-1 text-xs font-medium text-body">
                  <Tag className="h-3 w-3" />
                  {selected.domaine}
                </span>
              </div>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-steel">
                    Mission ECET
                  </dt>
                  <dd className="mt-1 text-body">{selected.mission}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-steel">
                    Livrables &amp; Conformité
                  </dt>
                  <dd className="mt-1 text-body">{selected.livrables}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="mt-6 w-full rounded-md bg-steel px-4 py-2.5 font-semibold text-white transition-colors hover:bg-navy"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
