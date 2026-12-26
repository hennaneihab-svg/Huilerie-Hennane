import { type FormEvent, useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, MapPin, Phone, Send, Share2 } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { BUSINESS, buildWhatsAppUrl, type SiteCopy } from '@/data/content';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '@/components/Icons';

const asset = (relativePath: string) => `${import.meta.env.BASE_URL}${relativePath}`;

interface ContactSectionProps {
  copy: SiteCopy;
}

export function ContactSection({ copy }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contactValue, setContactValue] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const composedWhatsappMessage = `${copy.contact.whatsappDirectMsg}\n\n${name ? `${name} (${contactValue}): ` : ''}${message}`;

  return (
    <section
      id="contact"
      className="bg-olive-night pt-[var(--spacing-section)] pb-14 text-linen md:pb-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Conversion Header */}
        <Reveal className="grid gap-6 border-b border-hairline-dark pb-10 lg:grid-cols-12 lg:items-end lg:gap-12">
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
              href={buildWhatsAppUrl(copy.contact.whatsappDirectMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{copy.contact.whatsappDirectCta}</span>
            </a>

            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-linen/30 bg-olive-deep px-5 py-3 text-sm font-medium text-linen transition-colors duration-200 hover:border-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <MapPin className="h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.6} aria-hidden="true" />
              <span>{copy.contact.mapsDirectCta}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Main Contact Grid: Direct Info + Map (left) / Secondary Short Form (right) */}
        <Reveal delayMs={90} className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Direct Details (always horizontal flexbox, 16px icon gap, 24px item spacing) + Map */}
          <div className="space-y-8 lg:col-span-6">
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

              {/* Téléphone */}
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

              {/* Adresse (clickable Google Maps in gold accent) */}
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

              {/* Réseaux sociaux (generic Share2 icon on left; IG + FB + @huilerie_hennane on one horizontal line) */}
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

            {/* Interactive Map (Sabra, Tlemcen) + direct Google Maps pin bar */}
            <div className="overflow-hidden rounded-[var(--radius-frame)] border border-hairline-dark bg-olive-deep">
              <iframe
                title={copy.contact.addressValue}
                src={BUSINESS.mapsEmbedUrl}
                className="aspect-[16/10] w-full border-0"
                loading="lazy"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline-dark px-4 py-3 text-xs">
                <span className="text-linen/75">{copy.contact.addressValue}</span>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-gold-light transition-colors hover:text-linen"
                >
                  <span>{copy.contact.mapsDirectCta}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Short Secondary Contact Form */}
          <div className="rounded-[var(--radius-frame)] border border-hairline-dark bg-olive-deep p-6 sm:p-8 lg:col-span-6">
            <h3 className="font-display text-h3 font-semibold text-linen">
              {copy.contact.formTitle}
            </h3>
            <p className="mt-2 text-sm text-linen/75">{copy.contact.formSubtitle}</p>

            {submitted ? (
              <div className="mt-6 rounded-[var(--radius-frame)] border border-gold/40 bg-olive-night/70 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-light"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-lg font-semibold text-linen">
                      {copy.contact.successTitle}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-linen/80">
                      {copy.contact.successBody}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(composedWhatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-ink transition-colors hover:bg-gold-light"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{copy.contact.successWhatsappCta}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setContactValue('');
                      setMessage('');
                    }}
                    className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-linen/25 px-4 text-sm font-medium text-linen/85 transition-colors hover:bg-linen/10"
                  >
                    OK
                  </button>
                </div>
              </div>
            ) : (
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
                  <label htmlFor="contact-coord" className="block text-sm font-medium text-linen/90">
                    {copy.contact.contactFieldLabel}
                  </label>
                  <input
                    id="contact-coord"
                    type="text"
                    required
                    value={contactValue}
                    onChange={(e) => setContactValue(e.target.value)}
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
                  className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-gold bg-transparent px-6 py-3 text-sm font-semibold text-gold-light transition-colors duration-200 hover:bg-gold hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span>{copy.contact.submitLabel}</span>
                  <Send className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </Reveal>

        {/* Clean Editorial Footer */}
        <footer className="mt-16 border-t border-hairline-dark pt-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <img
                src={asset('assets/images/logo_transparent_crop.png')}
                alt={copy.brandName}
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
              <p>{copy.footer.location}</p>
              <p className="mt-1">{copy.footer.copyright}</p>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
