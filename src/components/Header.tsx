import { lazy, useEffect, useRef } from 'react';
import { GlassSafe } from '@/components/GlassErrorBoundary';
import { buildWhatsAppUrl, type Lang, type SiteCopy } from '@/data/content';
import { WhatsAppIcon } from '@/components/Icons';

const GlassTabs = lazy(() =>
  import('@/components/liquid-glass/glass-tabs').then((m) => ({
    default: m.GlassTabs,
  }))
);

const asset = (relativePath: string) => `${import.meta.env.BASE_URL}${relativePath}`;

interface HeaderProps {
  lang: Lang;
  copy: SiteCopy;
  onChangeLang: (next: Lang) => void;
  canUseWebGLGlass: boolean;
}

/**
 * Fixed header with ZERO React `useState` during scroll:
 * toggles `data-scrolled` directly on the DOM inside a single passive `requestAnimationFrame`
 * so `GlassTabs` never unmounts/remounts mid-scroll and zero React re-renders occur.
 */
export function Header({ lang, copy, onChangeLang, canUseWebGLGlass }: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    let rafId = 0;
    let lastScrolled = false;

    const update = () => {
      rafId = 0;
      const next = window.scrollY > 36;
      if (next !== lastScrolled) {
        lastScrolled = next;
        el.dataset.scrolled = next ? 'true' : 'false';
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    const initial = window.scrollY > 36;
    lastScrolled = initial;
    el.dataset.scrolled = initial ? 'true' : 'false';

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const langOptions = [
    {
      value: 'fr' as const,
      label: (
        <span
          className={
            lang === 'fr'
              ? 'text-ink'
              : 'text-linen group-data-[scrolled=true]:text-ink'
          }
        >
          FR
        </span>
      ),
    },
    {
      value: 'ar' as const,
      label: (
        <span
          className={
            lang === 'ar'
              ? 'text-ink'
              : 'text-linen group-data-[scrolled=true]:text-ink'
          }
        >
          عربي
        </span>
      ),
    },
  ];

  const navItems = [
    { href: '#procede', label: copy.nav.process },
    { href: '#offres', label: copy.nav.offers },
    { href: '#histoire', label: copy.nav.history },
    { href: '#faq', label: copy.nav.faq },
    { href: '#contact', label: copy.nav.contact },
  ];

  const whatsappUrl = buildWhatsAppUrl(copy.hero.primaryWhatsappMsg);

  return (
    <header
      ref={headerRef}
      data-scrolled="false"
      className="group fixed inset-x-0 top-0 z-50 border-b border-linen/10 bg-olive-night/55 text-linen backdrop-blur-md transition-colors duration-300 data-[scrolled=true]:border-hairline/80 data-[scrolled=true]:bg-linen/85 data-[scrolled=true]:text-ink data-[scrolled=true]:shadow-[0_8px_32px_rgba(28,30,25,0.06)] data-[scrolled=true]:backdrop-blur-xl data-[scrolled=true]:backdrop-saturate-150"
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-3 sm:h-20 sm:gap-3 sm:px-6 lg:px-10">
        {/* Brand (light/dark WebP logos toggled in pure CSS — zero React re-render) */}
        <a
          href="#accueil"
          className="flex min-h-11 min-w-0 items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:gap-3"
          aria-label={copy.brandName}
        >
          <img
            src={asset('assets/images/logo-clair.webp')}
            alt={copy.brandName}
            width={180}
            height={99}
            decoding="async"
            className="block h-7 w-auto shrink-0 object-contain group-data-[scrolled=true]:hidden sm:h-11"
          />
          <img
            src={asset('assets/images/logo-fonce.webp')}
            alt=""
            aria-hidden="true"
            width={180}
            height={99}
            loading="lazy"
            decoding="async"
            className="hidden h-7 w-auto shrink-0 object-contain group-data-[scrolled=true]:block sm:h-11"
          />
          <div className="flex min-w-0 flex-col">
            <span className="whitespace-nowrap font-display text-[14px] font-semibold leading-tight tracking-tight sm:text-lg">
              {copy.brandName}
            </span>
            <span className="hidden whitespace-nowrap text-[11px] font-medium text-linen/75 group-data-[scrolled=true]:text-ink-subtle sm:block">
              {copy.brandTagline}
            </span>
          </div>
        </a>

        {/* Desktop Nav (>= 768px ONLY — no bottom bar on desktop) */}
        <nav className="hidden items-center gap-5 md:flex lg:gap-7" aria-label="Navigation principale">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-linen/85 transition-colors duration-200 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold group-data-[scrolled=true]:text-ink-muted group-data-[scrolled=true]:hover:text-olive"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: Always-mounted liquid-glass FR | عربي selector (crisp contrast on both dark & light header) + WhatsApp */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div dir="ltr" className="dark shrink-0">
            <GlassSafe
              className="inline-flex"
              enabled={canUseWebGLGlass}
              fallback={
                <div
                  role="radiogroup"
                  aria-label={copy.nav.langGroupLabel}
                  className="inline-flex items-center rounded-full border border-linen/25 bg-olive-deep/90 p-0.5 backdrop-blur-md transition-colors duration-300 group-data-[scrolled=true]:border-hairline group-data-[scrolled=true]:bg-sand/95"
                >
                  {langOptions.map((opt) => {
                    const selected = lang === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => onChangeLang(opt.value)}
                        className={`h-8 cursor-pointer rounded-full px-2.5 text-xs font-semibold transition-colors duration-200 sm:px-3 ${
                          selected
                            ? 'bg-gold text-ink'
                            : 'text-linen hover:text-gold-light'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              }
            >
              <GlassTabs
                aria-label={copy.nav.langGroupLabel}
                size="sm"
                surface="liquid"
                value={lang}
                onValueChange={(v) => onChangeLang(v as Lang)}
                options={langOptions}
                highlightClassName="bg-gold"
                className="border border-linen/25 bg-olive-deep [&_[role=radio]]:px-2.5 sm:[&_[role=radio]]:px-3"
              />
            </GlassSafe>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.nav.whatsappCta}
            className="inline-flex h-10 min-w-10 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gold px-3 text-xs font-semibold text-ink transition-colors duration-200 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:px-4"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">{copy.nav.whatsappCta}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
