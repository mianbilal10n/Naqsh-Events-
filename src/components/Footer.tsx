import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { Language, TRANSLATIONS } from '../data/translations';
import { NaqshLogo } from './NaqshLogo';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const t = TRANSLATIONS[lang].footer;
  const navT = TRANSLATIONS[lang].nav;
  const servicesT = TRANSLATIONS[lang].services.items;
  const heroWaMsg = TRANSLATIONS[lang].hero.whatsappMessage;

  const hasInstagram =
    BUSINESS_CONFIG.social.instagramHandle.trim().length > 0 &&
    BUSINESS_CONFIG.social.instagramUrl.trim().length > 0;

  return (
    <footer className="bg-[#30251C] text-[#F8F1E5] border-t border-[#C9A45C]/40 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#D9BD83]/20">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5 flex flex-col items-start">
            <NaqshLogo tone="light" variant="full" className="!items-start !text-start" />
            <p className="text-sm text-[#F8F1E5]/78 leading-relaxed max-w-sm">
              {t.description}
            </p>
            <p dir="rtl" lang="ur" className="font-urdu text-xl text-[#D9BD83]">
              {t.urduClosing}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9BD83] mb-4">
              {t.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F1E5]/82">
              <li>
                <a href="#home" className="hover:text-[#D9BD83] transition-colors">
                  {navT.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D9BD83] transition-colors">
                  {navT.about}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D9BD83] transition-colors">
                  {navT.services}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#D9BD83] transition-colors">
                  {navT.gallery}
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#D9BD83] transition-colors">
                  {navT.process}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D9BD83] transition-colors">
                  {navT.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9BD83] mb-4">
              {t.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F1E5]/82">
              {servicesT.slice(0, 6).map((srv) => (
                <li key={srv.id}>
                  <a href="#services" className="hover:text-[#D9BD83] transition-colors">
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9BD83]">
              {t.connectTitle}
            </h3>

            <a
              href={buildWhatsAppUrl(heroWaMsg)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('footer_whatsapp', heroWaMsg)}
              className="flex items-center gap-2.5 text-sm text-[#FFFDF8] hover:text-[#D9BD83] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#D9BD83]" aria-hidden="true" />
              <span dir="ltr" className="tabular-nums">
                {BUSINESS_CONFIG.displayPhoneNumber}
              </span>
            </a>

            <a
              href={BUSINESS_CONFIG.callUrl}
              className="flex items-center gap-2.5 text-sm text-[#F8F1E5]/82 hover:text-[#D9BD83] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D9BD83]" aria-hidden="true" />
              <span dir="ltr" className="tabular-nums">
                {BUSINESS_CONFIG.displayPhoneNumber}
              </span>
            </a>

            {hasInstagram && (
              <a
                href={BUSINESS_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#F8F1E5]/82 hover:text-[#D9BD83] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#D9BD83]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.social.instagramHandle}</span>
              </a>
            )}
          </div>
        </div>

        {/* Architectural Outlined NAQSH Wordmark Signature */}
        <div className="py-8 text-center select-none" aria-hidden="true">
          <span className="font-display text-6xl sm:text-8xl lg:text-[128px] font-semibold tracking-[0.28em] text-gold-outline-light leading-none block">
            NAQSH
          </span>
        </div>

        {/* Copyright Row */}
        <div className="pt-4 border-t border-[#D9BD83]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F8F1E5]/65">
          <p>
            © {new Date().getFullYear()} {BUSINESS_CONFIG.brandName}. {t.rights}
          </p>
          <p className="tracking-wider uppercase text-[#D9BD83]/85">
            {BUSINESS_CONFIG.businessName}
          </p>
        </div>
      </div>
    </footer>
  );
}
