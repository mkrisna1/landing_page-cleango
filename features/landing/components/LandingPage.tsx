import Image from 'next/image';
import { CleanGoLogo } from '@/components/ui/CleanGoLogo';
import { Icon } from '@/components/ui/Icon';
import { AppPreview } from './AppPreview';
import { MobileNav } from './MobileNav';
import { RoomComparison } from './RoomComparison';
import { ScrollToTop } from './ScrollToTop';
import { SectionNavigation } from './SectionNavigation';
import {
  bookingSteps,
  customerContact,
  faqs,
  features,
  landingNav,
  services,
} from '../data/landingContent';

const content = 'mx-auto w-full max-w-[1232px] px-40 max-md:px-22';
const section = content + ' py-96 max-md:py-60';
const heading =
  'font-display text-[clamp(2.35rem,4.4vw,3.75rem)] leading-[1.1] font-extrabold tracking-[-0.045em]';
const action =
  'inline-flex min-h-48 items-center justify-center gap-10 rounded-[10px] px-20 text-[14px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4';

function Brand() {
  return (
    <a
      href="#beranda"
      className="inline-flex items-center gap-10 max-[380px]:gap-7"
      aria-label="CleanGo — Beranda"
    >
      <CleanGoLogo size={34} />
      <span className="font-display text-[22px] font-extrabold max-[380px]:text-[18px]">
        CleanGo
      </span>
    </a>
  );
}

