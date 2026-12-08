import { Language, TRANSLATIONS } from '../data/translations';

interface CategoryMarqueeProps {
  lang: Language;
}

export function CategoryMarquee({ lang }: CategoryMarqueeProps) {
  const categories = TRANSLATIONS[lang].marquee;

  const renderTrack = (keyPrefix: string) =>
    categories.map((cat, idx) => (
      <span key={`${keyPrefix}-${idx}`} className="inline-flex items-center shrink-0">
        <span className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-wide text-gold-outline hover:text-[#A77B36] transition-colors duration-300 px-5 sm:px-8 select-none">
          {cat}
        </span>
        <span
          aria-hidden="true"
          className="inline-block w-2 h-2 rotate-45 border border-[#C9A45C] bg-[#C9A45C]/25"
        />
      </span>
    ));

  return (
    <section
      aria-label="Event Categories"
      className="w-full bg-[#FFFDF8] border-y border-[#C9A45C]/30 py-6 sm:py-8 overflow-hidden"
    >
      <div className="animate-naqsh-marquee items-center">
        <div className="flex items-center shrink-0">{renderTrack('a')}</div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {renderTrack('b')}
        </div>
      </div>
    </section>
  );
}
