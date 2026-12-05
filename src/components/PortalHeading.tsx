'use client';

import { useEffect, useRef } from 'react';

/**
 * Section heading whose letters open through a 3D "portal" when scrolled into view.
 * The full title stays in the DOM as screen-reader text; letters are decorative.
 * Under prefers-reduced-motion the plain letters are shown with no animation.
 */
export default function PortalHeading({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    el.classList.add('portal-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('portal-in');
            observer.disconnect();
          }
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');
  let charIndex = 0;

  return (
    <h2 ref={ref} className={`portal-text ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" data-portal-letters>
        {words.map((word, wordIndex) => (
          <span key={`${word}-${wordIndex}`}>
            <span className="portal-word">
              {Array.from(word).map((char) => {
                const index = charIndex;
                charIndex += 1;
                return (
                  <span
                    key={index}
                    className="portal-char"
                    style={{ animationDelay: `${(index % 24) * 0.028}s` }}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
            {wordIndex < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </h2>
  );
}
