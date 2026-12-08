import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { Language, TRANSLATIONS } from '../data/translations';
import { LuxuryImage } from './LuxuryImage';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface SignatureStylesProps {
  lang: Language;
}

export function SignatureStyles({ lang }: SignatureStylesProps) {
  const t = TRANSLATIONS[lang].styles;
  const [activeId, setActiveId] = useState<string>(t.items[0].id);
  const activeStyle = t.items.find((item) => item.id === activeId) || t.items[0];

  return (
    <section id="styles" className="py-20 lg:py-28 silk-surface border-t border-[#C9A45C]/25">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#A77B36]" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-[#A77B36]">
              {t.eyebrow}
            </span>
            <span className="w-8 h-px bg-[#A77B36]" aria-hidden="true" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#30251C] text-balance">
            {t.heading}
          </h2>
          <p className="mt-4 text-base text-[#30251C]/75 leading-relaxed">
            {t.subheading}
          </p>
        </div>

        {/* Desktop Image-Led Tabs */}
        <div className="hidden lg:block">
          <div
            role="tablist"
            aria-label={t.heading}
            className="grid grid-cols-4 gap-4 mb-8"
          >
            {t.items.map((styleItem, idx) => {
              const isSelected = styleItem.id === activeStyle.id;
              return (
                <button
                  key={styleItem.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(styleItem.id)}
                  className={`group text-start p-4 rounded-xl border transition-all cursor-pointer flex items-center gap-4 ${
                    isSelected
                      ? 'bg-[#30251C] text-[#FFFDF8] border-[#C9A45C] shadow-[0_14px_34px_rgba(48,37,28,0.16)]'
                      : 'bg-[#FFFDF8] text-[#30251C] border-[#C9A45C]/30 hover:border-[#A77B36]'
                  }`}
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-[#C9A45C]/40">
                    <LuxuryImage
                      src={BUSINESS_CONFIG.images[styleItem.imageKey]}
                      alt={styleItem.name}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`text-[11px] font-medium tracking-[0.2em] uppercase block ${
                        isSelected ? 'text-[#D9BD83]' : 'text-[#A77B36]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-xl font-semibold block truncate">
                      {styleItem.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStyle.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-12 rounded-2xl overflow-hidden bg-[#FFFDF8] border border-[#C9A45C]/35 shadow-[0_24px_60px_rgba(48,37,28,0.08)] items-stretch"
            >
              <div className="col-span-7 relative min-h-[440px]">
                <LuxuryImage
                  src={BUSINESS_CONFIG.images[activeStyle.imageKey]}
                  alt={`${activeStyle.name} — Naqsh Events signature style`}
                  className="w-full h-full"
                />
              </div>

              <div className="col-span-5 p-10 xl:p-12 flex flex-col justify-between bg-[#FFFDF8]">
                <div>
                  <span className="text-xs font-medium tracking-[0.18em] text-[#A77B36] uppercase">
                    {activeStyle.tagline}
                  </span>
                  <h3 className="font-display text-4xl font-medium text-[#30251C] mt-3">
                    {activeStyle.name}
                  </h3>
                  <div className="w-14 h-px bg-[#C9A45C] my-5" aria-hidden="true" />
                  <p className="text-base text-[#30251C]/80 leading-relaxed">
                    {activeStyle.description}
                  </p>

                  {/* Palette Swatches */}
                  <div className="mt-7 flex items-center gap-2.5">
                    {activeStyle.palette.map((hex) => (
                      <span
                        key={hex}
                        title={hex}
                        style={{ backgroundColor: hex }}
                        className="w-7 h-7 rounded-full border border-[#30251C]/20 shadow-xs"
                      />
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <a
                    href={buildWhatsAppUrl(activeStyle.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick(`style_${activeStyle.id}`, activeStyle.whatsappMsg)
                    }
                    className="btn-gold-wipe inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#30251C] text-[#FFFDF8] text-xs font-semibold tracking-wider uppercase rounded-md border border-[#C9A45C]/50 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D9BD83]" aria-hidden="true" />
                    <span>
                      {t.ctaPrefix} {activeStyle.name} {t.ctaSuffix}
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile & Tablet Stacked Style Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
          {t.items.map((styleItem) => (
            <article
              key={styleItem.id}
              className="rounded-xl overflow-hidden bg-[#FFFDF8] border border-[#C9A45C]/35 flex flex-col"
            >
              <LuxuryImage
                src={BUSINESS_CONFIG.images[styleItem.imageKey]}
                alt={styleItem.name}
                aspectRatioClass="aspect-[16/10]"
              />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#A77B36]">
                    {styleItem.tagline}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#30251C] mt-1.5">
                    {styleItem.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#30251C]/80 leading-relaxed">
                    {styleItem.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E8DCC8]">
                  <a
                    href={buildWhatsAppUrl(styleItem.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick(`style_mobile_${styleItem.id}`, styleItem.whatsappMsg)
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#30251C] text-[#FFFDF8] text-xs font-semibold tracking-wider uppercase rounded-md border border-[#C9A45C]/50"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D9BD83]" aria-hidden="true" />
                    <span>
                      {t.ctaPrefix} {styleItem.name}
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
