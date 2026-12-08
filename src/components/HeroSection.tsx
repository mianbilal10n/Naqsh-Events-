import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, CalendarHeart, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { Language, TRANSLATIONS } from '../data/translations';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface HeroSectionProps {
  lang: Language;
}

const HERO_BACKGROUNDS = [
  {
    src: BUSINESS_CONFIG.images.heroStage,
    alt: 'Luxury Pakistani wedding reception stage in warm ivory and champagne gold florals',
  },
  {
    src: BUSINESS_CONFIG.images.heroWalima,
    alt: 'Grand candlelit Pakistani Walima banquet hall with champagne gold runners and white orchids',
  },
  {
    src: BUSINESS_CONFIG.images.heroMehndi,
    alt: 'Opulent Pakistani Mehndi and Mayoun courtyard with brass lanterns and marigold garlands',
  },
];

const GOLD_PARTICLES = [
  { left: '12%', top: '24%', delay: 0, duration: 7.5, size: 3 },
  { left: '26%', top: '68%', delay: 1.2, duration: 8.5, size: 4 },
  { left: '48%', top: '18%', delay: 2.4, duration: 6.8, size: 3 },
  { left: '68%', top: '55%', delay: 0.7, duration: 9.0, size: 4 },
  { left: '84%', top: '28%', delay: 1.8, duration: 7.2, size: 3 },
  { left: '90%', top: '72%', delay: 2.9, duration: 8.2, size: 3 },
];

export function HeroSection({ lang }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const t = TRANSLATIONS[lang].hero;

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 90]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[88vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#30251C]"
    >
      {/* Rotating Cinematic Wedding Photography Backgrounds */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {HERO_BACKGROUNDS.map((bg, idx) => (
          <motion.img
            key={bg.src}
            src={bg.src}
            alt={bg.alt}
            loading={idx === 0 ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            initial={false}
            animate={{
              opacity: activeSlide === idx ? 1 : 0,
              scale: activeSlide === idx ? 1.03 : 1.08,
            }}
            transition={{
              opacity: { duration: 1.4, ease: 'easeInOut' },
              scale: { duration: 7, ease: 'easeOut' },
            }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ))}
      </motion.div>

      {/* Measured Contrast Scrim for WCAG AA Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#30251C]/72 via-[#30251C]/58 to-[#30251C]/86"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(48,37,28,0.55)_100%)]"
      />

      {/* Delicate Champagne Gold Arch Frame Accent */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-6 lg:inset-10 border border-[#D9BD83]/25 pointer-events-none rounded-t-[180px] rounded-b-xl"
      />

      {/* Subtle Floating Gold Dust Particles (Desktop) */}
      <div aria-hidden="true" className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden">
        {GOLD_PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [-14, 14, -14],
              opacity: [0.18, 0.55, 0.18],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-[#D9BD83]"
          />
        ))}
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-[1060px] mx-auto px-5 sm:px-8 py-20 lg:py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-3 mb-5"
        >
          <span className="w-8 sm:w-12 h-px bg-[#D9BD83]/70" aria-hidden="true" />
          <span className="font-sans-body text-xs sm:text-sm tracking-[0.28em] uppercase text-[#D9BD83]">
            {t.kicker}
          </span>
          <span className="w-8 sm:w-12 h-px bg-[#D9BD83]/70" aria-hidden="true" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-medium leading-[1.12] tracking-tight text-[#FFFDF8] text-balance max-w-4xl mx-auto"
        >
          {t.headlineStart}{' '}
          <span className="font-editorial italic font-normal text-[#D9BD83]">
            {t.headlineItalic}
          </span>{' '}
          {t.headlineEnd}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-base sm:text-lg text-[#F8F1E5]/90 max-w-2xl mx-auto leading-relaxed font-light"
        >
          {t.subtitle}
        </motion.p>

        {/* Authentic Urdu Calligraphic Accent */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          dir="rtl"
          lang="ur"
          className="mt-5 font-urdu text-xl sm:text-2xl text-[#D9BD83] tracking-normal"
        >
          {t.urduLine}
        </motion.p>

        {/* Dual Conversion CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#planner"
            className="btn-gold-wipe w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#C9A45C] text-[#30251C] hover:text-[#FFFDF8] font-semibold text-sm tracking-wider uppercase rounded-md shadow-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#FFFDF8]"
          >
            <CalendarHeart className="w-4 h-4" aria-hidden="true" />
            <span>{t.ctaPlan}</span>
          </a>

          <a
            href={buildWhatsAppUrl(t.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('hero_cta', t.whatsappMessage)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#FFFDF8]/12 hover:bg-[#FFFDF8]/22 backdrop-blur-sm text-[#FFFDF8] border border-[#D9BD83]/60 font-medium text-sm tracking-wider uppercase rounded-md transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#FFFDF8]"
          >
            <MessageCircle className="w-4 h-4 text-[#D9BD83]" aria-hidden="true" />
            <span>{t.ctaWhatsapp}</span>
          </a>
        </motion.div>

        {/* Slide Indicators */}
        <div className="mt-10 flex items-center justify-center gap-2.5" role="tablist" aria-label="Hero backdrop slides">
          {HERO_BACKGROUNDS.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={activeSlide === i}
              aria-label={`Backdrop ${i + 1}`}
              onClick={() => setActiveSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeSlide === i
                  ? 'w-8 bg-[#D9BD83]'
                  : 'w-2.5 bg-[#FFFDF8]/40 hover:bg-[#FFFDF8]/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label={t.scrollLabel}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-1.5 text-[#D9BD83]/85 hover:text-[#FFFDF8] transition-colors"
      >
        <span className="text-[10px] tracking-[0.28em] uppercase font-medium">
          {t.scrollLabel}
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" aria-hidden="true" />
        </motion.span>
      </a>
    </section>
  );
}
