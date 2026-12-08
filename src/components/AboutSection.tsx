import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { Language, TRANSLATIONS } from '../data/translations';
import { LuxuryImage } from './LuxuryImage';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const t = TRANSLATIONS[lang].about;

  return (
    <section id="about" className="relative py-20 lg:py-28 silk-surface overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Arch-Shaped Overlapping Editorial Imagery */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex justify-center"
          >
            <div className="relative w-full max-w-[460px]">
              {/* Decorative offset champagne-gold arch frame */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -start-4 w-full h-full arch-mask border border-[#C9A45C]/65 pointer-events-none"
              />

              <div className="relative arch-mask overflow-hidden border border-[#C9A45C]/40 shadow-[0_24px_60px_rgba(48,37,28,0.12)]">
                <LuxuryImage
                  src={BUSINESS_CONFIG.images.nikkahArch}
                  alt="Bespoke Pakistani Nikkah floral arch with ivory silk draping and champagne gold framing"
                  aspectRatioClass="aspect-[3/4]"
                />
              </div>

              {/* Overlapping smaller secondary floral detail */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: 0.18 }}
                className="hidden sm:block absolute -bottom-6 -end-6 w-48 md:w-56 rounded-xl overflow-hidden border-2 border-[#FFFDF8] shadow-[0_18px_40px_rgba(48,37,28,0.18)]"
              >
                <LuxuryImage
                  src={BUSINESS_CONFIG.images.heroWalima}
                  alt="Candlelit ivory and champagne gold reception tablescape"
                  aspectRatioClass="aspect-[4/3]"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-px bg-[#A77B36]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-[#A77B36]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#30251C] leading-[1.15] text-balance">
              {t.heading}
            </h2>

            <div className="space-y-4 text-base text-[#30251C]/82 leading-relaxed">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </div>

            <p className="font-script text-3xl text-[#A77B36] pt-1">
              {t.quote}
            </p>

            {/* Three Unboxed Philosophy Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 border-t border-[#C9A45C]/30">
              {t.pillars.map((pillar, i) => (
                <div key={i}>
                  <h3 className="font-display text-lg font-semibold text-[#30251C]">
                    {pillar.label}
                  </h3>
                  <p className="text-xs text-[#30251C]/72 mt-1 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-3">
              <a
                href={buildWhatsAppUrl(t.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('about_cta', t.whatsappMessage)}
                className="btn-gold-wipe inline-flex items-center gap-2.5 px-6 py-3 bg-[#30251C] text-[#FFFDF8] text-xs font-semibold tracking-wider uppercase rounded-md border border-[#C9A45C]/50 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D9BD83]" aria-hidden="true" />
                <span>{t.cta}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
