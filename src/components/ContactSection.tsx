import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Copy, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { Language, TRANSLATIONS } from '../data/translations';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface ContactSectionProps {
  lang: Language;
  onNotify: (msg: string) => void;
}

export function ContactSection({ lang, onNotify }: ContactSectionProps) {
  const t = TRANSLATIONS[lang].contact;
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const hasAddress = BUSINESS_CONFIG.location.address.trim().length > 0;
  const hasMapUrl = BUSINESS_CONFIG.location.googleMapsEmbedUrl.trim().length > 0;

  useEffect(() => {
    let mounted = true;
    QRCode.toDataURL(BUSINESS_CONFIG.whatsappUrl, {
      width: 240,
      margin: 2,
      color: {
        dark: '#30251C',
        light: '#FFFDF8',
      },
    })
      .then((url) => {
        if (mounted) setQrDataUrl(url);
      })
      .catch(() => {
        // Ignore silently
      });
    return () => {
      mounted = false;
    };
  }, []);

  const copyText = async (text: string, feedback: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify(feedback);
    } catch {
      onNotify(feedback);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 silk-surface border-t border-[#C9A45C]/30">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Contact Details & Action Buttons */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-10 h-px bg-[#A77B36]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-[#A77B36]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#30251C] text-balance">
              {t.heading}
            </h2>

            <p className="text-base text-[#30251C]/78 leading-relaxed max-w-xl">
              {t.subheading}
            </p>

            <div className="pt-2 space-y-1">
              <p className="font-display text-2xl font-semibold text-[#30251C]">
                {BUSINESS_CONFIG.businessName}
              </p>
              <p
                dir="ltr"
                className="font-sans-body text-2xl sm:text-3xl font-medium tracking-wider text-[#A77B36] tabular-nums"
              >
                {BUSINESS_CONFIG.displayPhoneNumber}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={buildWhatsAppUrl(t.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('contact_section', t.whatsappMsg)}
                className="btn-gold-wipe inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#30251C] text-[#FFFDF8] text-xs font-semibold tracking-wider uppercase rounded-md border border-[#C9A45C]/50"
              >
                <MessageCircle className="w-4 h-4 text-[#D9BD83]" aria-hidden="true" />
                <span>{t.chatWhatsapp}</span>
              </a>

              <a
                href={BUSINESS_CONFIG.callUrl}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#FFFDF8] hover:bg-[#E8DCC8]/60 text-[#30251C] border border-[#C9A45C]/55 text-xs font-semibold tracking-wider uppercase rounded-md transition-colors"
              >
                <Phone className="w-4 h-4 text-[#A77B36]" aria-hidden="true" />
                <span>{t.callNow}</span>
              </a>

              <button
                type="button"
                onClick={() =>
                  copyText(BUSINESS_CONFIG.displayPhoneNumber, t.copiedPhone)
                }
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#FFFDF8] hover:bg-[#E8DCC8]/60 text-[#30251C] border border-[#C9A45C]/55 text-xs font-semibold tracking-wider uppercase rounded-md transition-colors cursor-pointer"
              >
                <Copy className="w-4 h-4 text-[#A77B36]" aria-hidden="true" />
                <span>{t.copyNumber}</span>
              </button>
            </div>

            {/* Conditional Location Block: Only rendered once a verified address is added */}
            {hasAddress && (
              <div className="mt-8 pt-6 border-t border-[#C9A45C]/30 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#A77B36] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-[#30251C]/85">{BUSINESS_CONFIG.location.address}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(BUSINESS_CONFIG.location.address, t.copiedAddress)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FFFDF8] border border-[#C9A45C]/45 rounded-md text-xs font-semibold uppercase tracking-wider text-[#30251C] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#A77B36]" aria-hidden="true" />
                    <span>{t.copyAddress}</span>
                  </button>

                  {BUSINESS_CONFIG.location.directionsUrl && (
                    <a
                      href={BUSINESS_CONFIG.location.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FFFDF8] border border-[#C9A45C]/45 rounded-md text-xs font-semibold uppercase tracking-wider text-[#30251C]"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#A77B36]" aria-hidden="true" />
                      <span>{t.getDirections}</span>
                    </a>
                  )}
                </div>

                {hasMapUrl && (
                  <div className="rounded-xl overflow-hidden border border-[#C9A45C]/40 aspect-[16/9]">
                    <iframe
                      title={`${BUSINESS_CONFIG.brandName} Location`}
                      src={BUSINESS_CONFIG.location.googleMapsEmbedUrl}
                      loading="lazy"
                      className="w-full h-full border-0"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* WhatsApp QR Code Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm rounded-2xl bg-[#FFFDF8] border border-[#C9A45C]/45 p-8 text-center shadow-[0_24px_60px_rgba(48,37,28,0.08)]">
              <div className="inline-block p-3 rounded-xl bg-[#FFFDF8] border border-[#C9A45C]/40">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={`WhatsApp QR code for ${BUSINESS_CONFIG.brandName}`}
                    width={196}
                    height={196}
                    className="w-48 h-48 mx-auto"
                  />
                ) : (
                  <div className="w-48 h-48 bg-[#F8F1E5] animate-pulse rounded-md" />
                )}
              </div>

              <h3 className="font-display text-2xl font-medium text-[#30251C] mt-5">
                {t.qrTitle}
              </h3>
              <p className="text-xs text-[#30251C]/70 mt-1.5 leading-relaxed">
                {t.qrSubtitle}
              </p>
              <p
                dir="ltr"
                className="mt-3 text-xs font-medium tracking-wider text-[#A77B36] tabular-nums"
              >
                {BUSINESS_CONFIG.displayPhoneNumber}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
