'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CX = 250;
const W = 150;
const H = 48;
const T = 13;

function Slab({
  y,
  offset,
  top,
  left,
  right,
}: {
  y: number;
  offset: number;
  top: string;
  left: string;
  right: string;
}) {
  return (
    <g
      className="exploded-layer"
      data-layer=""
      style={{ '--offset': `${offset}px` } as CSSProperties}
    >
      <polygon
        points={`${CX - W},${y + H / 2} ${CX},${y + H} ${CX},${y + H + T} ${CX - W},${y + H / 2 + T}`}
        fill={left}
      />
      <polygon
        points={`${CX + W},${y + H / 2} ${CX},${y + H} ${CX},${y + H + T} ${CX + W},${y + H / 2 + T}`}
        fill={right}
      />
      <polygon
        points={`${CX},${y} ${CX + W},${y + H / 2} ${CX},${y + H} ${CX - W},${y + H / 2}`}
        fill={top}
        stroke="#f4f0e6"
        strokeOpacity="0.4"
      />
      <circle cx={CX} cy={y + H / 2} r="2.4" fill="#f4f0e6" fillOpacity="0.55" />
    </g>
  );
}

export default function ExplodedStructure() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--explode', '1');
      el.dataset.exploded = 'true';
      return;
    }

    el.style.setProperty('--explode', '0.12');

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      end: 'bottom 55%',
      scrub: 0.5,
      onUpdate: (self) => {
        const progress = 0.12 + self.progress * 0.88;
        el.style.setProperty('--explode', progress.toFixed(3));
        if (progress > 0.62) el.dataset.exploded = 'true';
        else delete el.dataset.exploded;
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <div ref={ref} className="exploded-stage h-full w-full">
      <svg
        viewBox="0 0 560 480"
        role="img"
        aria-labelledby="exploded-title"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <title id="exploded-title">
          Vue éclatée d’un bâtiment en quatre niveaux : toiture, plancher haut, plancher bas et
          fondations
        </title>

        <line
          x1={CX}
          y1={34}
          x2={CX}
          y2={462}
          stroke="#b5894c"
          strokeOpacity="0.4"
          strokeDasharray="4 7"
        />
        <line
          x1={CX - 96}
          y1={80}
          x2={CX - 96}
          y2={430}
          stroke="#16382c"
          strokeOpacity="0.12"
          strokeDasharray="2 8"
        />
        <line
          x1={CX + 96}
          y1={80}
          x2={CX + 96}
          y2={430}
          stroke="#16382c"
          strokeOpacity="0.12"
          strokeDasharray="2 8"
        />

        <Slab y={100} offset={-82} top="#2f6b52" left="#16382c" right="#1d4a39" />
        <Slab y={175} offset={-26} top="#3c7a61" left="#1d4a39" right="#245844" />
        <Slab y={250} offset={28} top="#2f6b52" left="#16382c" right="#1d4a39" />
        <Slab y={325} offset={82} top="#b5894c" left="#8a6534" right="#9c7540" />
      </svg>
    </div>
  );
}
