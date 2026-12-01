'use client';

import Image from 'next/image';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import styles from './AppPreview.module.css';

const screens = [
  {
    title: 'Beranda',
    src: '/branding/cleango-app-home.webp',
    alt: 'Layar Beranda CleanGo dari header hingga navigasi bawah',
  },
  {
    title: 'Daftar layanan',
    src: '/branding/cleango-app-catalog.webp',
    alt: 'Layar Daftar Layanan CleanGo',
  },
  {
    title: 'Lacak pesanan',
    src: '/branding/cleango-app-tracking.webp',
    alt: 'Layar Lacak Pesanan CleanGo dengan peta rute, perkiraan tiba, dan tahapan layanan',
  },
] as const;

const arrowStyle =
  'grid size-44 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-surface text-[22px] leading-none text-accent-hover hover:border-accent-ring hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-hover motion-safe:transition-colors';

export function AppPreview() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [autoPlay, setAutoPlay] = useState(true);
  const [inView, setInView] = useState(false);
  const [{ step, rotations }, setCarousel] = useState({
    step: 0,
    rotations: screens.map(() => 0),
  });
  const activeIndex =
    ((step % screens.length) + screens.length) % screens.length;

  const move = useCallback((direction: -1 | 1) => {
    setCarousel(({ step, rotations }) => {
      const nextStep = step + direction;
      const incoming =
        ((nextStep % screens.length) + screens.length) % screens.length;
      return {
        step: nextStep,
        rotations: rotations.map((angle, index) =>
          index === incoming ? angle - direction * 360 : angle,
        ),
      };
    });
  }, []);

  useEffect(() => {
    if (!autoPlay || !inView) return;
    const timer = window.setTimeout(() => move(1), 5000);
    return () => window.clearTimeout(timer);
  }, [autoPlay, inView, move, step]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        setInView(visible);
        if (visible) stage.dataset.float = 'true';
      },
      { threshold: 0.25 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <figure
      aria-label="Preview aplikasi CleanGo"
      className="mx-auto mt-35 w-full max-w-[920px] max-sm:mt-24"
    >
      <div ref={stageRef} className={styles.stage}>
        {screens.map(({ title, src, alt }, index) => (
          <div
            key={title}
            className={styles.phone}
            aria-hidden={index !== activeIndex}
            style={
              {
                '--cleango-phone-angle': `${((step - index) * 360) / screens.length}deg`,
              } as CSSProperties
            }
          >
            <div
              className={styles.model}
              style={{ transform: `rotateY(${rotations[index]}deg)` }}
            >
              <div className={styles.frame}>
                <div className={styles.screen}>
                  <Image src={src} alt={alt} width={720} height={1600} />
                </div>
                <span aria-hidden="true" className={styles.island} />
              </div>
              <div aria-hidden="true" className={styles.back}>
                <div className={styles.cameraPlate}>
                  <span className={styles.lens} />
                  <span className={styles.lens} />
                  <span className={styles.lens} />
                  <span className={styles.flash} />
                </div>
                <span className={styles.backPanel} />
              </div>
              <span
                aria-hidden="true"
                className={`${styles.rail} ${styles.leftRail}`}
              />
              <span
                aria-hidden="true"
                className={`${styles.rail} ${styles.rightRail}`}
              />
              <span
                aria-hidden="true"
                className={`${styles.cap} ${styles.topCap}`}
              />
              <span
                aria-hidden="true"
                className={`${styles.cap} ${styles.bottomCap}`}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="relative mx-auto flex max-w-[310px] items-center justify-between gap-14">
        <button
          type="button"
          aria-label="Layar sebelumnya"
          className={arrowStyle}
          onClick={() => move(-1)}
        >
          <span aria-hidden="true">←</span>
        </button>
        <span
          aria-live={autoPlay ? 'off' : 'polite'}
          aria-atomic="true"
          className="text-[15px] font-bold text-ink"
        >
          {screens[activeIndex].title}
        </span>
        <button
          type="button"
          aria-label="Layar berikutnya"
          className={arrowStyle}
          onClick={() => move(1)}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
      <button
        type="button"
        className="mx-auto mt-8 block min-h-44 cursor-pointer rounded-full px-12 text-[13px] font-semibold text-accent-hover underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-accent-hover"
        onClick={() => setAutoPlay((playing) => !playing)}
      >
        {autoPlay ? 'Jeda putar otomatis' : 'Lanjutkan putar otomatis'}
      </button>
    </figure>
  );
}
