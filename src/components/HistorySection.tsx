import { Reveal } from '@/components/Reveal';
import type { SiteCopy } from '@/data/content';

const asset = (relativePath: string) => `${import.meta.env.BASE_URL}${relativePath}`;

interface HistorySectionProps {
  copy: SiteCopy;
}

export function HistorySection({ copy }: HistorySectionProps) {
  return (
    <section
      id="histoire"
      className="section-defer bg-linen py-[var(--spacing-section)] text-ink"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative & 3 Honest Milestones with unified 80ms stagger */}
          <div className="lg:col-span-7">
            <Reveal staggerIndex={0}>
              <p className="tracking-eyebrow text-eyebrow mb-3 font-sans font-semibold uppercase text-gold-ink">
                {copy.history.eyebrow}
              </p>
              <h2 className="font-display text-h2 font-semibold text-ink">
                {copy.history.title}
              </h2>
              <p className="mt-5 max-w-[60ch] text-lead text-ink-muted">
                {copy.history.intro}
              </p>
            </Reveal>

            {/* Timeline with logical border-start for native LTR/RTL mirroring */}
            <ol className="mt-10 space-y-8 border-s border-hairline ps-6 sm:ps-8">
              {copy.history.milestones.map((milestone, idx) => (
                <li key={milestone.period} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -start-[calc(1.5rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-gold ring-4 ring-linen sm:-start-[calc(2rem+5px)]"
                  />
                  <Reveal staggerIndex={idx + 1}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gold-ink">
                      {milestone.period}
                    </p>
                    <h3 className="mt-1 font-display text-h3 font-semibold text-ink">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 max-w-[56ch] text-body text-ink-muted">
                      {milestone.description}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* Archival Photograph + Monumental Stat Strip */}
          <Reveal staggerIndex={2} className="lg:col-span-5">
            <figure className="mx-auto max-w-md lg:ms-auto lg:me-0">
              <div className="overflow-hidden rounded-[var(--radius-frame)] border border-hairline bg-sand shadow-[var(--shadow-editorial)]">
                <img
                  src={asset('assets/images/history-ancestors.webp')}
                  alt={copy.history.imageAlt}
                  width={328}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-5 flex items-baseline justify-between gap-4 border-t border-hairline pt-5">
                <div>
                  <p className="font-display text-stat font-semibold text-olive tabular-nums">
                    {copy.history.statNumber}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {copy.history.statLabel}
                  </p>
                </div>
                <p className="max-w-[24ch] text-end text-xs leading-relaxed text-ink-subtle">
                  {copy.history.imageCaption}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
