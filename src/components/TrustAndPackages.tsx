import { motion } from 'motion/react';
import { Award, Check, Flower2, HeartHandshake, MessageCircle, Sparkles } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { Language, TRANSLATIONS } from '../data/translations';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface TrustAndPackagesProps {
  lang: Language;
}

const FEATURE_ICONS = [HeartHandshake, Sparkles, Flower2, Award];

export function TrustAndPackages({ lang }: TrustAndPackagesProps) {
  const trustT = TRANSLATIONS[lang].whyChoose;
  const pkgT = TRANSLATIONS[lang].packages;

  return (
    <>
      {/* Section 10 — Why Choose Naqsh Events */}
      <section className="py-20 lg:py-24 silk-surface border-t border-[#C9A45C]/25">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#A77B36]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-[#A77B36]">
                {trustT.eyebrow}
              </span>
              <span className="w-8 h-px bg-[#A77B36]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#30251C]">
              {trustT.heading}
            </h2>
            <p className="mt-4 text-base text-[#30251C]/75 leading-relaxed">
              {trustT.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustT.features.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="group p-7 rounded-xl bg-[#FFFDF8] border border-[#C9A45C]/35 hover:border-[#A77B36] transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-[#F8F1E5] border border-[#C9A45C]/45 flex items-center justify-center text-[#A77B36] group-hover:bg-[#30251C] group-hover:text-[#D9BD83] transition-colors mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#30251C]">
                    {feat.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#30251C]/75 leading-relaxed">
                    {feat.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 11 — Event Packages */}
      <section id="packages" className="py-20 lg:py-28 bg-[#FFFDF8] border-t border-[#C9A45C]/25">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#A77B36]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-[#A77B36]">
                {pkgT.eyebrow}
              </span>
              <span className="w-8 h-px bg-[#A77B36]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#30251C]">
              {pkgT.heading}
            </h2>
            <p className="mt-4 text-base text-[#30251C]/75 leading-relaxed">
              {pkgT.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {BUSINESS_CONFIG.packages.map((pkg, idx) => {
              const name = lang === 'ur' ? pkg.nameUr : pkg.nameEn;
              const subtitle = lang === 'ur' ? pkg.subtitleUr : pkg.subtitleEn;
              const features = lang === 'ur' ? pkg.featuresUr : pkg.featuresEn;
              const pkgMessage =
                lang === 'ur'
                  ? `السلام علیکم! میں ${name} کے حوالے سے تفصیلات اور کوٹیشن حاصل کرنا چاہتا ہوں۔`
                  : `Assalam-o-Alaikum! I would like to request a quote for the ${pkg.nameEn} package with Naqsh Events by Ahmad.`;

              return (
                <motion.article
                  key={pkg.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className={`relative rounded-2xl p-8 sm:p-9 flex flex-col justify-between transition-all ${
                    pkg.featured
                      ? 'bg-[#30251C] text-[#FFFDF8] border-2 border-[#C9A45C] shadow-[0_28px_70px_rgba(48,37,28,0.2)]'
                      : 'bg-[#F8F1E5] text-[#30251C] border border-[#C9A45C]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-xs font-medium tracking-[0.22em] uppercase ${
                          pkg.featured ? 'text-[#D9BD83]' : 'text-[#A77B36]'
                        }`}
                      >
                        {pkg.featured ? pkgT.featuredTag : `0${idx + 1}`}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-medium">{name}</h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        pkg.featured ? 'text-[#F8F1E5]/82' : 'text-[#30251C]/75'
                      }`}
                    >
                      {subtitle}
                    </p>

                    {/* Price displayed ONLY if owner configures a verified price */}
                    {pkg.price && pkg.price.trim() !== '' && (
                      <p className="mt-5 font-display text-3xl font-semibold text-[#C9A45C] tabular-nums">
                        {pkg.price}
                      </p>
                    )}

                    <div
                      className={`h-px my-6 ${
                        pkg.featured ? 'bg-[#D9BD83]/25' : 'bg-[#C9A45C]/30'
                      }`}
                      aria-hidden="true"
                    />

                    <ul className="space-y-3.5">
                      {features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3 text-sm leading-relaxed">
                          <Check
                            className={`w-4 h-4 mt-1 shrink-0 ${
                              pkg.featured ? 'text-[#D9BD83]' : 'text-[#A77B36]'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={pkg.featured ? 'text-[#F8F1E5]/92' : 'text-[#30251C]/88'}
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6">
                    <a
                      href={buildWhatsAppUrl(pkgMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick(`package_${pkg.id}`, pkgMessage)}
                      className={`w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors ${
                        pkg.featured
                          ? 'bg-[#C9A45C] hover:bg-[#D9BD83] text-[#30251C]'
                          : 'btn-gold-wipe bg-[#30251C] text-[#FFFDF8] border border-[#C9A45C]/50'
                      }`}
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{pkgT.cta}</span>
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
