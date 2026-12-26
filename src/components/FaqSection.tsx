import { lazy, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { GlassSafe } from '@/components/GlassErrorBoundary';
import { Reveal } from '@/components/Reveal';
import type { SiteCopy } from '@/data/content';

const GlassAccordion = lazy(() =>
  import('@/components/liquid-glass/glass-accordion').then((m) => ({
    default: m.GlassAccordion,
  }))
);
const GlassAccordionItem = lazy(() =>
  import('@/components/liquid-glass/glass-accordion').then((m) => ({
    default: m.GlassAccordionItem,
  }))
);
const GlassAccordionTrigger = lazy(() =>
  import('@/components/liquid-glass/glass-accordion').then((m) => ({
    default: m.GlassAccordionTrigger,
  }))
);
const GlassAccordionContent = lazy(() =>
  import('@/components/liquid-glass/glass-accordion').then((m) => ({
    default: m.GlassAccordionContent,
  }))
);

const asset = (relativePath: string) => `${import.meta.env.BASE_URL}${relativePath}`;

interface FaqSectionProps {
  copy: SiteCopy;
  canUseWebGLGlass: boolean;
}

export function FaqSection({ copy, canUseWebGLGlass }: FaqSectionProps) {
  const [openFallbackId, setOpenFallbackId] = useState<string | null>(
    copy.faq.items[0]?.id ?? null
  );

  return (
    <section
      id="faq"
      className="section-defer dark relative overflow-hidden border-t border-hairline-dark bg-olive py-[var(--spacing-section)] text-linen"
    >
      {/* Subtle photographic olive backdrop so frosted GlassAccordion has genuine organic depth to refract */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: `url('${asset('assets/images/product-detail.webp')}')` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-olive/90 via-olive/80 to-olive/95"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Editorial Intro */}
          <Reveal staggerIndex={0} className="lg:col-span-5">
            <p className="tracking-eyebrow text-eyebrow mb-3 font-sans font-semibold uppercase text-gold-light">
              {copy.faq.eyebrow}
            </p>
            <h2 className="font-display text-h2 font-semibold text-linen">
              {copy.faq.title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-lead text-linen/80">
              {copy.faq.subtitle}
            </p>
          </Reveal>

          {/* Right Mini-FAQ: Official GlassAccordion inside GlassErrorBoundary + lightweight CSS glass fallback */}
          <Reveal staggerIndex={1} className="lg:col-span-7">
            <GlassSafe
              enabled={canUseWebGLGlass}
              fallback={
                <div className="divide-y divide-linen/15 overflow-hidden rounded-[var(--radius-frame)] border border-linen/20 bg-olive-deep/70 backdrop-blur-md">
                  {copy.faq.items.map((item) => {
                    const isOpen = openFallbackId === item.id;
                    const panelId = `faq-panel-${item.id}`;
                    return (
                      <div key={item.id}>
                        <h3>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => setOpenFallbackId(isOpen ? null : item.id)}
                            className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start font-display text-base font-semibold text-linen transition-colors duration-200 hover:bg-linen/5 sm:px-6 sm:text-lg"
                          >
                            <span>{item.question}</span>
                            <ChevronDown
                              className="h-5 w-5 shrink-0 text-gold-light transition-transform duration-300"
                              style={{
                                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                              }}
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                          </button>
                        </h3>
                        <div
                          id={panelId}
                          role="region"
                          hidden={!isOpen}
                          className="px-5 pb-5 text-sm leading-relaxed text-linen/85 sm:px-6 sm:text-base"
                        >
                          {item.answer}
                        </div>
                      </div>
                    );
                  })}
                </div>
              }
            >
              <GlassAccordion
                variant="tiles"
                bounce={false}
                tempo="quick"
                defaultValue={[copy.faq.items[0]?.id ?? 'conservation']}
                className="w-full"
              >
                {copy.faq.items.map((item) => (
                  <GlassAccordionItem key={item.id} value={item.id}>
                    <GlassAccordionTrigger className="font-display text-base font-semibold sm:text-lg">
                      {item.question}
                    </GlassAccordionTrigger>
                    <GlassAccordionContent className="text-sm leading-relaxed sm:text-base">
                      {item.answer}
                    </GlassAccordionContent>
                  </GlassAccordionItem>
                ))}
              </GlassAccordion>
            </GlassSafe>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
