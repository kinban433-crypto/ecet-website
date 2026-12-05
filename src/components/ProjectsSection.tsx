'use client';

import { Fragment, useEffect, useState } from 'react';
import { MapPin, Tag, X } from 'lucide-react';
import { projects, type Project } from '@/data/ecetData';
import SectionHeading from './SectionHeading';

function ProjectCard({
  project,
  onOpen,
  stacked = false,
}: {
  project: Project;
  onOpen: (project: Project) => void;
  stacked?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`Voir le projet : ${project.title}`}
      className="project-card group block w-full overflow-hidden rounded-2xl border border-border bg-surface text-left shadow-md shadow-forest/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-forest/10"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-navy px-5 py-4">
        <h3 className="text-[16px] leading-snug text-white">{project.title}</h3>
        <span className="text-[11px] font-medium text-cream/70">
          {project.localisation}
        </span>
      </div>
              <div className={`relative overflow-hidden ${stacked ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`${project.title} — ${project.domaine}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      {stacked ? (
        <div className="hidden bg-surface px-5 py-4 md:block">
          <p className="text-xs leading-relaxed text-body">{project.caption}</p>
        </div>
      ) : null}
    </button>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section id="projets" className="bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Réalisations"
          title="Projets Réalisés"
          subtitle="Une sélection d’ouvrages d’infrastructure et de bâtiment accompagnés par nos équipes."
        />

        {/* Desktop: sticky stacking cards */}
        <div className="project-stack mt-10 pb-[42vh]" data-project-stack>
          {projects.map((project, index) => (
            <Fragment key={project.id}>
              <div className="project-stick" style={{ top: `${104 + index * 44}px` }}>
                <ProjectCard project={project} onOpen={setSelected} stacked />
              </div>
              {index < projects.length - 1 ? (
                <div aria-hidden="true" style={{ height: '28vh' }} />
              ) : null}
            </Fragment>
          ))}
        </div>

        {/* Mobile and reduced motion: static grid */}
        <div className="project-grid mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-project-grid>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelected} />
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/70 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl bg-surface shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/9]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selected.image}
                alt={`${selected.title} — ${selected.domaine}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 to-transparent" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fermer"
                className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white backdrop-blur transition-colors hover:bg-white/40"
              >
                <X className="h-5 w-5" />
              </button>
              <h3 className="absolute bottom-4 left-5 text-2xl text-white">{selected.title}</h3>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-steel/10 px-3 py-1 text-xs font-medium text-forest">
                  <MapPin className="h-3 w-3" />
                  {selected.localisation}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-xs font-medium text-body">
                  <Tag className="h-3 w-3" />
                  {selected.domaine}
                </span>
              </div>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="text-xs font-semibold text-forest">Mission ECET</dt>
                  <dd className="mt-1 text-body">{selected.mission}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-forest">Livrables et conformité</dt>
                  <dd className="mt-1 text-body">{selected.livrables}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="mt-6 w-full rounded-md bg-forest px-4 py-2.5 font-semibold text-cream transition-colors hover:bg-forest-deep"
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
