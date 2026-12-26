import { lazy, useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';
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
  const sectionRef = useRef<HTMLElement>(null);
  const photoFrameRef = useRef<HTMLDivElement>(null);

  useHeroParallax(photoFrameRef, enableParallax);

  // Pause Hero background CSS animations automatically when scrolled out of view (0% GPU bleed into #offres)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        section.dataset.heroVisible = visible ? 'true' : 'false';
      },
      { threshold: 0.02 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const whatsappUrl = buildWhatsAppUrl(copy.hero.primaryWhatsappMsg);

  return (
    <section
      ref={sectionRef}
      id="accueil"
      data-hero-visible="true"
      className="relative overflow-hidden bg-[#11160F] pt-24 pb-14 text-linen sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Subtle animated golden olive oil backdrop + asymmetric dark-to-visible transparency scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={asset('images/offers-oil-bg.webp')}
          alt=""
          width={1200}
          height={675}
          loading="eager"
          fetchPriority="low"
          decoding="async"
          className="hero-oil-drift h-full w-full object-cover object-center opacity-[0.58] md:opacity-[0.66]"
        />

        {/* Warm ambient golden breathing light (desktop only, auto-paused off-screen) */}
        <div
          className="hero-halo-primary absolute -top-24 start-[4%] hidden h-[520px] w-[520px] rounded-full md:block"
          style={{
            background:
              'radial-gradient(circle, rgba(216, 172, 82, 0.24) 0%, rgba(184, 138, 46, 0.08) 45%, rgba(17, 22, 15, 0) 74%)',
          }}
        />

        {/* Asymmetric directional scrim: visible golden oil on the copy side, darker atmospheric anchor behind the real photo (auto-mirrors in RTL) */}
        <div className="hero-asymmetric-scrim absolute inset-0" />

        {/* Clean top & bottom integration fades */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(17,22,15,0.62) 0%, rgba(17,22,15,0) 18%, rgba(17,22,15,0) 78%, #11160F 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Asymmetric 12-column editorial Hero */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy & CTAs (crisp readability over the visible animated backdrop) */}
          <div className="min-w-0 lg:col-span-7 [text-shadow:0_2px_20px_rgba(17,22,15,0.72)]">
            <Reveal immediate staggerIndex={0}>
              <p className="tracking-eyebrow text-eyebrow mb-4 font-sans font-semibold uppercase text-gold-light">
                {copy.hero.eyebrow}
              </p>

              <h1 className="font-display text-hero font-semibold text-linen">
                {copy.hero.title}
              </h1>

              <p className="mt-3 font-display text-h3 font-normal text-linen/95">
                {copy.hero.titleDeck}
              </p>

              <p className="mt-5 max-w-[56ch] text-lead text-linen/88">
                {copy.hero.subtitle}
              </p>
            </Reveal>

            {/* Primary WhatsApp CTA (Official GlassButton + CSS fallback) + Secondary Maps CTA */}
            <Reveal
              immediate
              staggerIndex={1}
              className="mt-8 flex flex-col gap-3 [text-shadow:none] sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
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
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-linen/30 bg-[#11160F]/55 px-6 text-center text-sm font-medium text-linen backdrop-blur-md transition-colors duration-300 hover:border-gold-light hover:bg-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <MapPin className="h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.6} aria-hidden="true" />
                <span>{copy.hero.secondaryCta}</span>
              </a>
            </Reveal>
          </div>

          {/* Real Huilerie Hennane Bottles Photo: translucent smoked-glass bezel + balanced dark veil */}
          <div className="lg:col-span-5">
            <Reveal immediate staggerIndex={2}>
              <div ref={photoFrameRef} className={enableParallax ? 'will-change-transform' : undefined}>
                <figure className="relative mx-auto max-w-[335px] sm:max-w-[385px] lg:ms-auto lg:me-0 lg:max-w-[405px]">
                  <div className="relative overflow-hidden rounded-[28px] border border-gold-light/30 bg-[#11160F]/42 p-2 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-[4px] md:backdrop-blur-md">
                    <div className="relative overflow-hidden rounded-[20px] bg-[#141812]">
                      <img
                        src={asset('assets/images/hero-bottles.webp')}
                        alt={copy.hero.photoCaption}
                        width={576}
                        height={720}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        className="aspect-[4/5] w-full object-cover object-center brightness-[0.94] contrast-[1.04] saturate-[0.96]"
                      />
                      {/* Studio-spot radial veil: keeps real gold/black crests sharp while softening edge glare */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_42%_45%,rgba(17,22,15,0)_42%,rgba(17,22,15,0.52)_100%)]"
                      />
                      {/* Bottom dark vignette so floating glass badge seats cleanly */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11160F]/86 via-[#11160F]/20 to-[#11160F]/12"
                      />

                      {/* Semi-transparent frosted glass floating badge */}
                      <div className="dark absolute inset-x-3.5 bottom-3.5">
                        <div className="flex items-center justify-center rounded-full border border-linen/25 bg-[#11160F]/64 px-4 py-2.5 text-xs font-semibold text-linen shadow-[0_12px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-[6px] md:backdrop-blur-md">
                          <span>{copy.hero.photoBadge}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <figcaption className="mt-3.5 text-center text-xs leading-relaxed text-linen/75 lg:text-start">
                    {copy.hero.photoCaption}
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 3 Factual Proofs Bar — Pure Editorial Typography (zero circular AI-slop icons) */}
        <Reveal staggerIndex={3} className="mt-12 border-t border-gold-light/20 pt-7 lg:mt-16">
          <ul className="divide-y divide-linen/12 sm:grid sm:grid-cols-3 sm:gap-6 sm:divide-y-0">
            {copy.hero.proofs.map((proof) => (
              <li
                key={proof}
                className="flex items-center gap-3 py-3 text-[13.5px] font-medium leading-snug text-linen/92 first:pt-0 last:pb-0 sm:block sm:border-s sm:border-linen/15 sm:py-0 sm:ps-6 sm:text-sm first:sm:border-s-0 first:sm:ps-0"
              >
                <span
                  aria-hidden="true"
                  className="block h-px w-4 shrink-0 bg-gold-light/80 sm:mb-2.5 sm:h-[1.5px] sm:w-7"
                />
                <span>{proof}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
