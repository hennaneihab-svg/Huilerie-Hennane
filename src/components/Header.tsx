import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GlassTabs } from '@/components/liquid-glass/glass-tabs';
import { BUSINESS, buildWhatsAppUrl, type Lang, type SiteCopy } from '@/data/content';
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
  const [menuOpen, setMenuOpen] = useState(false);

  const langOptions = [
    {
      value: 'fr' as const,
      label: (
        <span
          className={
            lang === 'fr'
              ? 'text-ink'
              : scrolled
                ? 'text-ink-muted'
                : 'text-linen/90'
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
                ? 'text-ink-muted'
                : 'text-linen/90'
          }
        >
          عربي
        </span>
      ),
    },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-hairline bg-linen/95 text-ink backdrop-blur-md'
          : 'border-b border-linen/10 bg-olive-night/70 text-linen backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-1.5 px-3 sm:h-20 sm:gap-3 sm:px-6 lg:px-10">
        {/* Brand */}
        <a
          href="#accueil"
          className="flex min-h-11 min-w-0 items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:gap-3"
          aria-label={copy.brandName}
        >
          <img
            src={asset(
              scrolled
                ? 'assets/images/logo_transparent_fonce.png'
                : 'assets/images/logo_transparent_crop.png'
            )}
            alt={copy.brandName}
            className="h-6 w-auto shrink-0 object-contain sm:h-11"
          />
          <div className="flex min-w-0 flex-col">
            <span className="whitespace-nowrap font-display text-[13px] font-semibold leading-tight tracking-tight sm:text-lg">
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

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigation principale">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                scrolled
                  ? 'text-ink-muted hover:text-olive'
                  : 'text-linen/85 hover:text-gold-light'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: Official GlassTabs FR | عربي + WhatsApp + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <div dir="ltr" className="shrink-0">
            {canUseWebGLGlass ? (
              <GlassTabs
                key={scrolled ? 'light' : 'dark'}
                aria-label={copy.nav.langGroupLabel}
                size="sm"
                surface="hybrid"
                value={lang}
                onValueChange={onChangeLang}
                options={langOptions}
                highlightClassName="bg-gold"
                className={
                  scrolled
                    ? 'border border-hairline bg-sand [&_[role=radio]]:px-2 sm:[&_[role=radio]]:px-3'
                    : 'border border-linen/20 bg-olive-deep [&_[role=radio]]:px-2 sm:[&_[role=radio]]:px-3'
                }
              />
            ) : (
              <div
                role="radiogroup"
                aria-label={copy.nav.langGroupLabel}
                className={`inline-flex items-center rounded-full border p-0.5 backdrop-blur-md ${
                  scrolled
                    ? 'border-hairline bg-sand/85'
                    : 'border-linen/20 bg-olive-deep/80'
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
                            ? 'text-ink-muted hover:text-ink'
                            : 'text-linen/85 hover:text-linen'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-10 items-center gap-2 rounded-full bg-gold px-4 text-xs font-semibold text-ink transition-colors duration-200 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{copy.nav.whatsappCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? copy.nav.closeMenuLabel : copy.nav.openMenuLabel}
            className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 lg:hidden ${
              scrolled
                ? 'border-hairline text-ink hover:bg-sand'
                : 'border-linen/25 text-linen hover:bg-linen/10'
            }`}
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="flex min-h-[calc(100dvh-4.5rem)] flex-col justify-between border-t border-hairline-dark bg-olive-night px-4 pt-6 pb-8 text-linen lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center border-b border-hairline-dark/70 text-base font-medium text-linen/90 transition-colors hover:text-gold-light"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-ink transition-colors hover:bg-gold-light"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{copy.hero.primaryCtaShort}</span>
            </a>
            <a
              href={BUSINESS.phoneHref}
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-linen/25 px-5 text-sm font-medium text-linen transition-colors hover:bg-linen/10"
            >
              <span dir="ltr">{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
