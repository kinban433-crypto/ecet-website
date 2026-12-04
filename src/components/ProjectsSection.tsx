'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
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
    <section id="projets" className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-bold text-heading">Projets Réalisés</h2>
        <p className="mt-3 max-w-2xl text-body">
          Sélection d’ouvrages emblématiques réalisés par ECET.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(p)}
              data-reveal
              className="group text-left"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 border-l-4 border-steel pl-4">
                <h3 className="text-lg font-semibold text-heading">{p.title}</h3>
                <p className="mt-1 text-body">{p.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-lg bg-surface p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl font-bold text-heading">{selected.title}</h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fermer"
                className="rounded p-1 text-body hover:text-heading"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <dl className="mt-6 space-y-4">
              <div>
                <dt className="font-semibold text-heading">Localisation</dt>
                <dd className="text-body">{selected.localisation}</dd>
              </div>
              <div>
                <dt className="font-semibold text-heading">Domaine</dt>
                <dd className="text-body">{selected.domaine}</dd>
              </div>
              <div>
                <dt className="font-semibold text-heading">Mission ECET</dt>
                <dd className="text-body">{selected.mission}</dd>
              </div>
              <div>
                <dt className="font-semibold text-heading">Livrables &amp; Conformité</dt>
                <dd className="text-body">{selected.livrables}</dd>
              </div>
          </dl>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="mt-8 w-full rounded-md bg-steel px-4 py-2 font-semibold text-white"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
