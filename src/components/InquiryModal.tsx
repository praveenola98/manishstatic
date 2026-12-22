import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Lock, Mail, MessageCircle, Phone, X } from 'lucide-react';
import type { InquiryPayload, Language, PackageItem, ServiceItem } from '../types/cms';
import { pickLocalized, validateInquiryPayload } from '../utils/cmsValidation';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  services: ServiceItem[];
  packages: PackageItem[];
  urgentPackageTitle: string;
  contactPhone: string;
  whatsappNumber: string;
  contactEmail: string;
  formEndpoint?: string;
  initialTopic?: string;
  initialFormat?: string;
}

const TIME_SLOTS = [
  { hi: 'सुबह (10:00 AM – 1:00 PM IST)', en: 'Morning (10:00 AM – 1:00 PM IST)' },
  { hi: 'दोपहर (2:00 PM – 5:00 PM IST)', en: 'Afternoon (2:00 PM – 5:00 PM IST)' },
  { hi: 'शाम (5:30 PM – 8:30 PM IST)', en: 'Evening (5:30 PM – 8:30 PM IST)' },
];

export function InquiryModal({
  isOpen,
  onClose,
  language,
  services,
  packages,
  urgentPackageTitle,
  contactPhone,
  whatsappNumber,
  contactEmail,
  formEndpoint,
  initialTopic = '',
  initialFormat = '',
}: InquiryModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState<InquiryPayload>({
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    dateOfBirth: '',
    timeOfBirth: '',
    placeOfBirth: '',
    approximateBirthTime: false,
    consultationTopic: initialTopic,
    preferredFormat: initialFormat,
    preferredDate: '',
    preferredTime: '',
    detailedQuestion: '',
    consentAccepted: false,
    language,
  });

  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setSubmittedId(null);
    setServerError(null);
    setFieldErrors({});
    setForm((prev) => ({
      ...prev,
      consultationTopic: initialTopic || prev.consultationTopic,
      preferredFormat: initialFormat || prev.preferredFormat,
      language,
    }));

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, initialTopic, initialFormat, language]);

  if (!isOpen) return null;

  const isHi = language === 'hi';
  const topicOptions = services.map((s) => pickLocalized(s.title, language));
  const formatOptions = [
    ...packages.map((p) => pickLocalized(p.title, language)),
    urgentPackageTitle,
  ];

  const validateStep = (targetStep: 1 | 2 | 3): boolean => {
    const errs: Record<string, string> = {};
    if (targetStep === 1) {
      if (form.fullName.trim().length < 2) {
        errs.fullName = isHi ? 'कृपया अपना पूरा नाम लिखें।' : 'Please enter your full name.';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        errs.email = isHi ? 'कृपया सही ईमेल पता लिखें।' : 'Please enter a valid email address.';
      }
      if (form.phone.replace(/\D/g, '').length < 8) {
        errs.phone = isHi ? 'कृपया मान्य फ़ोन नंबर लिखें।' : 'Please enter a valid phone number.';
      }
      if (form.whatsapp.replace(/\D/g, '').length < 8) {
        errs.whatsapp = isHi
          ? 'कृपया मान्य व्हाट्सएप नंबर लिखें।'
          : 'Please enter a valid WhatsApp number.';
      }
      if (!form.consultationTopic) {
        errs.consultationTopic = isHi
          ? 'कृपया परामर्श का विषय चुनें।'
          : 'Please choose a consultation topic.';
      }
    } else if (targetStep === 2) {
      if (!form.dateOfBirth) {
        errs.dateOfBirth = isHi ? 'कृपया जन्म तिथि चुनें।' : 'Please provide your date of birth.';
      }
      if (!form.approximateBirthTime && !form.timeOfBirth.trim()) {
        errs.timeOfBirth = isHi
          ? 'जन्म समय लिखें या अनुमानित विकल्प चुनें।'
          : 'Provide birth time or select approximate time.';
      }
      if (form.placeOfBirth.trim().length < 2) {
        errs.placeOfBirth = isHi ? 'कृपया जन्म स्थान लिखें।' : 'Please enter your place of birth.';
      }
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleContinue = () => {
    if (step === 1 && validateStep(1)) {
      setStep(2);
    } else if (step === 2 && validateStep(2)) {
      setStep(3);
    }
  };

  const cleanPhoneHref = `tel:${contactPhone.replace(/\s+/g, '')}`;
  const cleanWaDigits = whatsappNumber.replace(/\D/g, '');
  const buildFormattedSummary = () =>
    [
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `WhatsApp: ${form.whatsapp}`,
      `Date of Birth: ${form.dateOfBirth}`,
      `Time of Birth: ${form.approximateBirthTime ? 'Approximate' : form.timeOfBirth}`,
      `Place of Birth: ${form.placeOfBirth}`,
      `Topic: ${form.consultationTopic}`,
      `Preferred Format: ${form.preferredFormat}`,
      `Preferred Date & Time: ${form.preferredDate} (${form.preferredTime})`,
      `Question: ${form.detailedQuestion}`,
    ].join('\n');

  const whatsappQuickHref = `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(
    form.fullName
      ? `Namaste Manish Astrology, I would like to book a consultation.\n\n${buildFormattedSummary()}`
      : 'Namaste Manish Astrology, I would like to inquire about a consultation.'
  )}`;

  const mailtoFallbackHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    `Consultation Inquiry from ${form.fullName || 'Website Visitor'}`
  )}&body=${encodeURIComponent(buildFormattedSummary())}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const fullValidation = validateInquiryPayload({ ...form, language });
    if (!fullValidation.valid) {
      setFieldErrors(fullValidation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    const refId = `MA-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const usingCustomEndpoint = Boolean(
      formEndpoint && formEndpoint.trim().startsWith('https://')
    );
    const payload: Record<string, string> = {
      _subject: `New Consultation Inquiry from ${form.fullName.trim()} (${refId})`,
      _replyto: form.email.trim(),
      ...(usingCustomEndpoint ? {} : { _template: 'table', _captcha: 'false' }),
      reference_id: refId,
      full_name: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      whatsapp: form.whatsapp.trim(),
      date_of_birth: form.dateOfBirth,
      time_of_birth: form.approximateBirthTime ? 'Approximate' : form.timeOfBirth,
      place_of_birth: form.placeOfBirth.trim(),
      consultation_topic: form.consultationTopic,
      preferred_format: form.preferredFormat,
      preferred_date: form.preferredDate,
      preferred_time: form.preferredTime,
      detailed_question: form.detailedQuestion.trim(),
      language: language === 'hi' ? 'Hindi' : 'English',
    };

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const endpoint = usingCustomEndpoint
        ? formEndpoint!.trim()
        : `https://formsubmit.co/ajax/${encodeURIComponent(contactEmail)}`;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const data = await res.json().catch(() => ({} as Record<string, unknown>));
      if (!res.ok || data.success === false || data.success === 'false') {
        const apiMsg = typeof data.message === 'string' ? data.message : '';
        throw new Error(apiMsg || 'Email service returned an error');
      }
      setSubmittedId(refId);
    } catch {
      setServerError(
        isHi
          ? 'सीधे सर्वर से ईमेल अभी उपलब्ध नहीं है। कृपया नीचे दिए गए Email, WhatsApp या Call बटन से अपनी भरी हुई पूछताछ 1 क्लिक में भेजें।'
          : 'Automatic email service is currently unavailable. Please tap Email, WhatsApp, or Call below to send your filled inquiry in one click.'
      );
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  const progressPct = step === 1 ? '33%' : step === 2 ? '66%' : '100%';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-2rem)] flex flex-col rounded-2xl bg-[#FCF7EE] shadow-2xl border border-[#DFC9A6] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned Top Crimson Header */}
        <div className="shrink-0 bg-gradient-to-r from-[#5E0D16] via-[#79131E] to-[#8C1D29] px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between gap-3 text-[#FCF7EE]">
          <h2 id="inquiry-modal-title" className="font-display text-xl sm:text-2xl md:text-3xl font-medium leading-tight">
            {isHi ? 'आपका प्रश्न समय का अधिकारी है।' : 'Your question deserves time.'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={isHi ? 'पूछताछ विंडो बंद करें' : 'Close inquiry modal'}
            className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-full bg-white/15 text-[#FCF7EE] hover:text-white hover:bg-white/25 active:bg-white/30 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedId ? (
          <div className="flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#F4EAD6] border border-[#D4B46A] flex items-center justify-center text-[#79131E]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl text-[#111629]">
              {isHi ? 'आपकी पूछताछ भेज दी गई है' : 'Your Inquiry Has Been Sent'}
            </h3>
            <p className="text-sm font-medium text-[#79131E] tabular-nums">
              {isHi ? `संदर्भ संख्या: ${submittedId}` : `Reference ID: ${submittedId}`}
            </p>
            <p className="text-[#5C4735] max-w-md mx-auto text-sm leading-relaxed">
              {isHi
                ? `आपकी पूछताछ ${contactEmail} पर भेज दी गई है। महत्वपूर्ण: इससे अपॉइंटमेंट स्वतः कन्फर्म नहीं होता; हमारी टीम उपलब्धता और समय की पुष्टि हेतु आपसे संपर्क करेगी।`
                : `Your inquiry has been sent to ${contactEmail}. Important: Submitting this inquiry does not automatically confirm an appointment; our team will contact you to confirm availability and slot timing.`}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={whatsappQuickHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1E7A4C] hover:bg-[#17613C] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{isHi ? 'WhatsApp पर भेजें' : 'WhatsApp Now'}</span>
              </a>
              <a
                href={cleanPhoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#79131E] px-5 py-2.5 text-sm font-semibold text-[#79131E] hover:bg-[#79131E]/5 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{contactPhone}</span>
              </a>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#79131E] px-6 py-2.5 text-sm font-semibold text-[#FCF7EE] hover:bg-[#5E0D16] transition-colors"
            >
              {isHi ? 'वेबसाइट पर लौटें' : 'Return to Website'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain min-h-0 px-4 py-3 sm:px-6 sm:py-5 space-y-3.5 sm:space-y-5">
            {/* Step Progress */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-[#7A614B] tabular-nums">
                <span>{isHi ? `चरण 0${step} / 03` : `STEP 0${step} / 03`}</span>
                <span>{isHi ? `${progressPct} पूर्ण` : `${progressPct} COMPLETE`}</span>
              </div>
              <div className="h-1 w-full bg-[#EADBC1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#B58938] transition-all duration-300"
                  style={{ width: progressPct }}
                />
              </div>
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2 pt-0.5 text-[11px] sm:text-xs">
                {[
                  {
                    n: 1 as const,
                    short: isHi ? 'संपर्क' : 'Contact',
                    label: isHi ? 'संपर्क विवरण' : 'Contact',
                  },
                  {
                    n: 2 as const,
                    short: isHi ? 'जन्म' : 'Birth',
                    label: isHi ? 'जन्म विवरण' : 'Birth details',
                  },
                  {
                    n: 3 as const,
                    short: isHi ? 'परामर्श' : 'Details',
                    label: isHi ? 'परामर्श' : 'Consultation',
                  },
                ].map((item) => (
                  <button
                    key={item.n}
                    type="button"
                    onClick={() => {
                      if (item.n < step) setStep(item.n);
                    }}
                    className={`flex items-center gap-1.5 sm:gap-2 text-left py-0.5 ${
                      step === item.n
                        ? 'text-[#79131E] font-semibold'
                        : item.n < step
                          ? 'text-[#2A1400] cursor-pointer'
                          : 'text-[#8E7763] cursor-default'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center justify-center w-5 h-5 shrink-0 rounded-full text-[10px] sm:text-[11px] tabular-nums ${
                        step === item.n
                          ? 'bg-[#79131E] text-[#FCF7EE]'
                          : 'border border-[#D7C5A8] text-[#7A614B]'
                      }`}
                    >
                      0{item.n}
                    </span>
                    <span className="sm:hidden">{item.short}</span>
                    <span className="hidden sm:inline truncate">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-[#EADBC1] pt-3 sm:pt-4">
              {step === 1 && (
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F4EAD6] border border-[#D4B46A] text-xs font-semibold text-[#79131E] shrink-0">
                      01
                    </span>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl leading-tight text-[#111629]">
                        {isHi ? 'संपर्क विवरण' : 'Contact details'}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-[#6B5542]">
                        {isHi
                          ? 'ताकि हमारी टीम आपसे व्यक्तिगत रूप से संपर्क कर सके।'
                          : 'So the team can get back to you personally.'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
                    <div>
                      <label htmlFor="inq-fullname" className="block text-xs font-semibold text-[#2A1400] mb-1">
                        {isHi ? 'पूरा नाम *' : 'Full Name *'}
                      </label>
                      <input
                        id="inq-fullname"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder={isHi ? 'आपका पूरा नाम' : 'Your full name'}
                        className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] focus:border-[#79131E] focus:outline-none"
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1 text-xs text-[#79131E]">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-email" className="block text-xs font-semibold text-[#2A1400] mb-1">
                        {isHi ? 'ईमेल पता *' : 'Email address *'}
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] focus:border-[#79131E] focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs text-[#79131E]">{fieldErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-phone" className="block text-xs font-semibold text-[#2A1400] mb-1">
                        {isHi ? 'फ़ोन नंबर *' : 'Phone Number *'}
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] focus:border-[#79131E] focus:outline-none"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1 text-xs text-[#79131E]">{fieldErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-wa" className="block text-xs font-semibold text-[#2A1400] mb-1">
                        {isHi ? 'व्हाट्सएप नंबर *' : 'WhatsApp number *'}
                      </label>
                      <input
                        id="inq-wa"
                        type="tel"
                        value={form.whatsapp}
                        onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] focus:border-[#79131E] focus:outline-none"
                      />
                      {fieldErrors.whatsapp && (
                        <p className="mt-1 text-xs text-[#79131E]">{fieldErrors.whatsapp}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="inq-topic" className="block text-xs font-semibold text-[#2A1400] mb-1">
                        {isHi ? 'परामर्श का विषय *' : 'Consultation topic *'}
                      </label>
                      <select
                        id="inq-topic"
                        value={form.consultationTopic}
                        onChange={(e) => setForm({ ...form, consultationTopic: e.target.value })}
                        className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] focus:border-[#79131E] focus:outline-none"
                      >
                        <option value="">
                          {isHi ? 'सबसे नज़दीकी विषय चुनें' : 'Choose the closest topic'}
                        </option>
                        {topicOptions.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.consultationTopic && (
                        <p className="mt-1 text-xs text-[#79131E]">{fieldErrors.consultationTopic}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#F4EAD6] border border-[#D4B46A] text-xs font-semibold text-[#79131E] shrink-0">
                      02
                    </span>
                    <div>
                      <h3 className="font-display text-2xl text-[#111629]">
                        {isHi ? 'जन्म विवरण' : 'Birth details'}
                      </h3>
                      <p className="text-xs text-[#6B5542]">
                        {isHi
                          ? 'आपकी जन्म कुंडली के संदर्भ को समझने के लिए।'
                          : 'Used to review your birth chart context before your session.'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="inq-dob" className="block text-xs font-semibold text-[#2A1400] mb-1">
                        {isHi ? 'जन्म तिथि *' : 'Date of Birth *'}
                      </label>
                      <input
                        id="inq-dob"
                        type="date"
                        value={form.dateOfBirth}
                        onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                        className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] focus:border-[#79131E] focus:outline-none"
                      />
                      {fieldErrors.dateOfBirth && (
                        <p className="mt-1 text-xs text-[#79131E]">{fieldErrors.dateOfBirth}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-tob" className="block text-xs font-semibold text-[#2A1400] mb-1">
                        {isHi ? 'जन्म समय' : 'Time of Birth'}
                      </label>
                      <input
                        id="inq-tob"
                        type="time"
                        disabled={form.approximateBirthTime}
                        value={form.timeOfBirth}
                        onChange={(e) => setForm({ ...form, timeOfBirth: e.target.value })}
                        className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] disabled:opacity-50 focus:border-[#79131E] focus:outline-none"
                      />
                      {fieldErrors.timeOfBirth && (
                        <p className="mt-1 text-xs text-[#79131E]">{fieldErrors.timeOfBirth}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="inline-flex items-center gap-2.5 text-xs text-[#3C2816] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.approximateBirthTime}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              approximateBirthTime: e.target.checked,
                              timeOfBirth: e.target.checked ? 'Approximate' : '',
                            })
                          }
                          className="rounded border-[#C8AE86] text-[#79131E] focus:ring-[#79131E]"
                        />
                        <span>
                          {isHi
                            ? 'अनुमानित जन्म समय (यदि सटीक समय ज्ञात नहीं है)'
                            : 'Approximate birth time (I do not know my exact time)'}
                        </span>
                      </label>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="inq-pob" className="block text-xs font-semibold text-[#2A1400] mb-1">
                        {isHi ? 'जन्म स्थान (शहर, राज्य, देश) *' : 'Place of Birth (City, State, Country) *'}
                      </label>
                      <input
                        id="inq-pob"
                        type="text"
                        value={form.placeOfBirth}
                        onChange={(e) => setForm({ ...form, placeOfBirth: e.target.value })}
                        placeholder={isHi ? 'उदा. जयपुर, राजस्थान, भारत' : 'e.g., Jaipur, Rajasthan, India'}
                        className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] focus:border-[#79131E] focus:outline-none"
                      />
                      {fieldErrors.placeOfBirth && (
                        <p className="mt-1 text-xs text-[#79131E]">{fieldErrors.placeOfBirth}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#F4EAD6] border border-[#D4B46A] text-xs font-semibold text-[#79131E] shrink-0">
                      03
                    </span>
                    <div>
                      <h3 className="font-display text-2xl text-[#111629]">
                        {isHi ? 'परामर्श प्राथमिकता और प्रश्न' : 'Consultation preference & question'}
                      </h3>
                      <p className="text-xs text-[#6B5542]">
                        {isHi
                          ? 'अपना पसंदीदा माध्यम, संभावित तिथि और विस्तृत प्रश्न साझा करें।'
                          : 'Choose your preferred format, date window, and share your question.'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="inq-format" className="block text-xs font-semibold text-[#2A1400] mb-1">
                        {isHi ? 'पसंदीदा परामर्श माध्यम *' : 'Preferred Consultation Format *'}
                      </label>
                      <select
                        id="inq-format"
                        value={form.preferredFormat}
                        onChange={(e) => setForm({ ...form, preferredFormat: e.target.value })}
                        className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] focus:border-[#79131E] focus:outline-none"
                      >
                        <option value="">
                          {isHi ? 'माध्यम चुनें' : 'Select consultation format'}
                        </option>
                        {formatOptions.map((fmt) => (
                          <option key={fmt} value={fmt}>
                            {fmt}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.preferredFormat && (
                        <p className="mt-1 text-xs text-[#79131E]">{fieldErrors.preferredFormat}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-date" className="block text-xs font-semibold text-[#2A1400] mb-1">
                        {isHi ? 'पसंदीदा तिथि *' : 'Preferred Date *'}
                      </label>
                      <input
                        id="inq-date"
                        type="date"
                        value={form.preferredDate}
                        onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                        className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] focus:border-[#79131E] focus:outline-none"
                      />
                      {fieldErrors.preferredDate && (
                        <p className="mt-1 text-xs text-[#79131E]">{fieldErrors.preferredDate}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-time" className="block text-xs font-semibold text-[#2A1400] mb-1">
                        {isHi ? 'पसंदीदा समय *' : 'Preferred Time *'}
                      </label>
                      <select
                        id="inq-time"
                        value={form.preferredTime}
                        onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                        className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] focus:border-[#79131E] focus:outline-none"
                      >
                        <option value="">{isHi ? 'समय चुनें' : 'Select time window'}</option>
                        {TIME_SLOTS.map((slot) => {
                          const label = isHi ? slot.hi : slot.en;
                          return (
                            <option key={label} value={label}>
                              {label}
                            </option>
                          );
                        })}
                      </select>
                      {fieldErrors.preferredTime && (
                        <p className="mt-1 text-xs text-[#79131E]">{fieldErrors.preferredTime}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="inq-question" className="block text-xs font-semibold text-[#2A1400] mb-1">
                        {isHi ? 'विस्तृत प्रश्न *' : 'Detailed Question *'}
                      </label>
                      <textarea
                        id="inq-question"
                        rows={3}
                        value={form.detailedQuestion}
                        onChange={(e) => setForm({ ...form, detailedQuestion: e.target.value })}
                        placeholder={
                          isHi
                            ? 'अपनी वर्तमान परिस्थिति और मुख्य प्रश्न संक्षेप में लिखें...'
                            : 'Share your current situation and the main question on your mind...'
                        }
                        className="w-full rounded-lg border border-[#DECBAE] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2A1400] focus:border-[#79131E] focus:outline-none"
                      />
                      {fieldErrors.detailedQuestion && (
                        <p className="mt-1 text-xs text-[#79131E]">{fieldErrors.detailedQuestion}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="flex items-start gap-2.5 text-xs text-[#3C2816] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.consentAccepted}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setForm({ ...form, consentAccepted: checked });
                            if (checked && fieldErrors.consentAccepted) {
                              setFieldErrors((prev) => {
                                const next = { ...prev };
                                delete next.consentAccepted;
                                return next;
                              });
                            }
                          }}
                          className="mt-0.5 rounded border-[#C8AE86] text-[#79131E] focus:ring-[#79131E]"
                        />
                        <span>
                          {isHi
                            ? 'मैं समझता/समझती हूँ कि पूछताछ भेजने से अपॉइंटमेंट स्वतः कन्फर्म नहीं होता और मनीष ज्योतिष की टीम उपलब्धता व शुल्क की पुष्टि के लिए मुझसे संपर्क कर सकती है।'
                            : 'I understand that submitting this inquiry does not automatically confirm an appointment, and Manish Astrology’s team may contact me to confirm availability and pricing.'}
                        </span>
                      </label>
                      {fieldErrors.consentAccepted && (
                        <p className="mt-1 text-xs text-[#79131E]">{fieldErrors.consentAccepted}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {serverError && (
              <div className="rounded-lg bg-[#79131E]/10 border border-[#79131E]/30 px-4 py-3 space-y-2.5 text-xs font-medium text-[#79131E]">
                <p>{serverError}</p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={mailtoFallbackHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#79131E] px-3.5 py-1.5 text-white hover:bg-[#5E0D16]"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{isHi ? 'Email से भेजें' : 'Send via Email'}</span>
                  </a>
                  <a
                    href={whatsappQuickHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1E7A4C] px-3.5 py-1.5 text-white hover:bg-[#17613C]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={cleanPhoneHref}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#79131E] px-3.5 py-1.5 text-[#79131E] hover:bg-[#79131E]/5"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{contactPhone}</span>
                  </a>
                </div>
              </div>
            )}

            </div>

            {/* Pinned Action Footer */}
            <div className="shrink-0 flex flex-col items-center gap-2 sm:gap-2.5 px-4 py-2.5 sm:px-6 sm:py-3.5 border-t border-[#EADBC1] bg-[#FCF7EE]">
              <div className="flex items-center justify-center gap-2.5 sm:gap-3 w-full">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(step === 3 ? 2 : 1)}
                    className="rounded-full border border-[#D4B46A] px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium text-[#2A1400] hover:bg-[#F4EAD6] transition-colors"
                  >
                    {isHi ? 'पिछला चरण' : 'Back'}
                  </button>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleContinue}
                    className="inline-flex items-center gap-2.5 sm:gap-3 rounded-full bg-[#79131E] pl-5 pr-1.5 py-1.5 sm:pl-6 sm:pr-2 sm:py-2 text-sm sm:text-base font-display font-medium text-[#FCF7EE] hover:bg-[#5E0D16] transition-colors shadow-md"
                  >
                    <span>{isHi ? 'आगे बढ़ें' : 'Continue'}</span>
                    <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#D4B46A] text-[#2A1400]">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2.5 sm:gap-3 rounded-full bg-[#79131E] pl-5 pr-1.5 py-1.5 sm:pl-6 sm:pr-2 sm:py-2 text-sm sm:text-base font-display font-medium text-[#FCF7EE] hover:bg-[#5E0D16] disabled:opacity-60 transition-colors shadow-md"
                  >
                    <span>
                      {submitting
                        ? isHi
                          ? 'भेजा जा रहा है...'
                          : 'Submitting...'
                        : isHi
                          ? 'पूछताछ सबमिट करें'
                          : 'Submit Inquiry'}
                    </span>
                    <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#D4B46A] text-[#2A1400]">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                <a
                  href={whatsappQuickHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1E7A4C]/10 border border-[#1E7A4C]/30 px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#165E3A] hover:bg-[#1E7A4C]/15 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isHi ? 'WhatsApp करें' : 'WhatsApp'}</span>
                </a>
                <a
                  href={cleanPhoneHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#79131E]/10 border border-[#79131E]/25 px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#79131E] hover:bg-[#79131E]/15 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isHi ? `कॉल करें (${contactPhone})` : `Call ${contactPhone}`}</span>
                </a>
              </div>
              <p className="hidden sm:flex items-center gap-1.5 text-[11px] text-[#7A614B]">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {isHi
                    ? `तीनों चरण पूरे करने के बाद आपकी पूछताछ ${contactEmail} पर भेजी जाएगी।`
                    : `Your details are sent to ${contactEmail} when you finish all three steps.`}
                </span>
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
