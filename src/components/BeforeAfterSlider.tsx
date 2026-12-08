import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { Language, TRANSLATIONS } from '../data/translations';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface BeforeAfterSliderProps {
  lang: Language;
}

export function BeforeAfterSlider({ lang }: BeforeAfterSliderProps) {
  const t = TRANSLATIONS[lang].beforeAfter;
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, rawPercent));
    setPosition(clamped);
  }, []);

  return (
    <section className="py-20 lg:py-28 bg-[#FFFDF8] border-t border-[#C9A45C]/25">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-14">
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

        {/* Interactive Drag Comparison Viewport */}
        <div
          ref={containerRef}
          dir="ltr"
          role="slider"
          tabIndex={0}
          aria-label={t.dragInstruction}
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setPosition((p) => Math.max(4, p - 4));
            if (e.key === 'ArrowRight') setPosition((p) => Math.min(96, p + 4));
          }}
          onPointerDown={(e) => {
            setIsDragging(true);
            (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (isDragging) {
              updateFromClientX(e.clientX);
            }
          }}
          onPointerUp={() => setIsDragging(false)}
          onPointerCancel={() => setIsDragging(false)}
          className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-[#C9A45C]/50 shadow-[0_24px_60px_rgba(48,37,28,0.12)] select-none touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-[#A77B36]"
        >
          {/* Right / Underlying Layer: Decorated Wedding Venue (After) */}
          <img
            src={BUSINESS_CONFIG.images.heroWalima}
            alt="Decorated luxury Pakistani wedding banquet hall by Naqsh Events"
            draggable={false}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Left Clipped Layer: Empty Event Venue (Before) */}
          <div
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            className="absolute inset-0"
          >
            <img
              src={BUSINESS_CONFIG.images.emptyVenue}
              alt="Empty undecorated banquet hall prior to Naqsh Events styling"
              draggable={false}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Labels */}
          <div className="pointer-events-none absolute top-4 left-4 z-10 px-3 py-1.5 rounded-md bg-[#30251C]/78 backdrop-blur-sm border border-[#D9BD83]/45 text-[11px] font-semibold uppercase tracking-wider text-[#FFFDF8]">
            {t.beforeLabel}
          </div>
          <div className="pointer-events-none absolute top-4 right-4 z-10 px-3 py-1.5 rounded-md bg-[#C9A45C]/92 backdrop-blur-sm border border-[#FFFDF8]/40 text-[11px] font-semibold uppercase tracking-wider text-[#30251C]">
            {t.afterLabel}
          </div>

          {/* Vertical Divider Line & Champagne Gold Handle */}
          <div
            style={{ left: `${position}%` }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -translate-x-1/2 z-20 flex flex-col items-center"
          >
            <div className="w-0.5 flex-1 bg-[#FFFDF8] shadow-[0_0_12px_rgba(48,37,28,0.5)]" />
            <div className="w-11 h-11 rounded-full bg-[#FFFDF8] border-2 border-[#C9A45C] shadow-lg flex items-center justify-center text-[#30251C]">
              <MoveHorizontal className="w-5 h-5 text-[#A77B36]" />
            </div>
            <div className="w-0.5 flex-1 bg-[#FFFDF8] shadow-[0_0_12px_rgba(48,37,28,0.5)]" />
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs uppercase tracking-[0.18em] text-[#A77B36]">
            {t.dragInstruction}
          </p>

          <a
            href={buildWhatsAppUrl(t.whatsappMsg)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('before_after_cta', t.whatsappMsg)}
            className="btn-gold-wipe inline-flex items-center gap-2 px-6 py-3 bg-[#30251C] text-[#FFFDF8] text-xs font-semibold tracking-wider uppercase rounded-md border border-[#C9A45C]/50"
          >
            <MessageCircle className="w-4 h-4 text-[#D9BD83]" aria-hidden="true" />
            <span>{t.cta}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
