'use client';

import { useEffect } from 'react';

export function SectionNavigation() {
  useEffect(() => {
    let frame = 0;
    const stop = () => window.cancelAnimationFrame(frame);

    const navigate = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        !(event.target instanceof Element)
      )
        return;

      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || link.target || link.hasAttribute('download')) return;

      const target = document.getElementById(link.hash.slice(1));
      if (!target || !target.closest('#beranda')) return;

      event.preventDefault();
      stop();
      if (window.location.hash !== link.hash) {
        window.history.pushState(null, '', link.hash);
      }

      const start = window.scrollY;
      const root = document.documentElement;
      const bottom = Math.max(0, root.scrollHeight - window.innerHeight);
      const topPadding =
        parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const destination =
        target.id === 'beranda'
          ? 0
          : Math.max(
              0,
              Math.min(
                start + target.getBoundingClientRect().top - topPadding,
                bottom,
              ),
            );
      const distance = destination - start;
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      const duration = Math.min(
        reducedMotion ? 650 : 1150,
        450 + Math.abs(distance) * 0.35,
      );
      const startedAt = performance.now();

      const scroll = (now: number) => {
        const progress = Math.min(Math.max((now - startedAt) / duration, 0), 1);
        const eased = progress * progress * (3 - 2 * progress);
        window.scrollTo({ top: start + distance * eased, behavior: 'instant' });
        if (progress < 1) {
          frame = window.requestAnimationFrame(scroll);
        } else {
          target.focus({ preventScroll: true });
        }
      };

      if (Math.abs(distance) < 1) {
        target.focus({ preventScroll: true });
      } else {
        frame = window.requestAnimationFrame(scroll);
      }
    };

    document.addEventListener('click', navigate);
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('popstate', stop);
    return () => {
      stop();
      document.removeEventListener('click', navigate);
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
      window.removeEventListener('popstate', stop);
    };
  }, []);

  return null;
}
