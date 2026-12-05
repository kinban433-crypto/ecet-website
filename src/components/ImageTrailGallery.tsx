'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Move } from 'lucide-react';
import { projects } from '@/data/ecetData';
import SectionHeading from './SectionHeading';

interface TrailItem {
  id: number;
  src: string;
  x: number;
  y: number;
  rot: number;
}

export default function ImageTrailGallery() {
  const [trail, setTrail] = useState<TrailItem[]>([]);
  const lastSpawn = useRef(0);
  const nextId = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
    },
    []
  );

  const spawn = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const now = performance.now();
    if (now - lastSpawn.current < 85) return;
    lastSpawn.current = now;

    const rect = event.currentTarget.getBoundingClientRect();
    const project = projects[nextId.current % projects.length];
    const id = nextId.current;
    nextId.current += 1;

    setTrail((previous) => [
      ...previous.slice(-7),
      {
        id,
        src: project.image,
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        rot: (Math.random() - 0.5) * 12,
      },
    ]);

    const timer = window.setTimeout(() => {
      setTrail((previous) => previous.filter((item) => item.id !== id));
    }, 980);
    timers.current.push(timer);
  };

  return (
    <section id="galerie" className="border-y border-border bg-cream-deep/50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Galerie"
          title="Nos chantiers en images"
          subtitle="Survolez les photos : chaque mouvement fait apparaître une réalisation ECET en écho."
        />

        <div
          onPointerMove={spawn}
          data-trail-count={trail.length}
          className="relative mt-10 overflow-hidden rounded-2xl border border-border bg-surface p-3 lg:cursor-crosshair"
        >
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {projects.map((project) => (
              <figure key={project.id} className="relative overflow-hidden rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.domaine}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/30 to-transparent px-3 pb-2.5 pt-8 text-[11px] font-medium text-cream">
                  {project.title}
                </figcaption>
              </figure>
            ))}
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
            {trail.map((item) => (
              <img
                key={item.id}
                data-trail-image
                src={item.src}
                alt=""
                className="trail-item absolute h-[104px] w-[148px] rounded-lg border border-cream/60 object-cover shadow-2xl"
                style={
                  {
                    left: item.x,
                    top: item.y,
                    '--rot': `${item.rot}deg`,
                  } as CSSProperties
                }
              />
            ))}
          </div>

          <p className="pointer-events-none absolute right-3 top-3 z-30 hidden items-center gap-2 rounded-full bg-forest-deep/80 px-3 py-1.5 text-[11px] font-medium text-cream backdrop-blur motion-reduce:hidden lg:flex">
            <Move className="h-3 w-3" aria-hidden="true" />
            Survolez la galerie
          </p>
        </div>
      </div>
    </section>
  );
}
