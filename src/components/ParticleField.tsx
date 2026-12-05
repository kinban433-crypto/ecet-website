'use client';

import { useEffect, useRef } from 'react';

type Particle = {
  x: number;
  y: number;
  hexX: number;
  hexY: number;
  cloudX: number;
  cloudY: number;
  r: number;
  color: string;
};

export default function ParticleField({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const colors = [
      'rgba(29, 74, 57, 0.45)',
      'rgba(181, 137, 76, 0.5)',
      'rgba(60, 122, 97, 0.4)',
    ];

    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let morphToHex = true;
    let lastSwitch = 0;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = width * 0.72;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.32;
      const points: { x: number; y: number }[] = [];

      for (let side = 0; side < 6; side += 1) {
        const a0 = (Math.PI / 3) * side - Math.PI / 2;
        const a1 = a0 + Math.PI / 3;
        for (let i = 0; i < 7; i += 1) {
          const t = i / 7;
          points.push({
            x: cx + radius * (Math.cos(a0) + (Math.cos(a1) - Math.cos(a0)) * t),
            y: cy + radius * (Math.sin(a0) + (Math.sin(a1) - Math.sin(a0)) * t),
          });
        }
      }

      const count = width < 640 ? 42 : Math.min(96, points.length * 2);
      particles = Array.from({ length: count }, (_, i) => {
        const target = points[i % points.length];
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          hexX: target.x + (Math.random() - 0.5) * 10,
          hexY: target.y + (Math.random() - 0.5) * 10,
          cloudX: Math.random() * width,
          cloudY: Math.random() * height,
          r: Math.random() * 1.6 + 0.9,
          color: colors[i % colors.length],
        };
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        const targetX = morphToHex ? p.hexX : p.cloudX;
        const targetY = morphToHex ? p.hexY : p.cloudY;
        p.x += (targetX - p.x) * 0.05;
        p.y += (targetY - p.y) * 0.05;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      if (time - lastSwitch > 5000) {
        morphToHex = !morphToHex;
        lastSwitch = time;
      }
      draw();
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      build();
      if (media.matches) {
        morphToHex = true;
        for (const p of particles) {
          p.x = p.hexX;
          p.y = p.hexY;
        }
        draw();
        return;
      }
      lastSwitch = performance.now();
      frame = requestAnimationFrame(loop);
    };

    start();
    const observer = new ResizeObserver(() => start());
    observer.observe(canvas);
    const onPreferenceChange = () => start();
    media.addEventListener?.('change', onPreferenceChange);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      media.removeEventListener?.('change', onPreferenceChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
