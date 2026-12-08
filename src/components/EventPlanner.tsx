import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Users,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { Language, TRANSLATIONS } from '../data/translations';
import { LuxuryImage } from './LuxuryImage';
import { buildWhatsAppUrl, downloadEventIcs, trackWhatsAppClick } from '../utils/whatsapp';

interface EventPlannerProps {
  lang: Language;
  onNotify: (msg: string) => void;
}

function getDefaultDateIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function EventPlanner({ lang, onNotify }: EventPlannerProps) {
  const t = TRANSLATIONS[lang].planner;
  const stylesList = TRANSLATIONS[lang].styles.items;

  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState(false);

  const [eventTypeIdx, setEventTypeIdx] = useState<number>(0);
  const [selectedDate, setSelectedDate] = useState<string>(getDefaultDateIso);
  const [guestCountIdx, setGuestCountIdx] = useState<number>(1);
  const [designMoodIdx, setDesignMoodIdx] = useState<number>(0);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const eventType = t.steps.typeOptions[eventTypeIdx] ?? t.steps.typeOptions[0];
  const guestCount = t.steps.guestOptions[guestCountIdx] ?? t.steps.guestOptions[0];
  const designMood = stylesList[designMoodIdx]?.name ?? stylesList[0].name;

  // Interactive monthly calendar state
  const initialDateObj = new Date(`${selectedDate}T00:00:00`);
  const [calMonth, setCalMonth] = useState(initialDateObj.getMonth());
  const [calYear, setCalYear] = useState(initialDateObj.getFullYear());

  const todayIso = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')}`;
  }, []);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const totalDays = new Date(calYear, calMonth + 1, 0).getDate();
    const cells: Array<{ day: number | null; iso: string }> = [];
    for (let i = 0; i < firstDay; i++) {
      cells.push({ day: null, iso: '' });
    }
    for (let d = 1; d <= totalDays; d++) {
      const iso = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(
        2,
        '0'
      )}`;
      cells.push({ day: d, iso });
    }
    return cells;
  }, [calMonth, calYear]);

  const monthLabel = useMemo(() => {
    return new Intl.DateTimeFormat(lang === 'ur' ? 'ur-PK' : 'en-US', {
      month: 'long',
      year: 'numeric',
    }).format(new Date(calYear, calMonth, 1));
  }, [calMonth, calYear, lang]);

  const formattedSelectedDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(lang === 'ur' ? 'ur-PK' : 'en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(new Date(`${selectedDate}T00:00:00`));
    } catch {
      return selectedDate;
    }
  }, [selectedDate, lang]);

  const generatedWhatsAppMessage = useMemo(() => {
    return [
      `Assalam-o-Alaikum ${BUSINESS_CONFIG.brandName}!`,
      `I have created an event brief on your website:`,
      `• Event Type: ${eventType}`,
      `• Preferred Date: ${formattedSelectedDate} (${selectedDate})`,
      `• Estimated Guests: ${guestCount}`,
      `• Design Mood: ${designMood}`,
      `• Host Name: ${fullName.trim()}`,
      `• Phone: ${phone.trim()}`,
      notes.trim() ? `• Additional Requirements: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }, [eventType, formattedSelectedDate, selectedDate, guestCount, designMood, fullName, phone, notes]);

  const handleNext = () => {
    setErrorMsg('');
    if (step < 5) {
      setStep((s) => s + 1);
      return;
    }
    if (!fullName.trim() || phone.trim().length < 7) {
      setErrorMsg(t.steps.validationError);
      return;
    }
    setCompleted(true);
  };

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const handleSaveIcs = () => {
    downloadEventIcs({
      eventType,
      eventDate: selectedDate,
      guestCount,
      designMood,
      clientName: fullName.trim(),
    });
    onNotify(lang === 'ur' ? 'تاریخ کیلنڈر فائل ڈاؤن لوڈ ہو گئی' : 'Save the Date (.ics) downloaded');
  };

  const progressPercent = completed ? 100 : (step / 5) * 100;

  return (
    <section id="planner" className="py-20 lg:py-28 bg-[#FFFDF8] border-t border-[#C9A45C]/25">
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-14">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#A77B36]" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-[#A77B36]">
              {t.eyebrow}
            </span>
            <span className="w-8 h-px bg-[#A77B36]" aria-hidden="true" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#30251C]">
            {t.heading}
          </h2>
          <p className="mt-4 text-base text-[#30251C]/75 leading-relaxed">
            {t.subheading}
          </p>
        </div>

        {/* Inline Interactive Planner Card */}
        <div className="rounded-2xl bg-[#F8F1E5] border border-[#C9A45C]/45 shadow-[0_24px_60px_rgba(48,37,28,0.08)] overflow-hidden">
          {/* Progress Header */}
          <div className="px-6 sm:px-10 pt-6 pb-5 bg-[#FFFDF8] border-b border-[#C9A45C]/25">
            <div className="flex items-center justify-between text-xs font-medium tracking-wider uppercase text-[#A77B36] mb-3">
              <span>
                {t.stepLabel} {completed ? 5 : step} {t.ofLabel} 5
              </span>
              <span className="tabular-nums">{Math.round(progressPercent)}%</span>
            </div>
            <div className="h-1.5 w-full bg-[#E8DCC8] rounded-full overflow-hidden">
              <motion.div
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-gradient-to-r from-[#A77B36] via-[#C9A45C] to-[#D9BD83]"
              />
            </div>
          </div>

          {/* Step Body */}
          <div className="p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {!completed ? (
                <motion.div
                  key={`step-${step}`}
                  initial={{ opacity: 0, x: lang === 'ur' ? -16 : 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: lang === 'ur' ? 16 : -16 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* STEP 1: Event Type */}
                  {step === 1 && (
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#30251C] mb-6">
                        {t.steps.typeTitle}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                        {t.steps.typeOptions.map((option, idx) => {
                          const active = eventTypeIdx === idx;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setEventTypeIdx(idx)}
                              className={`p-4 rounded-xl border text-start transition-all cursor-pointer flex items-center justify-between gap-3 ${
                                active
                                  ? 'bg-[#30251C] text-[#FFFDF8] border-[#C9A45C] shadow-md'
                                  : 'bg-[#FFFDF8] text-[#30251C] border-[#C9A45C]/30 hover:border-[#A77B36]'
                              }`}
                            >
                              <span className="font-medium text-sm">{option}</span>
                              <span
                                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                                  active
                                    ? 'bg-[#C9A45C] border-[#C9A45C] text-[#30251C]'
                                    : 'border-[#C9A45C]/50'
                                }`}
                              >
                                {active && <Check className="w-3 h-3" aria-hidden="true" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* STEP 2: Interactive Calendar Date Picker */}
                  {step === 2 && (
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#30251C]">
                        {t.steps.dateTitle}
                      </h3>
                      <p className="text-sm text-[#30251C]/70 mt-1 mb-6">{t.steps.dateHint}</p>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                        <div className="md:col-span-7 bg-[#FFFDF8] border border-[#C9A45C]/35 rounded-xl p-5">
                          <div className="flex items-center justify-between mb-4">
                            <button
                              type="button"
                              onClick={handlePrevMonth}
                              aria-label="Previous month"
                              className="w-9 h-9 rounded-md border border-[#C9A45C]/35 flex items-center justify-center text-[#30251C] hover:bg-[#F8F1E5] cursor-pointer"
                            >
                              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <span className="font-display text-xl font-semibold text-[#30251C]">
                              {monthLabel}
                            </span>
                            <button
                              type="button"
                              onClick={handleNextMonth}
                              aria-label="Next month"
                              className="w-9 h-9 rounded-md border border-[#C9A45C]/35 flex items-center justify-center text-[#30251C] hover:bg-[#F8F1E5] cursor-pointer"
                            >
                              <ChevronRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium uppercase tracking-wider text-[#A77B36] mb-2">
                            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                              <span key={d} className="py-1">
                                {d}
                              </span>
                            ))}
                          </div>

                          <div className="grid grid-cols-7 gap-1.5">
                            {calendarDays.map((cell, i) => {
                              if (!cell.day) {
                                return <span key={`empty-${i}`} />;
                              }
                              const isPast = cell.iso < todayIso;
                              const isSelected = cell.iso === selectedDate;
                              return (
                                <button
                                  key={cell.iso}
                                  type="button"
                                  disabled={isPast}
                                  onClick={() => setSelectedDate(cell.iso)}
                                  className={`h-10 rounded-lg text-sm font-medium tabular-nums transition-all cursor-pointer ${
                                    isSelected
                                      ? 'bg-[#30251C] text-[#D9BD83] border border-[#C9A45C] shadow-sm'
                                      : isPast
                                        ? 'text-[#30251C]/25 cursor-not-allowed'
                                        : 'text-[#30251C] hover:bg-[#E8DCC8]/70'
                                  }`}
                                >
                                  {cell.day}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="md:col-span-5 bg-[#FFFDF8] border border-[#C9A45C]/35 rounded-xl p-5 space-y-4">
                          <div className="flex items-center gap-2.5 text-[#A77B36]">
                            <Calendar className="w-5 h-5" aria-hidden="true" />
                            <span className="text-xs font-semibold uppercase tracking-wider">
                              {t.summaryLabels.date}
                            </span>
                          </div>
                          <p className="font-display text-2xl font-semibold text-[#30251C]">
                            {formattedSelectedDate}
                          </p>
                          <label className="block text-xs text-[#30251C]/70">
                            <span className="block mb-1.5">Direct Date Input</span>
                            <input
                              type="date"
                              min={todayIso}
                              value={selectedDate}
                              onChange={(e) => {
                                if (e.target.value) {
                                  setSelectedDate(e.target.value);
                                  const dt = new Date(`${e.target.value}T00:00:00`);
                                  if (!Number.isNaN(dt.getTime())) {
                                    setCalMonth(dt.getMonth());
                                    setCalYear(dt.getFullYear());
                                  }
                                }
                              }}
                              className="w-full px-3 py-2.5 rounded-md border border-[#C9A45C]/45 bg-[#F8F1E5] text-sm text-[#30251C] tabular-nums focus:outline-2 focus:outline-[#A77B36]"
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: Approximate Guest Count */}
                  {step === 3 && (
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#30251C] mb-6">
                        {t.steps.guestsTitle}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {t.steps.guestOptions.map((opt, idx) => {
                          const active = guestCountIdx === idx;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setGuestCountIdx(idx)}
                              className={`p-5 rounded-xl border text-start transition-all cursor-pointer flex items-center gap-4 ${
                                active
                                  ? 'bg-[#30251C] text-[#FFFDF8] border-[#C9A45C] shadow-md'
                                  : 'bg-[#FFFDF8] text-[#30251C] border-[#C9A45C]/30 hover:border-[#A77B36]'
                              }`}
                            >
                              <Users
                                className={`w-5 h-5 shrink-0 ${
                                  active ? 'text-[#D9BD83]' : 'text-[#A77B36]'
                                }`}
                                aria-hidden="true"
                              />
                              <span className="font-medium text-sm sm:text-base">{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* STEP 4: Design Mood Visual Cards */}
                  {step === 4 && (
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#30251C] mb-6">
                        {t.steps.moodTitle}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {stylesList.map((styleOpt, idx) => {
                          const active = designMoodIdx === idx;
                          return (
                            <button
                              key={styleOpt.id}
                              type="button"
                              onClick={() => setDesignMoodIdx(idx)}
                              className={`group rounded-xl overflow-hidden border text-start transition-all cursor-pointer flex flex-col ${
                                active
                                  ? 'border-[#A77B36] ring-2 ring-[#C9A45C] bg-[#30251C] text-[#FFFDF8]'
                                  : 'border-[#C9A45C]/35 bg-[#FFFDF8] text-[#30251C] hover:border-[#A77B36]'
                              }`}
                            >
                              <LuxuryImage
                                src={BUSINESS_CONFIG.images[styleOpt.imageKey]}
                                alt={styleOpt.name}
                                aspectRatioClass="aspect-[4/3]"
                                className="w-full"
                              />
                              <div className="p-4 flex items-center justify-between gap-2">
                                <span className="font-display text-lg font-semibold">
                                  {styleOpt.name}
                                </span>
                                {active && (
                                  <Check className="w-4 h-4 text-[#D9BD83] shrink-0" aria-hidden="true" />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* STEP 5: Host Details */}
                  {step === 5 && (
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#30251C] mb-6">
                        {t.steps.detailsTitle}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="planner-name"
                            className="block text-xs font-semibold uppercase tracking-wider text-[#30251C]/80 mb-2"
                          >
                            {t.steps.nameLabel} *
                          </label>
                          <input
                            id="planner-name"
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder={t.steps.namePlaceholder}
                            className="w-full px-4 py-3 rounded-lg bg-[#FFFDF8] border border-[#C9A45C]/45 text-sm text-[#30251C] focus:outline-2 focus:outline-[#A77B36]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="planner-phone"
                            className="block text-xs font-semibold uppercase tracking-wider text-[#30251C]/80 mb-2"
                          >
                            {t.steps.phoneLabel} *
                          </label>
                          <input
                            id="planner-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder={t.steps.phonePlaceholder}
                            className="w-full px-4 py-3 rounded-lg bg-[#FFFDF8] border border-[#C9A45C]/45 text-sm text-[#30251C] tabular-nums focus:outline-2 focus:outline-[#A77B36]"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="planner-notes"
                            className="block text-xs font-semibold uppercase tracking-wider text-[#30251C]/80 mb-2"
                          >
                            {t.steps.notesLabel}
                          </label>
                          <textarea
                            id="planner-notes"
                            rows={3}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder={t.steps.notesPlaceholder}
                            className="w-full px-4 py-3 rounded-lg bg-[#FFFDF8] border border-[#C9A45C]/45 text-sm text-[#30251C] focus:outline-2 focus:outline-[#A77B36]"
                          />
                        </div>
                      </div>

                      {errorMsg && (
                        <p role="alert" className="mt-4 text-sm font-medium text-[#8B3A2B]">
                          {errorMsg}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Footer Controls */}
                  <div className="mt-8 pt-6 border-t border-[#C9A45C]/25 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg('');
                        setStep((s) => Math.max(1, s - 1));
                      }}
                      disabled={step === 1}
                      className={`px-5 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider border transition-colors ${
                        step === 1
                          ? 'border-[#C9A45C]/20 text-[#30251C]/30 cursor-not-allowed'
                          : 'border-[#C9A45C]/50 text-[#30251C] hover:bg-[#FFFDF8] cursor-pointer'
                      }`}
                    >
                      {t.back}
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="btn-gold-wipe px-7 py-3 rounded-md bg-[#30251C] text-[#FFFDF8] text-xs font-semibold uppercase tracking-wider border border-[#C9A45C]/50 cursor-pointer"
                    >
                      {t.next}
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Completion Brief & WhatsApp + ICS Actions */
                <motion.div
                  key="planner-complete"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-display text-3xl font-medium text-[#30251C]">
                      {t.completeTitle}
                    </h3>
                    <p className="text-sm text-[#30251C]/75 mt-1">{t.completeSubtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-[#FFFDF8] p-5 rounded-xl border border-[#C9A45C]/35">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#A77B36]">
                        {t.summaryLabels.eventType}
                      </span>
                      <p className="font-medium text-sm text-[#30251C] mt-1">{eventType}</p>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#A77B36]">
                        {t.summaryLabels.date}
                      </span>
                      <p className="font-medium text-sm text-[#30251C] mt-1">
                        {formattedSelectedDate}
                      </p>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#A77B36]">
                        {t.summaryLabels.guests}
                      </span>
                      <p className="font-medium text-sm text-[#30251C] mt-1">{guestCount}</p>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#A77B36]">
                        {t.summaryLabels.mood}
                      </span>
                      <p className="font-medium text-sm text-[#30251C] mt-1">{designMood}</p>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#A77B36]">
                        {t.summaryLabels.client}
                      </span>
                      <p className="font-medium text-sm text-[#30251C] mt-1">
                        {fullName} · {phone}
                      </p>
                    </div>
                    {notes.trim() && (
                      <div className="sm:col-span-2 lg:col-span-1">
                        <span className="text-[11px] uppercase tracking-wider text-[#A77B36]">
                          {t.summaryLabels.notes}
                        </span>
                        <p className="text-sm text-[#30251C]/85 mt-1">{notes}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <a
                      href={buildWhatsAppUrl(generatedWhatsAppMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick('interactive_planner_submit', generatedWhatsAppMessage)
                      }
                      className="btn-gold-wipe inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#30251C] text-[#FFFDF8] text-xs font-semibold tracking-wider uppercase rounded-md border border-[#C9A45C]/50"
                    >
                      <MessageCircle className="w-4 h-4 text-[#D9BD83]" aria-hidden="true" />
                      <span>{t.sendWhatsapp}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleSaveIcs}
                      className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#FFFDF8] hover:bg-[#E8DCC8]/60 text-[#30251C] border border-[#C9A45C]/55 text-xs font-semibold tracking-wider uppercase rounded-md transition-colors cursor-pointer"
                    >
                      <CalendarPlus className="w-4 h-4 text-[#A77B36]" aria-hidden="true" />
                      <span>{t.saveDate}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCompleted(false)}
                      className="px-4 py-3 text-xs font-medium text-[#A77B36] hover:text-[#30251C] underline underline-offset-4 cursor-pointer"
                    >
                      {t.editPlan}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
