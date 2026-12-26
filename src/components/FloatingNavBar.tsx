import { type CSSProperties, useEffect, useState } from 'react';
import { BookOpen, Disc3, HelpCircle, MapPin, Package } from 'lucide-react';
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar';
import type { SiteCopy } from '@/data/content';

type SectionId = 'procede' | 'offres' | 'histoire' | 'faq' | 'contact';

interface FloatingNavBarProps {
  copy: SiteCopy;
  canUseWebGLGlass: boolean;
}

const SECTION_IDS: readonly SectionId[] = ['procede', 'offres', 'histoire', 'faq', 'contact'];

export function FloatingNavBar({ copy, canUseWebGLGlass }: FloatingNavBarProps) {
  const [active, setActive] = useState<SectionId>('procede');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 240);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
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

  // Hidden on small phones (< md) where the compact top header + drawer handles navigation without masking content
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-5 z-40 hidden justify-center px-4 md:flex"
      style={{
        transitionProperty: 'transform, opacity',
        transitionDuration: '450ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 24px, 0)',
        opacity: visible ? 1 : 0,
      }}
      aria-hidden={!visible}
    >
      <div className={visible ? 'pointer-events-auto' : 'pointer-events-none'}>
        {canUseWebGLGlass ? (
          <GlassTabBar
            aria-label={copy.nav.floatingLabel}
            items={items}
            value={active}
            onValueChange={handleSelect}
            surface="hybrid"
            lens="frosted"
            style={{ '--tab-bar-accent': '#2D3E29' } as CSSProperties}
          />
        ) : (
          <nav
            aria-label={copy.nav.floatingLabel}
            className="flex items-center gap-1 rounded-full border border-hairline bg-linen/88 p-1.5 shadow-[var(--shadow-photo)] backdrop-blur-md"
          >
            {items.map((item) => {
              const isSelected = active === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => handleSelect(item.value)}
                  className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors duration-200 ${
                    isSelected
                      ? 'bg-olive text-linen'
                      : 'text-ink-muted hover:bg-sand hover:text-ink'
                  }`}
                >
                  <span className="[&_svg]:size-4" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}
