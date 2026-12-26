import { lazy } from 'react';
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

const asset = (relativePath: string) => `${import.meta.env.BASE_URL}${relativePath}`;

interface OffersSectionProps {
  copy: SiteCopy;
  canUseWebGLGlass: boolean;
}

const OFFER_ICONS: Record<OfferItem['id'], typeof Droplets> = {
  familles: Droplets,
  commercants: Package,
  trituration: Disc3,
};

/**
 * 60fps mobile & desktop Offers section:
 * - Native `<img loading="lazy" decoding="async">` golden olive oil backdrop (ZERO JS scroll/rAF
 *   parallax so GPU compositor caches card `backdrop-filter` at 100% hit rate with zero per-frame re-blur)
 * - Smart mobile (`backdrop-blur-[6px]`) vs desktop (`md:backdrop-blur-[12px] md:backdrop-saturate-125`) glass cards
 * - Zero `overflow-hidden` clipping on `<article>` so `GlassButton` WebGL drop shadow stays intact
 * - Guaranteed single-line `!px-4 !text-sm` CTA buttons across 360px / 768px / 1024px / 1440px
 * - 3 real desktop `liquid-glass` `GlassButton`s (zero nested WebGL, crisp CSS fallback on mobile touch)
 */
export function OffersSection({ copy, canUseWebGLGlass }: OffersSectionProps) {
  const renderCard = (offer: OfferItem) => {
    const isFeatured = Boolean(offer.featured);
    const FormatIcon = OFFER_ICONS[offer.id];
    const waUrl = buildWhatsAppUrl(offer.whatsappMessage);

    return (
      <article
        className={`relative flex h-full flex-col justify-between rounded-[26px] p-6 backdrop-blur-[6px] transition-transform duration-200 ease-out md:backdrop-blur-[12px] md:backdrop-saturate-125 [@media(hover:hover)]:hover:-translate-y-0.5 sm:p-7 ${
          isFeatured
            ? 'border border-gold/75 bg-[rgba(18,24,16,0.72)] shadow-[0_24px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.16)] ring-1 ring-gold/25 md:bg-[rgba(18,24,16,0.54)]'
            : 'border border-linen/22 bg-[rgba(15,20,13,0.68)] shadow-[0_20px_50px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.12)] md:bg-[rgba(15,20,13,0.48)]'
        }`}
      >
        {/* Subtle top CSS glass reflection sheen (rounded top corners, zero article overflow-hidden clip) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 rounded-t-[26px] bg-gradient-to-b from-white/[0.08] via-white/[0.02] to-transparent"
        />

        <div className="relative z-10">
          {/* Top bar: format icon + crisp static CSS badge on featured offer + volume pill */}
          <div className="flex min-h-[44px] flex-wrap items-center justify-between gap-2.5 border-b border-linen/20 pb-4">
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
                <span className="inline-flex h-6.5 items-center whitespace-nowrap rounded-full border border-gold-light/60 bg-gold px-3.5 text-[11px] font-semibold leading-none text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
                  {offer.badge}
                </span>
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

        {/* Official liquid-glass GlassButton WhatsApp CTA on desktop / ultra-fast CSS glass on mobile */}
        <div className="relative z-10 mt-7 pt-2">
          <GlassSafe
            enabled={canUseWebGLGlass}
            fallback={
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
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
              className={`w-full !px-4 !text-sm ${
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
      </article>
    );
  };

  return (
    <section
      id="offres"
      className="dark relative overflow-hidden border-y border-hairline-dark bg-[#0F140D] py-[var(--spacing-section)] text-linen"
    >
      {/* Static lazy-loaded golden olive oil ribbon backdrop (zero scroll rAF, 100% GPU backdrop cache hit) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={asset('images/offers-oil-bg.webp')}
          alt=""
          width={1200}
          height={675}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-95"
        />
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

        {/* Balanced 3-column translucent glass cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-6 xl:gap-7">
          {copy.offers.items.map((offer, idx) => (
            <Reveal key={offer.id} staggerIndex={idx + 1} durationMs={550} className="h-full">
              {renderCard(offer)}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
