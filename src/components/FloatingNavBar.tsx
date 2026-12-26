import { useEffect, useState } from 'react';
import { BookOpen, Disc3, HelpCircle, MapPin, Package } from 'lucide-react';
import type { SiteCopy } from '@/data/content';

type SectionId = 'procede' | 'offres' | 'histoire' | 'faq' | 'contact';

interface FloatingNavBarProps {
  copy: SiteCopy;
}

const SECTION_IDS: readonly SectionId[] = ['procede', 'offres', 'histoire', 'faq', 'contact'];

/**
 * Mobile-only floating bottom pill bar (`< 768px`, strictly hidden on desktop via `md:hidden`).
 * Pure GPU CSS frosted glass — eliminates WebGL `drawDom()` + CPU `blurBackdrop` on mobile touch scroll.
 * Uses `threshold: 0` band detection so tall mobile sections (`#offres` ~1900px) always activate cleanly.
 */
export function FloatingNavBar({ copy }: FloatingNavBarProps) {
  const [active, setActive] = useState<SectionId>('procede');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!elements.length) return;

    const visibleSet = new Set<SectionId>();

    const pickActive = () => {
      if (visibleSet.size === 0) return;
      const targetLine = window.innerHeight * 0.35;
      let bestId: SectionId | null = null;
      let bestDist = Infinity;
      for (const id of visibleSet) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const dist =
          rect.top <= targetLine && rect.bottom >= targetLine
            ? 0
            : Math.min(Math.abs(rect.top - targetLine), Math.abs(rect.bottom - targetLine));
        if (dist < bestDist) {
          bestDist = dist;
          bestId = id;
        }
      }
      if (bestId) setActive(bestId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) visibleSet.add(id);
          else visibleSet.delete(id);
        }
        pickActive();
      },
      { rootMargin: '-15% 0px -35% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const items = [
    { value: 'procede' as const, label: copy.nav.process, icon: <Disc3 strokeWidth={1.6} /> },
    { value: 'offres' as const, label: copy.nav.offers, icon: <Package strokeWidth={1.6} /> },
    { value: 'histoire' as const, label: copy.nav.history, icon: <BookOpen strokeWidth={1.6} /> },
    { value: 'faq' as const, label: copy.nav.faq, icon: <HelpCircle strokeWidth={1.6} /> },
    { value: 'contact' as const, label: copy.nav.contact, icon: <MapPin strokeWidth={1.6} /> },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 md:hidden">
      <nav
        aria-label={copy.nav.floatingLabel}
        className="pointer-events-auto grid w-full max-w-[410px] grid-cols-5 items-center gap-0.5 rounded-full border border-linen/20 bg-olive-night/88 p-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md"
      >
        {items.map((item) => {
          const isSelected = active === item.value;
          return (
            <a
              key={item.value}
              href={`#${item.value}`}
              onClick={() => setActive(item.value)}
              aria-current={isSelected ? 'location' : undefined}
              className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full px-1 text-[10px] font-semibold transition-colors duration-200 ${
                isSelected
                  ? 'bg-gold/25 text-gold-light'
                  : 'text-linen/75 hover:text-linen'
              }`}
            >
              <span className="[&_svg]:size-4" aria-hidden="true">
                {item.icon}
              </span>
              <span className="max-w-full truncate">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