export function LandingPage({
  downloadUrl,
  adminUrl,
}: {
  downloadUrl: string;
  adminUrl: string;
}) {
  return (
    <div id="beranda" tabIndex={-1} className="bg-surface font-sans text-ink">
      <header className="sticky top-0 z-40 h-[var(--landing-header-height)] border-b border-line-soft bg-surface">
        <div
          className={
            content +
            ' flex h-full items-center justify-between gap-24 max-md:gap-10 max-md:px-14 max-[380px]:gap-6 max-[380px]:px-10'
          }
        >
          <Brand />
          <nav
            aria-label="Navigasi utama"
            className="flex items-center gap-x-28 text-[14px] font-semibold text-ink-soft max-md:hidden"
          >
            {landingNav.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-44 items-center hover:text-accent"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-8 max-[380px]:gap-5">
            <a
              href={adminUrl}
              className={
                action +
                ' whitespace-nowrap bg-accent px-16 text-white hover:bg-accent-hover max-md:min-h-44 max-md:px-10 max-md:text-[13px] max-[380px]:px-8 max-[380px]:text-[12px]'
              }
            >
              Masuk Admin{' '}
              <span aria-hidden="true" className="max-md:hidden">
                ↗
              </span>
            </a>
            <MobileNav />
          </div>
        </div>
      </header>

      <main>
        <section
          aria-labelledby="landing-title"
          className="relative isolate overflow-hidden bg-ink"
        >
          <div className="absolute inset-y-0 right-0 w-[60%] max-md:relative max-md:h-[300px] max-md:w-full max-sm:h-[235px]">
            <Image
              src="/branding/cleango-landing-cleaner.webp"
              alt="Ilustrasi petugas kebersihan di ruang keluarga"
              fill
              preload
              sizes="(max-width: 767px) 100vw, 60vw"
              className="object-cover object-[64%_42%] max-md:object-[65%_41%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-r from-ink via-ink/12 to-transparent max-md:bg-linear-to-t max-md:from-ink max-md:via-transparent"
            />
          </div>
          <div
            className={
              content +
              ' relative flex min-h-[560px] items-center py-70 max-md:min-h-0 max-md:pt-6 max-md:pb-42'
            }
          >
            <div className="w-[53%] max-w-[600px] motion-safe:animate-[soft-rise_480ms_ease-out_both] max-md:w-full">
              <h1
                id="landing-title"
                className="font-display text-[clamp(3.05rem,5.3vw,6.2rem)] leading-[1.04] font-extrabold tracking-[-0.055em] text-white"
              >
                Rumah bersih, jadwal tetap{' '}
                <span className="text-accent-glow">milikmu.</span>
              </h1>
              <p className="mt-24 max-w-[430px] text-[17px] leading-relaxed text-accent-soft max-md:mt-16 max-md:text-[15px]">
                Pesan jasa kebersihan, pilih jadwal, dan pantau kedatangan
                cleaner dalam satu aplikasi CleanGo.
              </p>
              <div className="mt-32 flex flex-wrap gap-12 max-md:mt-24">
                <a
                  href="#unduh"
                  className={action + ' bg-accent-glow text-ink hover:bg-white'}
                >
                  Unduh Aplikasi <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="#layanan"
                  className={
                    action +
                    ' border border-white/40 text-white hover:bg-white/12'
                  }
                >
                  Lihat Layanan
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="benefit-title"
          className={content + ' pt-70 pb-76 max-md:py-56'}
        >
          <h2 id="benefit-title" className={heading + ' text-center'}>
            Kebersihan jadi lebih praktis
          </h2>
          <div className="mt-35 grid grid-cols-3 gap-16 max-md:grid-cols-1 max-md:gap-10">
            {features.map(({ icon, title, text }) => (
              <div
                key={title}
                className="rounded-[16px] border border-line-soft bg-surface-soft p-23 max-md:grid max-md:grid-cols-[44px_1fr] max-md:gap-x-13 max-md:p-16"
              >
                <div className="mb-13 grid size-44 place-items-center rounded-[12px] bg-accent-soft max-md:row-span-2 max-md:mb-0">
                  <Icon name={icon} />
                </div>
                <h3 className="text-[18px] font-bold">{title}</h3>
                <p className="mt-5 max-w-[290px] text-[15px] leading-relaxed text-ink-muted">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="layanan"
          tabIndex={-1}
          aria-labelledby="services-title"
          className="bg-canvas"
        >
          <div className={section}>
            <div className="flex items-end justify-between gap-24 max-sm:block">
              <h2 id="services-title" className={heading}>
                Layanan untuk rumahmu
              </h2>
              <a
                href="#unduh"
                className="inline-flex min-h-44 shrink-0 items-center gap-8 font-bold text-accent-hover hover:underline"
              >
                Buka katalog di aplikasi <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="mt-30 grid grid-cols-3 gap-18 max-md:grid-cols-1">
              {services.map(({ title, text, image }) => (
                <article
                  key={title}
                  className="enter-on-scroll group overflow-hidden rounded-[19px] border border-line bg-surface hover:border-accent-ring motion-safe:transition-colors"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-accent-soft">
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 94vw, 33vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.045]"
                    />
                  </div>
                  <div className="p-22">
                    <h3 className="text-[18px] font-bold">{title}</h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
                      {text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="cara-kerja"
          tabIndex={-1}
          aria-labelledby="steps-title"
          className={
            section +
            ' grid grid-cols-[0.88fr_1fr] items-center gap-68 max-md:grid-cols-1 max-md:gap-26'
          }
        >
          <RoomComparison />
          <div>
            <h2 id="steps-title" className={heading}>
              Pesan dalam tiga langkah
            </h2>
            <ol className="mt-24 space-y-16">
              {bookingSteps.map(({ title, text }, index) => (
                <li key={title} className="flex gap-14">
                  <span
                    aria-hidden="true"
                    className="grid size-39 shrink-0 place-items-center rounded-full bg-accent-soft text-[15px] font-bold text-accent-hover"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-bold">{title}</h3>
                    <p className="text-[15px] leading-relaxed text-ink-muted">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="unduh"
          tabIndex={-1}
          aria-labelledby="download-title"
          className="overflow-hidden bg-linear-to-b from-accent-soft to-surface"
        >
          <div
            className={
              content + ' pt-72 pb-48 text-center max-md:pt-50 max-md:pb-34'
            }
          >
            <p className="mb-12 text-[14px] font-bold text-accent-hover">
              CleanGo untuk Android
            </p>
            <h2
              id="download-title"
              className={heading + ' mx-auto max-w-[680px] text-balance'}
            >
              Pesan dan pantau cleaner dari ponselmu
            </h2>
            <p className="mx-auto mt-15 max-w-[490px] text-[16px] leading-relaxed text-ink-muted max-md:text-[15px]">
              Pilih layanan, jadwalkan kunjungan, dan cek progres pesanan di
              aplikasi CleanGo.
            </p>
            <a
              href={downloadUrl}
              className={
                action +
                ' mt-24 rounded-full bg-accent-hover px-24 text-white hover:bg-ink'
              }
            >
              <span aria-hidden="true">↓</span> Unduh APK CleanGo
            </a>
            <AppPreview />
          </div>
        </section>

        <section
          id="faq"
          tabIndex={-1}
          aria-labelledby="faq-title"
          className={
            section +
            ' grid grid-cols-[0.77fr_1fr] gap-45 max-md:grid-cols-1 max-md:gap-24'
          }
        >
          <h2 id="faq-title" className={heading}>
            Pertanyaan umum
          </h2>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map(({ title, text, showContact }) => (
              <details key={title} className="group">
                <summary className="flex min-h-60 cursor-pointer list-none items-center justify-between gap-14 py-12 text-[16px] font-bold [&::-webkit-details-marker]:hidden">
                  {title}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-[22px] leading-none text-accent-hover group-open:rotate-45 motion-safe:transition-transform"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[540px] pb-16 text-[15px] leading-relaxed text-ink-muted motion-safe:group-open:animate-[soft-rise_180ms_ease-out_both]">
                  {text}
                  {showContact && (
                    <>
                      {' Untuk informasi lebih lanjut, hubungi WhatsApp '}
                      <a
                        href={customerContact.whatsappHref}
                        className="font-semibold text-accent-hover underline"
                      >
                        {customerContact.phone}
                      </a>
                      {' atau kirim email ke '}
                      <a
                        href={customerContact.emailHref}
                        className="font-semibold text-accent-hover underline"
                      >
                        {customerContact.emailLabel}
                      </a>
                      .
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-ink text-accent-soft">
        <div
          className={
            content +
            ' grid grid-cols-[1.15fr_0.75fr_1.35fr_1fr] items-start gap-x-36 gap-y-28 pt-45 pb-38 text-[15px] leading-relaxed max-md:grid-cols-2 max-[440px]:grid-cols-1 max-[440px]:pt-32'
          }
        >
          <div className="text-white">
            <Brand />
            <p className="mt-12 max-w-[240px] text-accent-soft">
              Pemesanan jasa kebersihan dari ponsel.
            </p>
          </div>
          <nav aria-labelledby="footer-navigation-title">
            <h2
              id="footer-navigation-title"
              className="mb-10 text-[16px] font-bold text-white"
            >
              Jelajahi CleanGo
            </h2>
            {landingNav.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="flex min-h-32 w-fit items-center hover:text-white hover:underline"
              >
                {label}
              </a>
            ))}
            <a
              href={adminUrl}
              className="flex min-h-32 w-fit items-center hover:text-white hover:underline"
            >
              Masuk Admin
            </a>
          </nav>
          <section aria-labelledby="footer-contact-title">
            <h2
              id="footer-contact-title"
              className="mb-10 text-[16px] font-bold text-white"
            >
              Kontak
            </h2>
            <address className="space-y-8 not-italic">
              <p>
                WhatsApp CS:{' '}
                <a
                  href={customerContact.whatsappHref}
                  className="text-accent-glow underline underline-offset-4 hover:text-white"
                >
                  {customerContact.phone}
                </a>
              </p>
              <p>
                Email CS:{' '}
                <a
                  href={customerContact.emailHref}
                  className="text-accent-glow underline underline-offset-4 hover:text-white"
                >
                  {customerContact.emailLabel}
                </a>
              </p>
              <p>
                Sebelah NAOKI, Jl. Griyashanta Eksekutif, N526, Mojolangu, Kec.
                Lowokwaru
                <br />
                Kota Malang, Jawa Timur
              </p>
            </address>
          </section>
          <section aria-labelledby="footer-hours-title">
            <h2
              id="footer-hours-title"
              className="mb-10 text-[16px] font-bold text-white"
            >
              Jam layanan pelanggan
            </h2>
            <p>
              Setiap hari, 08.00–16.00 WIB
              <br />
              Kecuali hari libur nasional
            </p>
          </section>
        </div>
        <div className="border-t border-white/16">
          <p className={content + ' py-17 text-[13px]'}>
            © {new Date().getFullYear()} CleanGo.
          </p>
        </div>
      </footer>
      <SectionNavigation />
      <ScrollToTop />
    </div>
  );
}
