import { lazy, useRef } from 'react';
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
const GlassCard = lazy(() =>
  import('@/components/liquid-glass/glass-card').then((m) => ({
    default: m.GlassCard,
  }))
);

const asset = (relativePath: string) => `${import.meta.env.BASE_URL}${relativePath}`;

const GRAIN_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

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
  useHeroParallax(photoFrameRef, enableParallax);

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
          className="absolute inset-0 opacity-[0.045]"
          style={{ backgroundImage: GRAIN_DATA_URI }}
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#11160F] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Asymmetric 12-column editorial Hero */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy & CTAs */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal staggerIndex={0}>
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
            <Reveal staggerIndex={1} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <GlassSafe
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

          {/* Real Bottles Showcase: refined editorial frame, soft golden back-glow, gentle scroll float & liquid-glass badge */}
          <div className="lg:col-span-5">
            <Reveal staggerIndex={2}>
              <div ref={photoFrameRef} className={enableParallax ? 'will-change-transform' : undefined}>
                <figure className="relative mx-auto max-w-[335px] sm:max-w-[385px] lg:ms-auto lg:me-0 lg:max-w-[405px]">
                  {/* Soft warm golden back-glow behind the bottles */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-6 rounded-[40px] blur-3xl"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 45%, rgba(216, 172, 82, 0.24) 0%, rgba(184, 138, 46, 0.08) 50%, transparent 78%)',
                    }}
                  />

                  <div className="relative overflow-hidden rounded-[26px] border border-gold-light/25 bg-[#151c13] p-1.5 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.72)]">
                    <div className="relative overflow-hidden rounded-[21px]">
                      <img
                        src={asset('assets/images/hero-bottles.webp')}
                        alt={copy.hero.photoCaption}
                        width={576}
                        height={1024}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        className="aspect-[4/5] w-full object-cover object-center"
                      />
                      {/* Soft bottom vignette for natural editorial integration */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11160F]/82 via-transparent to-[#11160F]/15"
                      />

                      {/* Semi-transparent liquid-glass floating badge (dot removed per micro-fix #1) */}
                      <div className="dark absolute inset-x-3.5 bottom-3.5">
                        <GlassSafe
                          enabled={canUseWebGLGlass}
                          fallback={
                            <div className="flex items-center justify-center rounded-full border border-linen/25 bg-[#11160F]/68 px-4 py-2.5 text-xs font-semibold text-linen backdrop-blur-md">
                              <span>{copy.hero.photoBadge}</span>
                            </div>
                          }
                        >
                          <GlassCard
                            surface="frosted"
                            tintAmount="clear"
                            tintColor="#11160f8f"
                            className="rounded-full border border-linen/20 px-4 py-2.5"
                          >
                            <div className="flex items-center justify-center text-xs font-semibold text-linen">
                              <span>{copy.hero.photoBadge}</span>
                            </div>
                          </GlassCard>
                        </GlassSafe>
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
