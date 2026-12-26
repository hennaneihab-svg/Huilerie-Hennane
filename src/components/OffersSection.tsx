import { lazy, useEffect, useRef } from 'react';
import { Check, Disc3, Droplets, Package } from 'lucide-react';
import { GlassSafe } from '@/components/GlassErrorBoundary';
import { Reveal } from '@/components/Reveal';
import { buildWhatsAppUrl, type OfferItem, type SiteCopy } from '@/data/content';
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

interface OffersSectionProps {
  copy: SiteCopy;
  canUseWebGLGlass: boolean;
  prefersReducedMotion: boolean;
}

const OFFER_ICONS: Record<OfferItem['id'], typeof Droplets> = {
  familles: Droplets,
  commercants: Package,
  trituration: Disc3,
};

export function OffersSection({
  copy,
  canUseWebGLGlass,
  prefersReducedMotion,
}: OffersSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLDivElement>(null);

  // Viewport-gated 60fps scroll-linked GPU parallax + gentle scale(1 -> 1.06) drift (zero React setState)
  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgImgRef.current;
    if (!section || !bg) return;

    if (prefersReducedMotion) {
      bg.style.transform = 'translate3d(0, 0, 0) scale(1)';
      return;
    }

    let rafId = 0;
    let inView = false;

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const translateY = (progress - 0.5) * 48;
      const scale = 1.0 + progress * 0.06;
      bg.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    };

    const onScroll = () => {
      if (inView && !rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView && !rafId) {
          rafId = window.requestAnimationFrame(update);
        }
      },
      { rootMargin: '200px 0px 200px 0px' }
    );

    observer.observe(section);
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const renderCardBody = (offer: OfferItem) => {
    const isFeatured = Boolean(offer.featured);
    const FormatIcon = OFFER_ICONS[offer.id];
    const waUrl = buildWhatsAppUrl(offer.whatsappMessage);

    return (
      <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-7">
        <div>
          {/* Top bar: format icon + crisp full-width static liquid-glass badge on featured offer (micro-fix #2) + volume pill */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-linen/20 pb-4">
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
                  isFeatured
                    ? 'border-gold-light/60 bg-gold/25 text-gold-light'
                    : 'border-linen/25 bg-[#0F140D]/55 text-gold-light'
                }`}
              >
                <FormatIcon className="h-4.5 w-4.5" strokeWidth={1.6} aria-hidden="true" />
              </span>

              {isFeatured ? (
                <GlassSafe
                  enabled={canUseWebGLGlass}
                  fallback={
                    <span className="inline-flex h-6.5 items-center whitespace-nowrap rounded-full bg-gold px-3.5 text-[11px] font-semibold text-ink">
                      {offer.badge}
                    </span>
                  }
                >
                  <GlassCard
                    surface="frosted"
                    tintAmount="clear"
                    tintColor="#B88A2Ef0"
                    className="inline-flex h-6.5 items-center rounded-full border border-gold-light/55 px-3.5"
                  >
                    <span className="whitespace-nowrap text-[11px] font-semibold leading-none text-ink">
                      {offer.badge}
                    </span>
                  </GlassCard>
                </GlassSafe>
              ) : (
                <span className="text-xs font-semibold uppercase tracking-wide text-gold-light">
                  {offer.badge}
                </span>
              )}
            </div>

            <span className="rounded-full border border-linen/25 bg-[#0F140D]/65 px-3 py-1 text-xs font-semibold text-linen">
              {offer.volumeTag}
            </span>
          </div>

          <h3 className="mt-5 font-display text-h3 font-semibold text-linen">
            {offer.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-linen/90 sm:text-[15px]">
            {offer.description}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-linen/15 pt-5">
            {offer.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2.5 text-sm text-linen/95">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-light"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Official GlassButton WhatsApp CTA — guaranteed single line */}
        <div className="mt-7 pt-2">
          <GlassSafe
            enabled={canUseWebGLGlass}
            fallback={
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-semibold backdrop-blur-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  isFeatured
                    ? 'bg-gold text-ink hover:bg-gold-light'
                    : 'border border-gold-light/60 bg-[#0F140D]/75 text-linen hover:bg-gold hover:text-ink'
                }`}
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{offer.ctaLabel}</span>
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
              className={`w-full px-4 text-sm ${
                isFeatured
                  ? 'bg-gold text-ink hover:bg-gold-light'
                  : 'border border-gold-light/55 bg-olive/90 text-linen hover:bg-gold hover:text-ink'
              }`}
            >
              <a href={waUrl} target="_blank" rel="noopener noreferrer">
                {offer.ctaLabel}
              </a>
            </GlassButton>
          </GlassSafe>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="offres"
      className="dark relative overflow-hidden border-y border-hairline-dark bg-[#0F140D] py-[var(--spacing-section)] text-linen"
    >
      {/* Full-bleed Nano Banana pure golden olive oil ribbon (optimized WebP 68KB) with smooth 60fps scroll-linked motion */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={bgImgRef}
          className="h-full w-full bg-cover bg-center opacity-95 will-change-transform"
          style={{
            backgroundImage: `url('${asset('images/offers-oil-bg.webp')}')`,
          }}
        />
        {/* Light veil so the sweeping golden oil stays vivid behind the translucent glass cards */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F140D]/62 via-[#0F140D]/28 to-[#0F140D]/72" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <Reveal staggerIndex={0} className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="tracking-eyebrow text-eyebrow mb-3 font-sans font-semibold uppercase text-gold-light">
              {copy.offers.eyebrow}
            </p>
            <h2 className="font-display text-h2 font-semibold text-linen">
              {copy.offers.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-body text-linen/90">{copy.offers.subtitle}</p>
            <p className="mt-2 text-xs font-semibold text-gold-light">
              {copy.offers.pricingNote}
            </p>
          </div>
        </Reveal>

        {/* Balanced, airy 3-column translucent liquid-glass cards with unified 80ms stagger */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-7">
          {copy.offers.items.map((offer, idx) => {
            const isFeatured = Boolean(offer.featured);
            return (
              <Reveal key={offer.id} staggerIndex={idx + 1} className="h-full">
                <article className="relative h-full">
                  {/* Sibling GlassCard layer paused off-screen via IntersectionObserver(rootMargin: 200px) */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                    <GlassSafe
                      className="h-full w-full"
                      enabled={canUseWebGLGlass}
                      fallback={
                        <div
                          className={`h-full w-full rounded-[26px] backdrop-blur-[18px] backdrop-saturate-150 ${
                            isFeatured
                              ? 'border border-gold/75 bg-[#0F140D]/52 shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-1 ring-gold/30'
                              : 'border border-linen/22 bg-[#0F140D]/48 shadow-[0_20px_50px_rgba(0,0,0,0.38)]'
                          }`}
                        />
                      }
                    >
                      <GlassCard
                        surface="frosted"
                        tintAmount="clear"
                        tintColor={isFeatured ? '#1218106e' : '#0F140D66'}
                        className={`h-full w-full rounded-[26px] ${
                          isFeatured
                            ? 'border border-gold/75 ring-1 ring-gold/30'
                            : 'border border-linen/22'
                        }`}
                      />
                    </GlassSafe>
                  </div>

                  {renderCardBody(offer)}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
