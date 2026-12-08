import { motion } from 'motion/react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG, GalleryItem } from '../config/businessConfig';
import { Language, TRANSLATIONS } from '../data/translations';
import { LuxuryImage } from './LuxuryImage';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface ServicesBentoProps {
  lang: Language;
  onExploreService: (galleryCategory: GalleryItem['category']) => void;
}

export function ServicesBento({ lang, onExploreService }: ServicesBentoProps) {
  const t = TRANSLATIONS[lang].services;

  // Asymmetrical Bento layout spanning 12 columns on desktop
  const spanClasses = [
    'lg:col-span-7 lg:row-span-2 min-h-[380px] lg:min-h-[480px]', // 1. Wedding Planning (Marquee Hero Card)
    'lg:col-span-5 min-h-[260px]', // 2. Mehndi & Mayoun
    'lg:col-span-5 min-h-[260px]', // 3. Nikkah & Engagement
    'lg:col-span-4 min-h-[300px]', // 4. Walima Decorations
    'lg:col-span-4 min-h-[300px]', // 5. Stage & Floral Decor
    'lg:col-span-4 min-h-[300px]', // 6. Birthday Celebrations
    'lg:col-span-12 min-h-[260px] lg:min-h-[280px]', // 7. Corporate Events (Full-width feature band)
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#FFFDF8]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl mb-12 lg:mb-16"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-px bg-[#A77B36]" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-[#A77B36]">
              {t.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#30251C] text-balance">
            {t.heading}
          </h2>
          <p className="mt-4 text-base text-[#30251C]/75 leading-relaxed">
            {t.subheading}
          </p>
        </motion.div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {t.items.map((service, index) => {
            const imgUrl = BUSINESS_CONFIG.images[service.imageKey];
            const isWide = index === 6;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: Math.min(index * 0.05, 0.25) }}
                className={`group relative rounded-xl overflow-hidden border border-[#C9A45C]/35 bg-[#30251C] flex flex-col justify-end transition-transform duration-300 lg:hover:-translate-y-1 ${
                  spanClasses[index] || 'lg:col-span-4'
                } ${isWide ? 'md:col-span-2' : ''}`}
              >
                {/* Background Photograph */}
                <div className="absolute inset-0">
                  <LuxuryImage
                    src={imgUrl}
                    alt={service.title}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 ${
                      isWide
                        ? 'bg-gradient-to-r from-[#30251C]/92 via-[#30251C]/75 to-[#30251C]/40'
                        : 'bg-gradient-to-t from-[#30251C]/92 via-[#30251C]/55 to-transparent'
                    }`}
                  />
                </div>

                {/* Foreground Content */}
                <div className={`relative z-10 p-6 sm:p-8 ${isWide ? 'lg:max-w-2xl' : ''}`}>
                  <span className="text-xs font-medium tracking-[0.22em] text-[#D9BD83] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#FFFDF8] mt-1">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#F8F1E5]/88 leading-relaxed max-w-xl">
                    {service.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3 pt-4 border-t border-[#D9BD83]/25">
                    <button
                      type="button"
                      onClick={() => onExploreService(service.galleryCategory)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#D9BD83] hover:text-[#FFFDF8] transition-colors cursor-pointer whitespace-nowrap py-1.5"
                    >
                      <span>{t.explore}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <span className="text-[#D9BD83]/40" aria-hidden="true">
                      ·
                    </span>

                    <a
                      href={buildWhatsAppUrl(service.whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick(`service_${service.id}`, service.whatsappMsg)
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#C9A45C] hover:bg-[#D9BD83] text-[#30251C] text-xs font-semibold tracking-wide transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.inquire}</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
