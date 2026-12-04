type LenisLike = {
  scrollTo: (target: HTMLElement | string, options?: unknown) => void;
};

declare global {
  interface Window {
    __lenis?: LenisLike;
  }
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const lenis = window.__lenis;
  if (lenis && typeof lenis.scrollTo === 'function') {
    lenis.scrollTo(target);
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
