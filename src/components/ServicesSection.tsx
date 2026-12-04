'use client';

import { services } from '@/data/ecetData';

export default function ServicesSection() {
  return (
    <section id="expertise" className="bg-surface-subtle py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-bold text-heading">Nos Services</h2>
        <p className="mt-3 max-w-2xl text-body">
          Un accompagnement complet des études, de la conception à la maîtrise d’œuvre, pour les
          projets d’infrastructure et de bâtiment au Maroc.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                data-reveal
                className="rounded-lg border border-border bg-surface p-8 shadow-sm transition-transform hover:-translate-y-1"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-md bg-steel/10 text-steel">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-heading">{s.title}</h3>
                <p className="mt-3 text-body">{s.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
