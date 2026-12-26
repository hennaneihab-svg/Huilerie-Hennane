import { useEffect, useState } from 'react';
import { CONTENT_FR, type Lang, type SiteCopy } from '@/data/content';
import { useGlassCapability } from '@/hooks/useGlassCapability';
import { Header } from '@/components/Header';
import { FloatingNavBar } from '@/components/FloatingNavBar';
import { HeroSection } from '@/components/HeroSection';
import { ProcessSection } from '@/components/ProcessSection';
import { OffersSection } from '@/components/OffersSection';
import { HistorySection } from '@/components/HistorySection';
import { FaqSection } from '@/components/FaqSection';
import { ContactSection } from '@/components/ContactSection';

const AR_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap';

export default function App() {
  const [lang, setLang] = useState<Lang>('fr');
  const [arCopy, setArCopy] = useState<SiteCopy | null>(null);
  const { canUseWebGLGlass, prefersReducedMotion, isDesktop } =
    useGlassCapability();

  useEffect(() => {
    if (lang !== 'ar') return;

    // Load Arabic Google Fonts lazily only when user switches to Arabic
    if (!document.getElementById('fonts-ar')) {
      const link = document.createElement('link');
      link.id = 'fonts-ar';
      link.rel = 'stylesheet';
      link.href = AR_FONTS_HREF;
      document.head.appendChild(link);
    }

    if (!arCopy) {
      import('@/data/content-ar').then((mod) => {
        setArCopy(mod.CONTENT_AR);
      });
    }
  }, [lang, arCopy]);

  const copy = lang === 'ar' && arCopy ? arCopy : CONTENT_FR;

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title = copy.metaTitle;
  }, [lang, copy.metaTitle]);

  return (
    <div className="min-h-screen bg-linen font-sans text-ink antialiased selection:bg-olive selection:text-linen">
      <Header
        lang={lang}
        copy={copy}
        onChangeLang={setLang}
        canUseWebGLGlass={canUseWebGLGlass}
      />
      <main>
        <HeroSection
          copy={copy}
          canUseWebGLGlass={canUseWebGLGlass}
          enableParallax={isDesktop && !prefersReducedMotion}
        />
        <ProcessSection copy={copy} />
        <OffersSection copy={copy} canUseWebGLGlass={canUseWebGLGlass} />
        <HistorySection copy={copy} />
        <FaqSection copy={copy} />
        <ContactSection copy={copy} canUseWebGLGlass={canUseWebGLGlass} />
      </main>
      <FloatingNavBar copy={copy} />
    </div>
  );
}
