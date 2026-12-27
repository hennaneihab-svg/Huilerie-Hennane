import { lazy, type FormEvent, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { GlassSafe } from '@/components/GlassErrorBoundary';
import { Reveal } from '@/components/Reveal';
import { BUSINESS, buildMailtoUrl, type SiteCopy } from '@/data/content';
import { FacebookIcon, InstagramIcon } from '@/components/Icons';

const GlassButton = lazy(() =>
  import('@/components/liquid-glass/glass-button').then((m) => ({
    default: m.GlassButton,
  }))
);

const asset = (relativePath: string) => `${import.meta.env.BASE_URL}${relativePath}`;

interface ContactSectionProps {
  copy: SiteCopy;
  canUseWebGLGlass: boolean;
}

export function ContactSection({ copy, canUseWebGLGlass }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [loadMap, setLoadMap] = useState(false);

  // Only load Google Maps iframe (~500-700 KB) once user actually nears #contact
  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || loadMap || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px 200px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loadMap]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formatted = [
      `Nom : ${name.trim()}`,
      `Téléphone : ${phone.trim()}`,
      `Demande : ${message.trim()}`,
    ].join('\n');
    const url = buildMailtoUrl(`Demande ${copy.brandName} — ${name.trim()}`, formatted);
    setSubmitted(true);
    window.location.href = url;
  };

  return (
    <section
      id="contact"
      className="bg-olive-night pt-[var(--spacing-section)] pb-28 text-linen md:pb-14"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Conversion Header */}
        <Reveal staggerIndex={0} className="grid gap-6 border-b border-hairline-dark pb-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="tracking-eyebrow text-eyebrow mb-3 font-sans font-semibold uppercase text-gold-light">
              {copy.contact.eyebrow}
            </p>
            <h2 className="font-display text-h2 font-semibold text-linen">
              {copy.contact.title}
            </h2>
            <p className="mt-4 max-w-[58ch] text-lead text-linen/80">
              {copy.contact.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <Phone className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span>{copy.contact.callDirectCta}</span>
            </a>

            <GlassSafe
              className="w-full sm:w-auto"
              enabled={canUseWebGLGlass}
              fallback={
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-linen/30 bg-olive-deep/80 px-5 py-3 text-sm font-medium text-linen backdrop-blur-md transition-colors duration-200 hover:border-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.6} aria-hidden="true" />
                  <span>{copy.contact.mapsDirectCta}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" strokeWidth={1.6} aria-hidden="true" />
                </a>
              }
            >
              <GlassButton
                asChild
                material="tinted"
                size="lg"
                tempo="quick"
                icon={<MapPin className="h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.6} />}
                iconPosition="start"
                className="border border-linen/25 bg-olive-deep text-sm text-linen hover:border-gold-light"
              >
                <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {copy.contact.mapsDirectCta}
                </a>
              </GlassButton>
            </GlassSafe>
          </div>
        </Reveal>

        {/* Main Contact Grid: Direct Details + Dark Google Maps Embed (left) / Contact Form (right) */}
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Horizontal contact details + dark-styled Google Maps Embed */}
          <Reveal staggerIndex={1} className="space-y-8 lg:col-span-6">
            <ul className="space-y-6">
              {/* Horaires */}
              <li className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-linen/15 bg-olive-deep text-gold-light">
                  <Clock className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-linen/65">
                    {copy.contact.hoursLabel}
                  </p>
                  <p className="mt-0.5 text-base font-medium text-linen">
                    {copy.contact.hoursValue}
                  </p>
                  <p className="text-xs text-linen/70">{copy.contact.hoursSubtext}</p>
                </div>
              </li>

              {/* Téléphone cliquable */}
              <li className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-linen/15 bg-olive-deep text-gold-light">
                  <Phone className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-linen/65">
                    {copy.contact.phoneLabel}
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    dir="ltr"
                    className="mt-0.5 inline-block text-lg font-semibold text-linen transition-colors hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  <p className="text-xs text-linen/70">{copy.contact.phoneSubtext}</p>
                </div>
              </li>

              {/* Adresse exacte (lien Google Maps doré) */}
              <li className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-linen/15 bg-olive-deep text-gold-light">
                  <MapPin className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-linen/65">
                    {copy.contact.addressLabel}
                  </p>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-base font-medium text-gold-light underline decoration-gold-light/50 underline-offset-4 transition-colors hover:text-linen hover:decoration-linen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {copy.contact.addressValue}
                  </a>
                  <p className="mt-0.5 text-xs text-linen/70">{copy.contact.addressSubtext}</p>
                </div>
              </li>

              {/* Réseaux sociaux alignés sur une seule ligne */}
              <li className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-linen/15 bg-olive-deep text-gold-light">
                  <Share2 className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-linen/65">
                    {copy.contact.socialLabel}
                  </p>
                  <div className="mt-1.5 flex flex-nowrap items-center gap-2.5 sm:gap-3">
                    <a
                      href={BUSINESS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram Huilerie Hennane"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-linen/15 bg-olive-deep text-linen/90 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                    >
                      <InstagramIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={BUSINESS.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook Huilerie Hennane"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-linen/15 bg-olive-deep text-linen/90 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                    >
                      <FacebookIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={BUSINESS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="shrink-0 whitespace-nowrap text-sm font-medium text-linen transition-colors hover:text-gold-light hover:underline sm:text-base"
                    >
                      {BUSINESS.socialHandle}
                    </a>
                  </div>
                  <p className="mt-1 text-xs text-linen/70">{copy.contact.socialSubtext}</p>
                </div>
              </li>
            </ul>

            {/* Official Google Maps Embed pinned to exact Huilerie Hennane coordinates (34.82576, -1.5267117) — loaded strictly when nearing #contact */}
            <div
              ref={mapContainerRef}
              className="overflow-hidden rounded-[var(--radius-frame)] border border-hairline-dark bg-olive-deep shadow-[var(--shadow-photo)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#151d13]">
                {loadMap ? (
                  <iframe
                    title={copy.contact.addressValue}
                    src={BUSINESS.mapsEmbedUrl}
                    className="h-full w-full border-0 [filter:invert(90%)_hue-rotate(175deg)_saturate(0.55)_brightness(0.9)_contrast(0.95)]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-xs text-linen/70">
                    <MapPin className="h-6 w-6 text-gold-light" strokeWidth={1.5} aria-hidden="true" />
                    <span className="font-medium text-linen/85">{copy.contact.addressValue}</span>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline-dark px-4 py-3.5 text-xs">
                <span className="font-medium text-linen/85">{copy.contact.addressValue}</span>
                <GlassSafe
                  className="inline-flex"
                  enabled={canUseWebGLGlass}
                  fallback={
                    <a
                      href={BUSINESS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-4 text-xs font-semibold text-ink transition-colors hover:bg-gold-light"
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                      <span>{copy.contact.mapsDirectCta}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                    </a>
                  }
                >
                  <GlassButton
                    asChild
                    material="tinted"
                    size="md"
                    tempo="quick"
                    icon={<MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />}
                    iconPosition="start"
                    className="bg-gold px-4 text-xs text-ink hover:bg-gold-light"
                  >
                    <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">
                      {copy.contact.mapsDirectCta}
                    </a>
                  </GlassButton>
                </GlassSafe>
              </div>
            </div>
          </Reveal>

          {/* Right: Direct Email & Landline Contact Form (zero dead form) */}
          <Reveal staggerIndex={2} className="rounded-[var(--radius-frame)] border border-hairline-dark bg-olive-deep p-6 sm:p-8 lg:col-span-6">
            <h3 className="font-display text-h3 font-semibold text-linen">
              {copy.contact.formTitle}
            </h3>
            <p className="mt-2 text-sm text-linen/75">{copy.contact.formSubtitle}</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-linen/90">
                  {copy.contact.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.contact.namePlaceholder}
                  className="mt-2 block min-h-11 w-full rounded-[var(--radius-frame)] border border-hairline-dark bg-olive-night/80 px-4 py-2.5 text-sm text-linen placeholder:text-linen/45 focus:border-gold-light focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-sm font-medium text-linen/90">
                  {copy.contact.contactFieldLabel}
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={copy.contact.contactFieldPlaceholder}
                  className="mt-2 block min-h-11 w-full rounded-[var(--radius-frame)] border border-hairline-dark bg-olive-night/80 px-4 py-2.5 text-sm text-linen placeholder:text-linen/45 focus:border-gold-light focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-linen/90">
                  {copy.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.contact.messagePlaceholder}
                  className="mt-2 block w-full rounded-[var(--radius-frame)] border border-hairline-dark bg-olive-night/80 px-4 py-3 text-sm text-linen placeholder:text-linen/45 focus:border-gold-light focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <Mail className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <span>{copy.contact.submitLabel}</span>
              </button>
            </form>

            {submitted && (
              <div className="mt-5 rounded-[var(--radius-frame)] border border-gold/40 bg-olive-night/80 p-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                  <div className="text-xs leading-relaxed text-linen/85">
                    <p className="font-semibold text-linen">{copy.contact.successTitle}</p>
                    <p className="mt-1">{copy.contact.successBody}</p>
                    <div className="mt-2.5 flex flex-wrap gap-4">
                      <a
                        href={BUSINESS.phoneHref}
                        className="inline-flex items-center gap-1.5 font-semibold text-gold-light underline underline-offset-4 hover:text-linen"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.contact.successCallCta}</span>
                      </a>
                      <a
                        href={BUSINESS.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-gold-light underline underline-offset-4 hover:text-linen"
                      >
                        <InstagramIcon className="h-3.5 w-3.5" />
                        <span>{copy.contact.successSocialCta}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Reveal>
        </div>

        {/* Clean Editorial Footer */}
        <footer className="mt-16 border-t border-hairline-dark pt-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <img
                src={asset('assets/images/logo-clair.webp')}
                alt={copy.brandName}
                width={180}
                height={99}
                loading="lazy"
                decoding="async"
                className="h-11 w-auto shrink-0 object-contain"
              />
              <div>
                <p className="font-display text-lg font-semibold text-linen">
                  {copy.brandName}
                </p>
                <p className="text-xs text-linen/70">{copy.footer.slogan}</p>
              </div>
            </div>

            <div className="text-xs text-linen/65 sm:text-end">
              <p>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-light/90 underline decoration-gold-light/40 underline-offset-4 transition-colors hover:text-linen"
                >
                  {copy.footer.location}
                </a>
              </p>
              <p className="mt-1.5">{copy.footer.copyright}</p>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
