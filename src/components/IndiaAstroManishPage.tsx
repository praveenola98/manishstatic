import { FormEvent, useEffect, useState } from 'react';

/**
 * Easy VS Code edit config for /india-astro-manish
 * - To replace the portrait image without editing code, overwrite:
 *     public/talk-assets/astro-manish.jpeg
 * - Change whatsappNumber (with country code, digits only) or displayPhone anytime.
 */
export const INDIA_PAGE_CONFIG = {
  whatsappNumber: '919001449259',
  displayPhone: '+91-9001449259',
  brandName: 'Astro Manish',
  subtitle: 'Love • Relationship • Husband Wife',
  portraitImage: '/talk-assets/astro-manish.jpeg',
  problemOptions: [
    { value: 'Love Problem', label: 'Love Problem' },
    { value: 'Want Ex Back', label: 'Want Your Ex Back' },
    { value: 'Relationship Issues', label: 'Relationship Issues' },
    { value: 'Want my Boyfriend Back', label: 'Want my Boyfriend Back' },
    { value: 'Want my Girlfriend Back', label: 'Want my Girlfriend Back' },
    { value: 'Husband wife Problem', label: 'Husband wife Problem' },
    { value: 'Love breakup problems', label: 'Love breakup problems' },
    { value: 'Extra Marital Affairs', label: 'Extra Marital Affairs' },
  ],
};

