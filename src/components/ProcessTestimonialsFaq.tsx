import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { Language, TRANSLATIONS } from '../data/translations';

interface ProcessTestimonialsFaqProps {
  lang: Language;
}

export function ProcessTestimonialsFaq({ lang }: ProcessTestimonialsFaqProps) {
  const processT = TRANSLATIONS[lang].process;
  const testiT = TRANSLATIONS[lang].testimonials;
  const faqT = TRANSLATIONS[lang].faq;

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [testiIndex, setTestiIndex] = useState(0);

  const testimonials = BUSINESS_CONFIG.testimonials;

  return (
    <>
      {/* Section 12 — Our Process */}
      <section id="process" className="py-20 lg:py-28 silk-surface border-t border-[#C9A45C]/25">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 lg:mb-16">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#A77B36]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-[#A77B36]">
                {processT.eyebrow}
              </span>
              <span className="w-8 h-px bg-[#A77B36]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#30251C] text-balance">
              {processT.heading}
            </h2>
          </div>

          <div className="relative">
            {/* Animated Champagne Gold Connecting Line (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-10 inset-x-[12%] h-px bg-[#C9A45C]/25 overflow-hidden"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full bg-gradient-to-r from-[#A77B36] via-[#C9A45C] to-[#D9BD83] origin-left"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {processT.steps.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.12 }}
                  className="text-center flex flex-col items-center"
                >
                  <div className="w-20 h-20 rounded-full bg-[#FFFDF8] border border-[#C9A45C] shadow-[0_10px_28px_rgba(48,37,28,0.08)] flex items-center justify-center mb-6">
                    <span className="font-display text-2xl font-semibold text-[#A77B36] tabular-nums">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#30251C]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#30251C]/75 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 13 — Client Testimonials (Strictly hidden until genuine feedback is configured) */}
      {testimonials.length > 0 && (
        <section
          id="testimonials"
          className="py-20 lg:py-24 bg-[#30251C] text-[#FFFDF8] border-t border-[#C9A45C]/30"
        >
          <div className="max-w-[960px] mx-auto px-5 sm:px-8 text-center">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#D9BD83]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-[#D9BD83]">
                {testiT.eyebrow}
              </span>
              <span className="w-8 h-px bg-[#D9BD83]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium mb-10">
              {testiT.heading}
            </h2>

            <div className="relative bg-[#3B2E23] border border-[#C9A45C]/35 rounded-2xl p-8 sm:p-12">
              <Quote className="w-8 h-8 text-[#D9BD83]/60 mx-auto mb-5" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonials[testiIndex].id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <blockquote className="font-editorial italic text-xl sm:text-2xl text-[#FFFDF8] leading-relaxed">
                    “{testimonials[testiIndex].quote}”
                  </blockquote>
                  <div className="mt-6 flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#D9BD83]">
                    <span>{testimonials[testiIndex].clientName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{testimonials[testiIndex].eventType}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {testimonials.length > 1 && (
                <div className="mt-8 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setTestiIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
                    }
                    className="w-10 h-10 rounded-full border border-[#D9BD83]/45 flex items-center justify-center text-[#FFFDF8] hover:bg-[#C9A45C]/20 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() => setTestiIndex((i) => (i + 1) % testimonials.length)}
                    className="w-10 h-10 rounded-full border border-[#D9BD83]/45 flex items-center justify-center text-[#FFFDF8] hover:bg-[#C9A45C]/20 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Section 14 — Frequently Asked Questions */}
      <section id="faq" className="py-20 lg:py-28 bg-[#FFFDF8] border-t border-[#C9A45C]/25">
        <div className="max-w-[900px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#A77B36]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-[#A77B36]">
                {faqT.eyebrow}
              </span>
              <span className="w-8 h-px bg-[#A77B36]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#30251C]">
              {faqT.heading}
            </h2>
          </div>

          <div className="divide-y divide-[#C9A45C]/30 border-y border-[#C9A45C]/30">
            {faqT.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-start cursor-pointer group"
                  >
                    <span className="font-display text-xl sm:text-2xl font-medium text-[#30251C] group-hover:text-[#A77B36] transition-colors">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#A77B36] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-sm sm:text-base text-[#30251C]/78 leading-relaxed max-w-3xl">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
