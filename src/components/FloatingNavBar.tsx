import { lazy, type CSSProperties, useEffect, useState } from 'react';
import { BookOpen, Disc3, HelpCircle, MapPin, Package } from 'lucide-react';
import { GlassSafe } from '@/components/GlassErrorBoundary';
import type { SiteCopy } from '@/data/content';

const GlassTabBar = lazy(() =>
  import('@/components/liquid-glass/glass-tab-bar').then((m) => ({
    default: m.GlassTabBar,
  }))
);

type SectionId = 'procede' | 'offres' | 'histoire' | 'faq' | 'contact';

interface FloatingNavBarProps {
  copy: SiteCopy;
  canUseWebGLGlass: boolean;
}

const SECTION_IDS: readonly SectionId[] = ['procede', 'offres', 'histoire', 'faq', 'contact'];

/**
 * Mobile-only floating bottom GlassTabBar (`< 768px`).
 * Strictly hidden on Desktop (`md:hidden`) to prevent double navigation.
 */
export function FloatingNavBar({ copy, canUseWebGLGlass }: FloatingNavBarProps) {
  const [active, setActive] = useState<SectionId>('procede');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (intersecting[0]?.target.id) {
          setActive(intersecting[0].target.id as SectionId);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelect = (id: SectionId) => {
    setActive(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const items = [
    { value: 'procede' as const, label: copy.nav.process, icon: <Disc3 strokeWidth={1.6} /> },
    { value: 'offres' as const, label: copy.nav.offers, icon: <Package strokeWidth={1.6} /> },
    { value: 'histoire' as const, label: copy.nav.history, icon: <BookOpen strokeWidth={1.6} /> },
    { value: 'faq' as const, label: copy.nav.faq, icon: <HelpCircle strokeWidth={1.6} /> },
    { value: 'contact' as const, label: copy.nav.contact, icon: <MapPin strokeWidth={1.6} /> },
  ];

  return (
    <div className="dark pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 md:hidden">
      <div className="pointer-events-auto w-full max-w-[410px]">
        <GlassSafe
          enabled={canUseWebGLGlass}
          fallback={
            <nav
              aria-label={copy.nav.floatingLabel}
              className="grid grid-cols-5 items-center gap-0.5 rounded-full border border-linen/20 bg-olive-night/88 p-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            >
              {items.map((item) => {
                const isSelected = active === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => handleSelect(item.value)}
                    className={`flex min-h-12 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full px-1 text-[10px] font-semibold transition-colors duration-200 ${
                      isSelected
                        ? 'bg-gold/20 text-gold-light'
                        : 'text-linen/75 hover:text-linen'
                    }`}
                  >
                    <span className="[&_svg]:size-4" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span className="max-w-full truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          }
        >
          <GlassTabBar
            aria-label={copy.nav.floatingLabel}
            items={items}
            value={active}
            onValueChange={(v) => handleSelect(v as SectionId)}
            surface="hybrid"
            lens="frosted"
            className="w-full"
            style={{ '--tab-bar-accent': '#D8AC52', width: '100%' } as CSSProperties}
          />
        </GlassSafe>
      </div>
    </div>
  );
}
