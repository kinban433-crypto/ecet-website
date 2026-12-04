'use client';

import { services } from '@/data/ecetData';

export default function ServicesSection() {
  return (
    <section id="expertise" className="bg-surface-subtle py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-steel">
            Expertise
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-heading md:text-4xl">
            Nos Services
          </h2>
          <p className="mt-4 text-body">
            Un accompagnement complet des études, de la conception à la maîtrise d’œuvre, pour les
            projets d’infrastructure et de bâtiment au Maroc.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, index) => {
            const Icon = s.icon;
            return (
              <article
                key={s.title}
                data-reveal
                className="group relative rounded-xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-steel/40 hover:shadow-lg hover:shadow-navy/5"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-steel/10 text-steel transition-colors group-hover:bg-steel group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-xs text-body/50">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight text-heading">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-body">{s.description}</p>
                <div className="mt-6 h-0.5 w-8 bg-border transition-all duration-300 group-hover:w-16 group-hover:bg-steel" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
