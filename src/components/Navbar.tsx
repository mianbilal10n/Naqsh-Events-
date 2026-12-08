import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NaqshLogo } from './NaqshLogo';
import { Language, TRANSLATIONS } from '../data/translations';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#process', label: t.nav.process },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleBookClick = () => {
    trackWhatsAppClick('navbar_book', t.hero.whatsappMessage);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFFDF8]/88 backdrop-blur-md border-b border-[#C9A45C]/30 shadow-[0_8px_30px_rgba(48,37,28,0.06)]'
            : 'bg-[#F8F1E5] border-b border-[#C9A45C]/20'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Lockup */}
          <a
            href="#home"
            aria-label="Naqsh Events by Ahmad — Home"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A77B36] rounded-sm shrink-0"
          >
            <NaqshLogo variant="header" tone="dark" />
          </a>

          {/* Zone 2: Horizontal Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-sm font-medium tracking-wide text-[#30251C]/85 hover:text-[#A77B36] transition-colors whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A77B36]"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 inset-x-0 h-[1.5px] bg-[#C9A45C] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switch & Primary WhatsApp Action */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch to Urdu' : 'Switch to English'}
              className="px-3 py-2 text-xs font-medium tracking-wider border border-[#C9A45C]/45 text-[#30251C] hover:border-[#A77B36] hover:bg-[#E8DCC8]/50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A77B36]"
            >
              {lang === 'en' ? 'EN / اردو' : 'اردو / EN'}
            </button>

            <a
              href={buildWhatsAppUrl(t.hero.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleBookClick}
              className="btn-gold-wipe inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase bg-[#30251C] text-[#FFFDF8] hover:text-[#FFFDF8] border border-[#C9A45C]/50 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#A77B36]"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#D9BD83]" aria-hidden="true" />
              <span>{t.nav.bookWhatsapp}</span>
            </a>
          </div>

          {/* Mobile Compact Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch to Urdu' : 'Switch to English'}
              className="px-2.5 py-2 min-h-[40px] text-xs font-medium border border-[#C9A45C]/45 text-[#30251C] rounded-md whitespace-nowrap cursor-pointer"
            >
              {t.nav.langSwitch}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.menuOpen}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#C9A45C]/40 text-[#30251C] hover:bg-[#E8DCC8]/50 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Hamburger Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#30251C]/55 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: lang === 'ur' ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: lang === 'ur' ? '-100%' : '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="ms-auto w-[85%] max-w-sm h-full bg-[#FFFDF8] border-s border-[#C9A45C]/30 p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#C9A45C]/25">
                  <NaqshLogo variant="header" tone="dark" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label={t.nav.menuClose}
                    className="w-11 h-11 inline-flex items-center justify-center rounded-md border border-[#C9A45C]/35 text-[#30251C] cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile Navigation" className="mt-6 flex flex-col gap-1">
                  {navLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-3.5 px-3 text-base font-medium text-[#30251C] hover:text-[#A77B36] hover:bg-[#F8F1E5] rounded-md transition-colors border-b border-[#E8DCC8]/50"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 space-y-3">
                <a
                  href={buildWhatsAppUrl(t.hero.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    handleBookClick();
                    setMobileOpen(false);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#30251C] text-[#FFFDF8] text-sm font-semibold rounded-md border border-[#C9A45C]/50"
                >
                  <MessageCircle className="w-4 h-4 text-[#D9BD83]" aria-hidden="true" />
                  <span>{t.nav.bookWhatsapp}</span>
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
