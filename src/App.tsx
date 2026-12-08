import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { Check } from 'lucide-react';
import { Language } from './data/translations';
import { GalleryItem } from './config/businessConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CategoryMarquee } from './components/CategoryMarquee';
import { AboutSection } from './components/AboutSection';
import { ServicesBento } from './components/ServicesBento';
import { SignatureStyles } from './components/SignatureStyles';
import { EventPlanner } from './components/EventPlanner';
import { GalleryFilter, PortfolioGallery } from './components/PortfolioGallery';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { TrustAndPackages } from './components/TrustAndPackages';
import { ProcessTestimonialsFaq } from './components/ProcessTestimonialsFaq';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const LANG_STORAGE_KEY = 'naqsh_events_lang';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'ur' ? 'ur' : 'en';
    } catch {
      return 'en';
    }
  });

  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures
    }
    const html = document.documentElement;
    html.lang = lang === 'ur' ? 'ur' : 'en';
    html.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  }, []);

  const handleExploreService = useCallback((category: GalleryItem['category']) => {
    setGalleryFilter(category);
    const el = document.getElementById('gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F1E5] text-[#30251C]">
        {/* Subtle Scroll Progress Indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#A77B36] via-[#C9A45C] to-[#D9BD83] origin-left z-50 pointer-events-none"
        />

        {/* 01 — Premium Navigation */}
        <Navbar lang={lang} onToggleLang={handleToggleLang} />

        <main className="flex-1">
          {/* 02 — Cinematic Hero */}
          <HeroSection lang={lang} />

          {/* 03 — Event Categories Marquee */}
          <CategoryMarquee lang={lang} />

          {/* 04 — About Naqsh Events */}
          <AboutSection lang={lang} />

          {/* 05 — Our Services */}
          <ServicesBento lang={lang} onExploreService={handleExploreService} />

          {/* 06 — Signature Event Styles */}
          <SignatureStyles lang={lang} />

          {/* 07 — Plan My Event Interactive Planner */}
          <EventPlanner lang={lang} onNotify={showToast} />

          {/* 08 — Portfolio Gallery */}
          <PortfolioGallery
            lang={lang}
            activeFilter={galleryFilter}
            onFilterChange={setGalleryFilter}
          />

          {/* 09 — Before & After Transformation */}
          <BeforeAfterSlider lang={lang} />

          {/* 10 — Why Choose Naqsh Events & 11 — Event Packages */}
          <TrustAndPackages lang={lang} />

          {/* 12 — Our Process, 13 — Testimonials (conditional), 14 — FAQ */}
          <ProcessTestimonialsFaq lang={lang} />

          {/* 15 — Contact & Location */}
          <ContactSection lang={lang} onNotify={showToast} />
        </main>

        {/* 16 — Premium Footer */}
        <Footer lang={lang} />

        {/* Floating WhatsApp Conversion System */}
        <FloatingWhatsApp lang={lang} />

        {/* Toast Feedback Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              className="fixed bottom-6 start-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#30251C] text-[#FFFDF8] border border-[#C9A45C] shadow-[0_14px_38px_rgba(48,37,28,0.28)] text-xs font-medium tracking-wide"
            >
              <Check className="w-4 h-4 text-[#D9BD83]" aria-hidden="true" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
