import { useRef } from 'react';
import { Disc3, Droplets, MapPin, Store } from 'lucide-react';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import { useHeroParallax } from '@/hooks/useHeroParallax';
import { BUSINESS, buildWhatsAppUrl, type SiteCopy } from '@/data/content';
import { WhatsAppIcon } from '@/components/Icons';

const asset = (relativePath: string) => `${import.meta.env.BASE_URL}${relativePath}`;

interface HeroSectionProps {
  copy: SiteCopy;
  canUseWebGLGlass: boolean;
  canPlayAmbientVideo: boolean;
  enableParallax: boolean;
}

export function HeroSection({
  copy,
  canUseWebGLGlass,
  canPlayAmbientVideo,
  enableParallax,
}: HeroSectionProps) {
  const bgRef = useRef<HTMLDivElement>(null);
  useHeroParallax(bgRef, enableParallax);

  const whatsappUrl = buildWhatsAppUrl(copy.hero.primaryWhatsappMsg);
  const proofIcons = [Disc3, Droplets, Store];

  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-olive-night pt-24 pb-12 text-linen sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Ambient Hero backdrop: seamless 60fps loop video (auto-disabled on reduced-motion / Save-Data / slow network) + static photo fallback */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        {canPlayAmbientVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={asset('assets/images/hero_background_real.jpg')}
            className="h-full w-full object-cover opacity-40"
          >
            <source src={asset('assets/motion/hero-loop.webm')} type="video/webm" />
            <source src={asset('assets/motion/hero-loop.mp4')} type="video/mp4" />
          </video>
        ) : (
          <div
            className="h-full w-full bg-cover bg-center opacity-30"
            style={{
              backgroundImage: `url('${asset('assets/images/hero-background.jpg')}'), url('${asset('assets/images/hero_background_real.jpg')}')`,
            }}
          />
        )}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-olive-night/80 via-olive-night/68 to-olive-night"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Asymmetric 12-column editorial hero */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy & CTAs */}
          <div className="min-w-0 lg:col-span-7">
            <p className="tracking-eyebrow text-eyebrow mb-4 font-sans font-semibold uppercase text-gold-light">
              {copy.hero.eyebrow}
            </p>

            <h1 className="font-display text-hero font-semibold text-linen">
              {copy.hero.title}
            </h1>

            <p className="mt-3 font-display text-h3 font-normal text-linen/90">
              {copy.hero.titleDeck}
            </p>

            <p className="mt-5 max-w-[58ch] text-lead text-linen/80">
              {copy.hero.subtitle}
            </p>

            {/* Primary WhatsApp CTA (Official GlassButton tinted gold, with CSS glass fallback) + Secondary Maps CTA */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              {canUseWebGLGlass ? (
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
              ) : (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-gold-light/40 bg-gold/95 px-6 text-center text-sm font-semibold text-ink backdrop-blur-md transition-colors duration-200 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:px-7"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span className="sm:hidden">{copy.hero.primaryCtaShort}</span>
                  <span className="hidden sm:inline">{copy.hero.primaryCta}</span>
                </a>
              )}

              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-linen/35 bg-olive-deep/65 px-6 text-center text-sm font-medium text-linen backdrop-blur-sm transition-colors duration-200 hover:border-gold-light hover:bg-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <MapPin className="h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.6} aria-hidden="true" />
                <span>{copy.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Authentic Bottling Photograph Frame */}
          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-md lg:ms-auto lg:me-0">
              <div className="relative overflow-hidden rounded-[var(--radius-frame)] border border-linen/15 bg-olive-deep shadow-[var(--shadow-photo)]">
                <img
                  src={asset('assets/images/hero_background_real.jpg')}
                  alt={copy.hero.photoCaption}
                  className="aspect-[4/5] w-full object-cover object-center"
                  loading="eager"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-olive-night/90 via-olive-night/35 to-transparent px-5 pt-12 pb-4">
                  <span className="inline-block border-s-2 border-gold ps-3 text-xs font-semibold tracking-wide text-gold-light uppercase">
                    {copy.hero.photoBadge}
                  </span>
                </div>
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-linen/70">
                {copy.hero.photoCaption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 3 Factual Proofs Bar */}
        <div className="mt-12 border-t border-linen/15 pt-7 lg:mt-16">
          <ul className="grid gap-5 sm:grid-cols-3 sm:gap-6">
            {copy.hero.proofs.map((proof, idx) => {
              const Icon = proofIcons[idx];
              return (
                <li
                  key={proof}
                  className="flex items-center gap-3.5 text-sm font-medium text-linen/90"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-linen/15 bg-olive-deep text-gold-light">
                    <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span>{proof}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
