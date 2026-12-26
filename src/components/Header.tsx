import { useEffect, useState } from 'react';
import { GlassTabs } from '@/components/liquid-glass/glass-tabs';
import { GlassSafe } from '@/components/GlassErrorBoundary';
import { buildWhatsAppUrl, type Lang, type SiteCopy } from '@/data/content';
import { WhatsAppIcon } from '@/components/Icons';

const asset = (relativePath: string) => `${import.meta.env.BASE_URL}${relativePath}`;

interface HeaderProps {
  lang: Lang;
  copy: SiteCopy;
  onChangeLang: (next: Lang) => void;
  canUseWebGLGlass: boolean;
}

export function Header({ lang, copy, onChangeLang, canUseWebGLGlass }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const langOptions = [
    {
      value: 'fr' as const,
      label: (
        <span
          className={
            lang === 'fr'
              ? 'text-ink'
              : scrolled
                ? 'text-ink'
                : 'text-linen'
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
              : scrolled
                ? 'text-ink'
                : 'text-linen'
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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-hairline/80 bg-linen/82 text-ink shadow-[0_8px_32px_rgba(28,30,25,0.06)] backdrop-blur-xl backdrop-saturate-150'
          : 'border-b border-linen/10 bg-olive-night/55 text-linen backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-3 sm:h-20 sm:gap-3 sm:px-6 lg:px-10">
        {/* Brand */}
        <a
          href="#accueil"
          className="flex min-h-11 min-w-0 items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:gap-3"
          aria-label={copy.brandName}
        >
          <img
            src={asset(
              scrolled
                ? 'assets/images/logo_transparent_fonce.png'
                : 'assets/images/logo_transparent_crop.png'
            )}
            alt={copy.brandName}
            className="h-7 w-auto shrink-0 object-contain sm:h-11"
          />
          <div className="flex min-w-0 flex-col">
            <span className="whitespace-nowrap font-display text-[14px] font-semibold leading-tight tracking-tight sm:text-lg">
              {copy.brandName}
            </span>
            <span
              className={`hidden whitespace-nowrap text-[11px] font-medium sm:block ${
                scrolled ? 'text-ink-subtle' : 'text-linen/75'
              }`}
            >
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
              className={`whitespace-nowrap text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                scrolled
                  ? 'text-ink-muted hover:text-olive'
                  : 'text-linen/85 hover:text-gold-light'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: Language selector FR | عربي (dark-mode synced for crisp contrast in BOTH states) + WhatsApp */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div dir="ltr" className={!scrolled ? 'dark shrink-0' : 'shrink-0'}>
            <GlassSafe
              enabled={canUseWebGLGlass}
              fallback={
                <div
                  role="radiogroup"
                  aria-label={copy.nav.langGroupLabel}
                  className={`inline-flex items-center rounded-full border p-0.5 backdrop-blur-md ${
                    scrolled
                      ? 'border-hairline bg-sand/90'
                      : 'border-linen/25 bg-olive-deep/90'
                  }`}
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
                            : scrolled
                              ? 'text-ink hover:text-olive'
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
                key={scrolled ? 'light' : 'dark'}
                aria-label={copy.nav.langGroupLabel}
                size="sm"
                surface="liquid"
                value={lang}
                onValueChange={onChangeLang}
                options={langOptions}
                highlightClassName="bg-gold"
                className={
                  scrolled
                    ? 'border border-hairline bg-sand [&_[role=radio]]:px-2.5 sm:[&_[role=radio]]:px-3'
                    : 'border border-linen/25 bg-olive-deep [&_[role=radio]]:px-2.5 sm:[&_[role=radio]]:px-3'
                }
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
