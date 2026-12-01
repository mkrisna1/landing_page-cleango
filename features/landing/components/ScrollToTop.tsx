'use client';

import { useEffect, useState } from 'react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY >= 560);

    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="#beranda"
      aria-label="Kembali ke atas"
      title="Kembali ke atas"
      className="fixed right-20 bottom-[max(20px,env(safe-area-inset-bottom))] z-30 grid size-48 place-items-center rounded-full border border-white/30 bg-accent-hover text-[23px] leading-none text-white shadow-lg hover:bg-ink motion-safe:animate-[soft-rise_180ms_ease-out_both] motion-safe:transition-colors"
    >
      <span aria-hidden="true">↑</span>
    </a>
  );
}
