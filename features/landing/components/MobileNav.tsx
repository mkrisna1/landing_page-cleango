'use client';

import { landingNav } from '../data/landingContent';

export function MobileNav() {
  return (
    <details
      className="group relative md:hidden"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector('summary')?.focus();
        }
      }}
    >
      <summary
        aria-label="Menu navigasi"
        className="grid size-44 cursor-pointer list-none place-items-center rounded-[10px] border border-line bg-surface text-accent-hover hover:bg-accent-soft [&::-webkit-details-marker]:hidden"
      >
        <span aria-hidden="true" className="relative grid w-18 gap-4">
          <span className="h-2 w-full rounded-full bg-current motion-safe:transition-transform group-open:translate-y-6 group-open:rotate-45" />
          <span className="h-2 w-full rounded-full bg-current group-open:opacity-0" />
          <span className="h-2 w-full rounded-full bg-current motion-safe:transition-transform group-open:-translate-y-6 group-open:-rotate-45" />
        </span>
      </summary>
      <nav
        aria-label="Navigasi seluler"
        className="absolute top-full right-0 z-10 mt-8 w-[min(70vw,245px)] rounded-[14px] border border-line bg-surface p-6 text-[15px] font-semibold shadow-lg motion-safe:animate-[soft-rise_180ms_ease-out_both]"
      >
        {landingNav.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className="flex min-h-44 items-center rounded-[9px] px-13 hover:bg-accent-soft focus-visible:bg-accent-soft"
            onClick={(event) =>
              event.currentTarget.closest('details')?.removeAttribute('open')
            }
          >
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
}
