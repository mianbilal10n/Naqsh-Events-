import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/translations';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface FloatingWhatsAppProps {
  lang: Language;
}

export function FloatingWhatsApp({ lang }: FloatingWhatsAppProps) {
  const t = TRANSLATIONS[lang].floatingWa;
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!dismissed) setShowBubble(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  const handleDismiss = () => {
    setShowBubble(false);
    setDismissed(true);
  };

  return (
    <div
      className="fixed z-40 bottom-5 end-5 sm:bottom-7 sm:end-7 flex flex-col items-end gap-3 max-w-[calc(100vw-2.5rem)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Dismissible Greeting Bubble */}
      <AnimatePresence>
        {showBubble && !dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative w-72 sm:w-80 rounded-xl bg-[#FFFDF8] border border-[#C9A45C]/50 shadow-[0_18px_45px_rgba(48,37,28,0.2)] p-4 text-start"
          >
            <button
              type="button"
              onClick={handleDismiss}
              aria-label={t.dismiss}
              className="absolute top-2.5 end-2.5 w-7 h-7 rounded-full hover:bg-[#E8DCC8]/60 flex items-center justify-center text-[#30251C]/65 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <p className="text-xs sm:text-sm text-[#30251C] leading-relaxed pe-6">
              {t.greeting}
            </p>

            <a
              href={buildWhatsAppUrl(t.whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('floating_bubble', t.whatsappMsg)}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#128C7E] hover:underline"
            >
              <span>{t.cta}</span>
              <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Official Green Floating WhatsApp Button */}
      <div className="relative">
        <span
          aria-hidden="true"
          className="wa-pulse-ring absolute inset-0 rounded-full bg-[#25D366]"
        />
        <a
          href={buildWhatsAppUrl(t.whatsappMsg)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Naqsh Events on WhatsApp"
          onClick={() => trackWhatsAppClick('floating_whatsapp_button', t.whatsappMsg)}
          className="relative w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_12px_32px_rgba(37,211,102,0.38)] flex items-center justify-center transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#30251C]"
        >
          {/* Official WhatsApp Vector Mark */}
          <svg
            viewBox="0 0 32 32"
            width="28"
            height="28"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16.01 3.2C8.94 3.2 3.2 8.93 3.2 16c0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73A12.74 12.74 0 0 0 16.01 28.8C23.08 28.8 28.8 23.07 28.8 16S23.08 3.2 16.01 3.2zm0 23.43c-2.06 0-4.08-.55-5.84-1.6l-.42-.25-3.9 1.02 1.04-3.8-.27-.44a10.6 10.6 0 0 1-1.64-5.65c0-5.86 4.77-10.63 10.63-10.63s10.63 4.77 10.63 10.63-4.77 10.72-10.23 10.72zm5.83-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.14 3.09 1.3 3.3c.16.21 2.25 3.43 5.45 4.81.76.33 1.36.53 1.82.68.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
