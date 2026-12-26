import { useEffect, useState } from 'react';
import { CONTENT, type Lang } from '@/data/content';
import { useGlassCapability } from '@/hooks/useGlassCapability';
import { Header } from '@/components/Header';
import { FloatingNavBar } from '@/components/FloatingNavBar';
import { HeroSection } from '@/components/HeroSection';
import { ProcessSection } from '@/components/ProcessSection';
import { OffersSection } from '@/components/OffersSection';
import { HistorySection } from '@/components/HistorySection';
import { FaqSection } from '@/components/FaqSection';
import { ContactSection } from '@/components/ContactSection';

export default function App() {
  const [lang, setLang] = useState<Lang>('fr');
  const { canUseWebGLGlass, prefersReducedMotion, isDesktop } =
    useGlassCapability();
  const copy = CONTENT[lang];

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title = copy.metaTitle;
  }, [lang, copy.metaTitle]);

  return (
    <div className="min-h-screen overflow-x-clip bg-linen font-sans text-ink antialiased selection:bg-olive selection:text-linen">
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
        <OffersSection
          copy={copy}
          canUseWebGLGlass={canUseWebGLGlass}
          prefersReducedMotion={prefersReducedMotion}
        />
        <HistorySection copy={copy} />
        <FaqSection copy={copy} canUseWebGLGlass={canUseWebGLGlass} />
        <ContactSection copy={copy} canUseWebGLGlass={canUseWebGLGlass} />
      </main>
      <FloatingNavBar copy={copy} canUseWebGLGlass={canUseWebGLGlass} />
    </div>
  );
}