function buildWhatsAppUrl(name: string, dob: string, problem: string): string {
  const message = [
    'Namaskar Pandit Ji,',
    'I would like to book my FREE consultation.',
    '',
    `Full Name: ${name}`,
    `Date of Birth: ${dob}`,
    `Problem: ${problem}`,
  ].join('\n');

  return `https://wa.me/${INDIA_PAGE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function SubmitStarIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="11"
      height="14"
      viewBox="0 0 10.74 13.387"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M10.608 6.877a8.066 8.066 0 0 1-3.345-1.454c-1-.939-1.519-3.711-1.786-5.281a.172.172 0 0 0-.339 0c-.236 1.61-.756 4.518-1.9 5.508a7.393 7.393 0 0 1-3.1 1.249.171.171 0 0 0 0 .335 7.437 7.437 0 0 1 3.454 1.628c.856.876 1.3 3.033 1.523 4.378a.172.172 0 0 0 .339 0c.207-1.34.622-3.495 1.465-4.373a7.487 7.487 0 0 1 3.689-1.655.171.171 0 0 0 0-.335Z" />
    </svg>
  );
}

function FallbackEmblem({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M32 4c2.8 8.2 7.5 14 14.5 17.5C39.5 25 34.8 30.8 32 39c-2.8-8.2-7.5-14-14.5-17.5C24.5 18 29.2 12.2 32 4Z" />
      <circle cx="32" cy="21.5" r="4.2" fill="#FFF8DC" />
      <path d="M22 44h20c2.2 0 4 1.8 4 4v2H18v-2c0-2.2 1.8-4 4-4Z" />
      <path d="M29 33h6v12h-6z" />
      <path d="M14 54h36v4H14z" />
    </svg>
  );
}

export function IndiaAstroManishPage() {
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  const [problem, setProblem] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'India Astro Manish — Manish Astrology';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedDob = dob.trim();
    const trimmedProblem = problem.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!trimmedDob) {
      setError('Please enter your date of birth (DD-MM-YYYY).');
      return;
    }
    if (!trimmedProblem) {
      setError('Please select the problem you are facing.');
      return;
    }

    setError(null);
    const whatsappUrl = buildWhatsAppUrl(trimmedName, trimmedDob, trimmedProblem);
    setSubmittedUrl(whatsappUrl);

    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = whatsappUrl;
    }
  };

  return (
    <div className="india-page min-h-[100dvh] w-full flex items-center justify-center px-3 py-8 sm:px-6 sm:py-10 overflow-x-clip">
      <main className="relative z-10 w-full max-w-[560px]">
        <section
          aria-label="Book Your Free Consultation"
          className="india-form-card w-full p-5 sm:p-8"
        >
          {/* Top Portrait + Brand Lockup */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
            <div className="shrink-0">
              <div className="w-[140px] h-[140px] sm:w-[168px] sm:h-[168px] rounded-full bg-white p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)] overflow-hidden flex items-center justify-center">
                {!portraitFailed ? (
                  <img
                    src={INDIA_PAGE_CONFIG.portraitImage}
                    alt="Astro Manish — Love & Relationship Vedic Astrologer"
                    width={168}
                    height={168}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full rounded-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-gradient-to-b from-[#510900] to-[#1a0500] flex flex-col items-center justify-center text-[#ffd54f]">
                    <FallbackEmblem className="w-14 h-14" />
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1 text-center sm:text-right min-w-0">
              <h1 className="text-[32px] sm:text-[38px] font-semibold uppercase leading-[1.08] tracking-tight text-white">
                {INDIA_PAGE_CONFIG.brandName}
              </h1>
              <p className="mt-2 inline-block bg-[#ffaa00] text-black text-[13px] sm:text-[14px] font-medium px-2.5 py-1.5 leading-snug">
                {INDIA_PAGE_CONFIG.subtitle}
              </p>
            </div>
          </div>

          {/* Consultation Headline */}
          <p className="mt-6 sm:mt-7 mb-4 text-center text-[19px] sm:text-[26px] font-semibold uppercase tracking-wide text-white leading-snug">
            Book Your{' '}
            <em className="india-free-float not-italic inline-block text-[#ffab00]">FREE</em>{' '}
            Consultation
          </p>

          {/* Lead Consultation Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-4">
            <div>
              <label
                htmlFor="india-input-name"
                className="block text-left text-[14px] font-semibold text-[#ffa600] pb-1.5 capitalize"
              >
                Full Name *
              </label>
              <input
                id="india-input-name"
                name="fname"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (error) setError(null);
                  if (submittedUrl) setSubmittedUrl(null);
                }}
                placeholder="Enter your full name"
                className="india-field w-full h-[46px] sm:h-[48px] px-3.5 text-[15px] text-black bg-white placeholder:text-neutral-500 border-0 focus-visible:outline-2 focus-visible:outline-[#ffce40] focus-visible:outline-offset-1"
              />
            </div>

            <div>
              <label
                htmlFor="india-input-dob"
                className="block text-left text-[14px] font-semibold text-[#ffa600] pb-1.5"
              >
                Date of Birth *
              </label>
              <input
                id="india-input-dob"
                name="dob"
                type="text"
                inputMode="numeric"
                required
                aria-label="Date of Birth"
                value={dob}
                onChange={(e) => {
                  setDob(e.target.value);
                  if (error) setError(null);
                  if (submittedUrl) setSubmittedUrl(null);
                }}
                placeholder="DD-MM-YYYY"
                className="india-field w-full h-[46px] sm:h-[48px] px-3.5 text-[15px] text-black bg-white placeholder:text-neutral-700 border-0 focus-visible:outline-2 focus-visible:outline-[#ffce40] focus-visible:outline-offset-1"
              />
            </div>

            <div>
              <label htmlFor="india-select-problem" className="sr-only">
                What Problem Are You Facing?
              </label>
              <select
                id="india-select-problem"
                name="problem"
                required
                value={problem}
                onChange={(e) => {
                  setProblem(e.target.value);
                  if (error) setError(null);
                  if (submittedUrl) setSubmittedUrl(null);
                }}
                className="india-field w-full h-[46px] sm:h-[48px] px-3.5 text-[15px] text-black bg-white border-0 focus-visible:outline-2 focus-visible:outline-[#ffce40] focus-visible:outline-offset-1"
              >
                <option value="" disabled>
                  What Problem Are You Facing?
                </option>
                {INDIA_PAGE_CONFIG.problemOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <p
                role="alert"
                className="text-center text-[14px] font-medium text-[#ffd54f] pt-0.5"
              >
                {error}
              </p>
            )}

            <div className="pt-3 sm:pt-4 flex justify-center">
              <button
                type="submit"
                name="submit"
                className="india-submit-btn w-[90%] min-h-[48px] px-5 py-2.5 inline-flex items-center justify-center gap-2.5 text-[18px] font-medium uppercase tracking-wide text-black cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
              >
                <SubmitStarIcon className="w-3.5 h-4 shrink-0" />
                <span>Submit</span>
              </button>
            </div>
          </form>

          {/* Direct WhatsApp continuation link shown after submit (helpful if popup blocker pauses redirect) */}
          {submittedUrl && (
            <div className="mt-4 pt-3 border-t border-[#ffaa00]/25 text-center">
              <p className="text-[13px] text-white/85">
                Opening WhatsApp for {INDIA_PAGE_CONFIG.displayPhone}…
              </p>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2 text-[14px] font-semibold text-[#ffce40] underline underline-offset-4 hover:text-white transition-colors"
              >
                Open WhatsApp Chat Now
              </a>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
