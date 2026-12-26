import { Check } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { buildWhatsAppUrl, type SiteCopy } from '@/data/content';
import { WhatsAppIcon } from '@/components/Icons';

interface OffersSectionProps {
  copy: SiteCopy;
}

export function OffersSection({ copy }: OffersSectionProps) {
  const featuredOffer = copy.offers.items.find((item) => item.featured) ?? copy.offers.items[0];
  const secondaryOffers = copy.offers.items.filter((item) => item.id !== featuredOffer.id);

  return (
    <section
      id="offres"
      className="border-y border-hairline bg-sand py-[var(--spacing-section)] text-ink"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="tracking-eyebrow text-eyebrow mb-3 font-sans font-semibold uppercase text-gold-ink">
              {copy.offers.eyebrow}
            </p>
            <h2 className="font-display text-h2 font-semibold text-ink">
              {copy.offers.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-body text-ink-muted">{copy.offers.subtitle}</p>
            <p className="mt-2 text-xs font-semibold text-olive">
              {copy.offers.pricingNote}
            </p>
          </div>
        </Reveal>

        {/* Asymmetric 5/7 Conversion Grid (no identical 3-column template cards) */}
        <Reveal delayMs={90} className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Primary Featured Offer: Familles & Particuliers */}
          <article className="flex flex-col justify-between rounded-[var(--radius-frame)] border border-olive-deep bg-olive p-7 text-linen shadow-[var(--shadow-photo)] sm:p-9 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-linen/15 pb-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-gold-light">
                  {featuredOffer.badge}
                </span>
                <span className="rounded-full border border-linen/25 bg-olive-deep px-3 py-1 text-xs font-semibold text-linen">
                  {featuredOffer.volumeTag}
                </span>
              </div>

              <h3 className="mt-6 font-display text-h3 font-semibold text-linen">
                {featuredOffer.title}
              </h3>

              <p className="mt-3 text-body text-linen/85">
                {featuredOffer.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-linen/15 pt-6">
                {featuredOffer.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-sm text-linen/90">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-light"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <a
                href={buildWhatsAppUrl(featuredOffer.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-gold px-6 py-3 text-center text-sm font-semibold text-ink transition-colors duration-200 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{featuredOffer.ctaLabel}</span>
              </a>
            </div>
          </article>

          {/* Secondary Offers: Commerçants & Trituration à façon */}
          <div className="grid gap-6 lg:col-span-7">
            {secondaryOffers.map((offer) => (
              <article
                key={offer.id}
                className="flex flex-col justify-between rounded-[var(--radius-frame)] border border-hairline bg-parchment p-6 shadow-[var(--shadow-editorial)] sm:p-8"
              >
                <div className="grid gap-6 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wide text-gold-ink">
                        {offer.badge}
                      </span>
                      <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-olive">
                        {offer.volumeTag}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-h3 font-semibold text-ink">
                      {offer.title}
                    </h3>

                    <p className="mt-2.5 text-body text-ink-muted">
                      {offer.description}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between gap-5 border-t border-hairline pt-5 md:col-span-5 md:border-s md:border-t-0 md:ps-6 md:pt-0">
                    <ul className="space-y-2.5">
                      {offer.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5 text-sm text-ink">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-olive"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={buildWhatsAppUrl(offer.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-olive px-5 py-2.5 text-center text-sm font-semibold text-linen transition-colors duration-200 hover:bg-olive-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>{offer.ctaLabel}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
