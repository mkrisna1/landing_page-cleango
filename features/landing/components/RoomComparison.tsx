'use client';

import Image from 'next/image';
import { useState } from 'react';

export function RoomComparison() {
  const [showAfter, setShowAfter] = useState(false);

  return (
    <figure className="enter-on-scroll">
      <button
        type="button"
        aria-label="Tampilkan ruangan setelah dibersihkan"
        aria-pressed={showAfter}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') setShowAfter(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') setShowAfter(false);
        }}
        onClick={() => setShowAfter((visible) => !visible)}
        className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[24px] bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-hover max-md:rounded-[14px]"
      >
        <Image
          src="/demo/room-before.webp"
          alt=""
          fill
          sizes="(max-width: 980px) 94vw, (max-width: 1232px) 44vw, 510px"
          className="object-cover"
        />
        <Image
          src="/demo/room-after.webp"
          alt=""
          fill
          sizes="(max-width: 980px) 94vw, (max-width: 1232px) 44vw, 510px"
          className={`object-cover transition-opacity duration-1000 ease-in-out motion-reduce:duration-180 ${showAfter ? 'opacity-100' : 'opacity-0'}`}
        />
      </button>
      <figcaption className="mt-8 text-center text-[13px] text-ink-muted">
        Arahkan kursor atau ketuk foto untuk membandingkan.
      </figcaption>
    </figure>
  );
}
