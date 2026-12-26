import { ThermometerSnowflake } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import type { SiteCopy } from '@/data/content';

const asset = (relativePath: string) => `${import.meta.env.BASE_URL}${relativePath}`;

interface ProcessSectionProps {
  copy: SiteCopy;
}

export function ProcessSection({ copy }: ProcessSectionProps) {
  return (
    <section
      id="procede"
      className="section-defer bg-linen py-[var(--spacing-section)] text-ink"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Asymmetric editorial intro */}
        <Reveal staggerIndex={0} className="grid gap-6 border-b border-hairline pb-10 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-12">
          <div className="lg:col-span-5">
            <p className="tracking-eyebrow text-eyebrow mb-3 font-sans font-semibold uppercase text-gold-ink">
              {copy.process.eyebrow}
            </p>
            <h2 className="font-display text-h2 font-semibold text-ink">
              {copy.process.title}
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-[62ch] text-lead text-ink-muted">
              {copy.process.explanation}
            </p>
          </div>
        </Reveal>

        {/* Sticky photograph + numbered editorial ledger */}
        <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual */}
          <Reveal staggerIndex={1} className="lg:sticky lg:top-28 lg:col-span-5">
            <figure>
              <div className="overflow-hidden rounded-[var(--radius-frame)] border border-hairline bg-sand shadow-[var(--shadow-editorial)]">
                <img
                  src={asset('assets/images/product-detail.webp')}
                  alt={copy.process.visualCaption}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/4] w-full object-cover sm:aspect-[4/5]"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between gap-4 border-t border-hairline pt-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-sand text-olive">
                    <ThermometerSnowflake className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gold-ink">
                      {copy.process.tempLabel}
                    </p>
                    <p className="text-sm font-medium text-ink">
                      {copy.process.tempValue}
                    </p>
                  </div>
                </div>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right 4 Real Steps with unified 80ms stagger */}
          <ol className="divide-y divide-hairline border-b border-hairline lg:col-span-7">
            {copy.process.steps.map((step, idx) => (
              <li key={step.number} className="py-7 first:pt-0 sm:py-8">
                <Reveal staggerIndex={idx + 1} className="grid gap-3 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                  <div className="sm:col-span-2">
                    <span className="font-display text-stat font-normal text-gold-ink tabular-nums">
                      {step.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-h3 font-semibold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 max-w-[58ch] text-body text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
