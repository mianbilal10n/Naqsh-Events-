import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import { BUSINESS_CONFIG, GalleryItem } from '../config/businessConfig';
import { Language, TRANSLATIONS } from '../data/translations';
import { LuxuryImage } from './LuxuryImage';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

export type GalleryFilter = 'all' | GalleryItem['category'];

interface PortfolioGalleryProps {
  lang: Language;
  activeFilter: GalleryFilter;
  onFilterChange: (filter: GalleryFilter) => void;
}

export function PortfolioGallery({
  lang,
  activeFilter,
  onFilterChange,
}: PortfolioGalleryProps) {
  const t = TRANSLATIONS[lang].gallery;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterKeys: GalleryFilter[] = [
    'all',
    'weddings',
    'mehndi',
    'mayoun',
    'nikkah',
    'walima',
    'birthdays',
  ];

  const items = BUSINESS_CONFIG.galleryItems.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  const activeCategoryLabel = t.categories[activeFilter];
  const categoryWhatsappMsg =
    lang === 'ur'
      ? `السلام علیکم! میں گیلری سے ${activeCategoryLabel} کی سجاوٹ کے بارے میں معلومات حاصل کرنا چاہتا ہوں۔`
      : `Assalam-o-Alaikum! I loved viewing your ${activeCategoryLabel} portfolio gallery and would like to inquire about styling for our upcoming celebration.`;

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, goPrev, goNext]);

  const currentLightboxItem =
    lightboxIndex !== null && items[lightboxIndex] ? items[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 lg:py-28 silk-surface border-t border-[#C9A45C]/25">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Header + Category Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-px bg-[#A77B36]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-[#A77B36]">
                {t.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#30251C]">
              {t.heading}
            </h2>
            <p className="mt-3 text-base text-[#30251C]/75 leading-relaxed">
              {t.subheading}
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(categoryWhatsappMsg)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick(`gallery_category_${activeFilter}`, categoryWhatsappMsg)}
            className="btn-gold-wipe self-start lg:self-auto inline-flex items-center gap-2 px-5 py-3 bg-[#30251C] text-[#FFFDF8] text-xs font-semibold tracking-wider uppercase rounded-md border border-[#C9A45C]/50 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#D9BD83]" aria-hidden="true" />
            <span>
              {t.inquireCategory} {activeCategoryLabel}
            </span>
          </a>
        </div>

        {/* Interactive Filter Controls */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#C9A45C]/25"
        >
          {filterKeys.map((key) => {
            const active = activeFilter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  onFilterChange(key);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#30251C] text-[#D9BD83] border border-[#C9A45C] shadow-xs'
                    : 'bg-[#FFFDF8] text-[#30251C]/80 border border-[#C9A45C]/30 hover:border-[#A77B36] hover:text-[#30251C]'
                }`}
              >
                {t.categories[key]}
              </button>
            );
          })}
        </div>

        {/* Masonry-Inspired Responsive Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {items.map((item, idx) => {
            const title = lang === 'ur' ? item.titleUr : item.titleEn;
            const categoryLabel = t.categories[item.category];
            const aspectClass =
              item.aspect === 'portrait'
                ? 'aspect-[3/4]'
                : item.aspect === 'square'
                  ? 'aspect-square'
                  : 'aspect-[4/3]';

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
                className="break-inside-avoid group relative rounded-xl overflow-hidden border border-[#C9A45C]/35 bg-[#30251C] shadow-[0_14px_36px_rgba(48,37,28,0.08)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`${t.viewImage}: ${title}`}
                  className="block w-full text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
                >
                  <LuxuryImage
                    src={item.imageUrl}
                    alt={title}
                    aspectRatioClass={aspectClass}
                    imgClassName="group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Hover & Bottom Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#30251C]/88 via-[#30251C]/20 to-transparent opacity-85 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                    <div className="flex justify-end">
                      <span className="w-9 h-9 rounded-full bg-[#FFFDF8]/15 backdrop-blur-sm border border-[#D9BD83]/45 flex items-center justify-center text-[#FFFDF8] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Expand className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#D9BD83]">
                        {categoryLabel}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-medium text-[#FFFDF8] mt-1 leading-snug">
                        {title}
                      </h3>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal with Keyboard Navigation */}
      <AnimatePresence>
        {currentLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ur' ? currentLightboxItem.titleUr : currentLightboxItem.titleEn}
            className="fixed inset-0 z-50 bg-[#30251C]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl flex flex-col gap-4"
            >
              {/* Top Controls */}
              <div className="flex items-center justify-between text-[#FFFDF8]">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D9BD83]">
                  <span>{t.categories[currentLightboxItem.category]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {(lightboxIndex ?? 0) + 1} / {items.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label={t.closeLightbox}
                  className="w-11 h-11 rounded-full bg-[#FFFDF8]/10 hover:bg-[#FFFDF8]/20 border border-[#D9BD83]/40 flex items-center justify-center text-[#FFFDF8] cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Main Lightbox Image */}
              <div className="relative rounded-xl overflow-hidden border border-[#C9A45C]/40 bg-[#1B140F] max-h-[72vh] flex items-center justify-center">
                <img
                  src={currentLightboxItem.imageUrl}
                  alt={
                    lang === 'ur'
                      ? currentLightboxItem.titleUr
                      : currentLightboxItem.titleEn
                  }
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label={t.prevImage}
                      className="absolute start-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#30251C]/75 hover:bg-[#30251C] border border-[#D9BD83]/50 flex items-center justify-center text-[#FFFDF8] cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label={t.nextImage}
                      className="absolute end-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#30251C]/75 hover:bg-[#30251C] border border-[#D9BD83]/50 flex items-center justify-center text-[#FFFDF8] cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption + Direct WhatsApp CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="font-display text-2xl text-[#FFFDF8]">
                  {lang === 'ur'
                    ? currentLightboxItem.titleUr
                    : currentLightboxItem.titleEn}
                </p>

                <a
                  href={buildWhatsAppUrl(
                    `Assalam-o-Alaikum! I am interested in a setup similar to "${currentLightboxItem.titleEn}" from the Naqsh Events gallery.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick(
                      `lightbox_${currentLightboxItem.id}`,
                      currentLightboxItem.titleEn
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A45C] hover:bg-[#D9BD83] text-[#30251C] text-xs font-semibold uppercase tracking-wider rounded-md whitespace-nowrap self-start sm:self-auto"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {t.inquireCategory} {t.categories[currentLightboxItem.category]}
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
