import { lazy, useEffect, useRef, useState } from 'react';
import { Disc3, Droplets, MapPin, Store } from 'lucide-react';
import { GlassSafe } from '@/components/GlassErrorBoundary';
import { Reveal } from '@/components/Reveal';
import { useHeroParallax } from '@/hooks/useHeroParallax';
import { BUSINESS, buildWhatsAppUrl, type SiteCopy } from '@/data/content';
import { WhatsAppIcon } from '@/components/Icons';

const GlassButton = lazy(() =>
  import('@/components/liquid-glass/glass-button').then((m) => ({
    default: m.GlassButton,
  }))
);

const asset = (relativePath: string) => `${import.meta.env.BASE_URL}${relativePath}`;

const GRAIN_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

interface NetworkInfoLike {
  saveData?: boolean;
  effectiveType?: string;
}

interface HeroSectionProps {
  copy: SiteCopy;
  canUseWebGLGlass: boolean;
  enableParallax: boolean;
}

export function HeroSection({
  copy,
  canUseWebGLGlass,
  enableParallax,
}: HeroSectionProps) {
  const photoFrameRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowVideo, setAllowVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useHeroParallax(photoFrameRef, enableParallax);

  // Enable seamless pouring video strictly post-hydration unless reduced-motion or Save-Data / 2G
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as Navigator & { connection?: NetworkInfoLike }).connection;
    const saveData = Boolean(conn?.saveData);
    const slow2g = conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g';
    if (!reduced && !saveData && !slow2g) {
      setAllowVideo(true);
    }
  }, []);

  // Auto-pause video when Hero scrolls out of view (frees 100% decoder/GPU before #offres)
  useEffect(() => {
    if (!allowVideo) return;
    const fig = figureRef.current;
    const vid = videoRef.current;
    if (!fig || !vid) return;

    const tryPlay = () => {
      const p = vid.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Silent fallback to pristine WebP poster (e.g., iOS Low Power Mode)
          setVideoReady(false);
        });
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      tryPlay();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          vid.pause();
        }
      },
      { rootMargin: '150px 0px 150px 0px', threshold: 0.01 }
    );

    observer.observe(fig);
    return () => {
      observer.disconnect();
      vid.pause();
    };
  }, [allowVideo]);

  const whatsappUrl = buildWhatsAppUrl(copy.hero.primaryWhatsappMsg);
  const proofIcons = [Disc3, Droplets, Store];

  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-[#11160F] pt-24 pb-14 text-linen sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Pure CSS textured dark olive background (#11160F) + slow organic breathing amber halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="hero-halo-primary absolute -top-24 right-[8%] h-[560px] w-[560px] rounded-full sm:h-[680px] sm:w-[680px]"
          style={{
            background:
              'radial-gradient(circle, rgba(216, 172, 82, 0.22) 0%, rgba(184, 138, 46, 0.08) 42%, rgba(17, 22, 15, 0) 72%)',
          }}
        />
        <div
          className="hero-halo-secondary absolute bottom-[-140px] left-[-100px] h-[520px] w-[520px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(184, 138, 46, 0.14) 0%, rgba(45, 62, 41, 0.16) 45%, rgba(17, 22, 15, 0) 74%)',
          }}
        />
        <div
          className="absolute inset-0 hidden opacity-[0.045] md:block"
          style={{ backgroundImage: GRAIN_DATA_URI }}
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#11160F] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Asymmetric 12-column editorial Hero */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy & CTAs */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal immediate staggerIndex={0}>
              <p className="tracking-eyebrow text-eyebrow mb-4 font-sans font-semibold uppercase text-gold-light">
                {copy.hero.eyebrow}
              </p>

              <h1 className="font-display text-hero font-semibold text-linen">
                {copy.hero.title}
              </h1>

              <p className="mt-3 font-display text-h3 font-normal text-linen/92">
                {copy.hero.titleDeck}
              </p>

              <p className="mt-5 max-w-[56ch] text-lead text-linen/82">
                {copy.hero.subtitle}
              </p>
            </Reveal>

            {/* Primary WhatsApp CTA (Official GlassButton + CSS fallback) + Secondary Maps CTA */}
            <Reveal immediate staggerIndex={1} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <GlassSafe
                className="w-full sm:w-auto"
                enabled={canUseWebGLGlass}
                fallback={
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-gold-light/40 bg-gold/95 px-5 text-center text-sm font-semibold text-ink backdrop-blur-md transition-colors duration-300 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto sm:px-7"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span className="sm:hidden">{copy.hero.primaryCtaShort}</span>
                    <span className="hidden sm:inline">{copy.hero.primaryCta}</span>
                  </a>
                }
              >
                <GlassButton
                  asChild
                  material="tinted"
                  size="lg"
                  tempo="quick"
                  icon={<WhatsAppIcon className="h-4 w-4 shrink-0" />}
                  iconPosition="start"
                  className="w-full max-w-full bg-gold px-4 text-sm text-ink hover:bg-gold-light sm:w-auto sm:px-6 sm:text-[15px]"
                >
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <span className="sm:hidden">{copy.hero.primaryCtaShort}</span>
                    <span className="hidden sm:inline">{copy.hero.primaryCta}</span>
                  </a>
                </GlassButton>
              </GlassSafe>

              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-linen/30 bg-olive-deep/55 px-6 text-center text-sm font-medium text-linen backdrop-blur-md transition-colors duration-300 hover:border-gold-light hover:bg-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <MapPin className="h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.6} aria-hidden="true" />
                <span>{copy.hero.secondaryCta}</span>
              </a>
            </Reveal>
          </div>

          {/* Studio Pouring Olive Oil Cinemagraph ("Le Fil d'Or"): instant WebP poster + seamless 60fps loop */}
          <div className="lg:col-span-5">
            <Reveal immediate staggerIndex={2}>
              <div ref={photoFrameRef} className={enableParallax ? 'will-change-transform' : undefined}>
                <figure
                  ref={figureRef}
                  className="relative mx-auto max-w-[335px] sm:max-w-[385px] lg:ms-auto lg:me-0 lg:max-w-[405px]"
                >
                  {/* Soft warm golden back-glow behind the studio frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-6 hidden rounded-[40px] blur-3xl md:block"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 45%, rgba(216, 172, 82, 0.24) 0%, rgba(184, 138, 46, 0.08) 50%, transparent 78%)',
                    }}
                  />

                  <div className="relative overflow-hidden rounded-[26px] border border-gold-light/25 bg-[#151c13] p-1.5 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.72)]">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[21px] bg-[#141812]">
                      {/* Instant LCP Frame-0 WebP Studio Master (30 KB) */}
                      <img
                        src={asset('assets/images/hero-pour-poster.webp')}
                        alt={copy.hero.photoCaption}
                        width={720}
                        height={900}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        className="h-full w-full object-cover object-center"
                      />

                      {/* Seamless 60fps Optical-Flow Pouring Video (auto-pauses off-screen, silent poster fallback on iOS Low Power Mode) */}
                      {allowVideo && (
                        <video
                          ref={videoRef}
                          aria-hidden="true"
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="auto"
                          disablePictureInPicture
                          disableRemotePlayback
                          onPlaying={() => setVideoReady(true)}
                          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-200 ${
                            videoReady ? 'opacity-100' : 'opacity-0'
                          }`}
                        >
                          <source src={asset('assets/video/hero-pour.webm')} type="video/webm" />
                          <source src={asset('assets/video/hero-pour.mp4')} type="video/mp4" />
                        </video>
                      )}

                      {/* Soft bottom vignette for natural editorial integration */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11160F]/82 via-transparent to-[#11160F]/12"
                      />

                      {/* Semi-transparent frosted glass floating badge */}
                      <div className="dark absolute inset-x-3.5 bottom-3.5">
                        <div className="flex items-center justify-center rounded-full border border-linen/25 bg-[#11160F]/68 px-4 py-2.5 text-xs font-semibold text-linen shadow-[0_12px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md">
                          <span>{copy.hero.photoBadge}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <figcaption className="mt-3.5 text-center text-xs leading-relaxed text-linen/70 lg:text-start">
                    {copy.hero.photoCaption}
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 3 Factual Proofs Bar */}
        <Reveal staggerIndex={3} className="mt-12 border-t border-linen/15 pt-7 lg:mt-16">
          <ul className="grid gap-5 sm:grid-cols-3 sm:gap-6">
            {copy.hero.proofs.map((proof, idx) => {
              const Icon = proofIcons[idx];
              return (
                <li
                  key={proof}
                  className="flex items-center gap-3.5 text-sm font-medium text-linen/90"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-linen/15 bg-olive-deep/75 text-gold-light">
                    <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span>{proof}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
