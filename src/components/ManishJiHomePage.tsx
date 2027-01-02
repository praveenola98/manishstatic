import { useEffect, useState } from 'react';

/**
 * Easy VS Code edit config for /manishji008
 * - Uses the portrait photo from:
 *     public/talk-assets/astro-manish.jpeg
 */
export const MANISHJI_PAGE_CONFIG = {
  brandName: 'Manish Astrology',
  brandTitle: 'Astrologer Manish Ji',
  whatsappNumber: '919521772359',
  displayPhone: '+91 95217 72359',
  whatsappMessage: 'namaste pandit ji',
  buttonLabel: 'Start Free Chat on WhatsApp',
  helperText: 'Private 1-on-1 guidance directly on WhatsApp',
  portraitImage: '/talk-assets/astro-manish.jpeg',
};

const WHATSAPP_URL = `https://wa.me/+${MANISHJI_PAGE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
  MANISHJI_PAGE_CONFIG.whatsappMessage
)}`;

const TEL_URL = `tel:+${MANISHJI_PAGE_CONFIG.whatsappNumber}`;

const GUIDANCE_AREAS = [
  {
    number: '01.',
    title: 'Love & Relationship Clarity',
    description:
      'Honest Vedic perspective on compatibility, emotional alignment, reconciliation, and important relationship turning points.',
  },
  {
    number: '02.',
    title: 'Marriage & Kundli Matching',
    description:
      'Traditional birth-chart compatibility, marriage timing, manglik assessment, and thoughtful guidance for lasting harmony.',
  },
  {
    number: '03.',
    title: 'Career, Business & Finance',
    description:
      'Dasha-based insight to help you weigh job changes, business decisions, growth phases, and financial stability.',
  },
  {
    number: '04.',
    title: 'Family & Peace of Mind',
    description:
      'Calm, practical remedies rooted in classical Jyotish tradition to navigate life transitions with steadiness.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01.',
    title: 'Open WhatsApp Chat',
    description:
      'Tap the button below to begin a direct, confidential conversation with Astrologer Manish Ji.',
  },
  {
    step: '02.',
    title: 'Share Birth Details',
    description:
      'Send your date, time, and place of birth along with the question on your mind.',
  },
  {
    step: '03.',
    title: 'Receive Personal Guidance',
    description:
      'Get clear, traditional Vedic insight tailored to your chart and current phase.',
  },
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path
        d="M16 14.5c-.3.8-1.5 1.4-2.1 1.4-.5 0-1.1-.1-2.5-.7-2.1-.9-3.5-3.1-3.6-3.2-.1-.1-.9-1.2-.9-2.3s.6-1.6.8-1.8c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .5.4l.7 1.7c.1.2.1.3 0 .5l-.4.5c-.1.1-.2.3-.1.5.1.2.6 1 1.4 1.6.9.8 1.6 1 1.8 1.1.2.1.4.1.5-.1l.5-.6c.2-.2.3-.2.5-.1l1.5.7c.2.1.4.2.4.3.1.2.1.7-.2 1.2z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function ArchOrnament() {
  return (
    <svg
      width="72"
      height="12"
      viewBox="0 0 72 12"
      fill="none"
      aria-hidden="true"
      className="text-[#D4B46A]"
    >
      <path d="M0 6H27" stroke="currentColor" strokeWidth="1" />
      <path d="M36 1L41 6L36 11L31 6L36 1Z" stroke="currentColor" strokeWidth="1" />
      <path d="M45 6H72" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function ManishJiHomePage() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${MANISHJI_PAGE_CONFIG.brandTitle} — Personal Vedic Consultation`;
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <div className="min-h-[100dvh] w-full bg-[#FCF7EE] text-[#2A1400] font-body flex flex-col selection:bg-[#D4B46A]/35 selection:text-[#2A1400]">
      {/* Minimal One-Row Header */}
      <header className="w-full border-b border-[#E5D6BC]/80 bg-[#FCF7EE]">
        <div className="mx-auto flex max-w-[1140px] items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <a
            href="/"
            className="font-display text-[22px] sm:text-[25px] font-semibold tracking-[0.01em] text-[#2A1400] hover:text-[#79131E] transition-colors whitespace-nowrap shrink-0"
          >
            {MANISHJI_PAGE_CONFIG.brandName}
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#5C4735]"
          >
            <a
              href="#guidance"
              className="hover:text-[#79131E] transition-colors whitespace-nowrap shrink-0"
            >
              Guidance
            </a>
            <a
              href="#how-it-works"
              className="hover:text-[#79131E] transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href={TEL_URL}
              className="tabular-nums hover:text-[#79131E] transition-colors whitespace-nowrap shrink-0"
            >
              {MANISHJI_PAGE_CONFIG.displayPhone}
            </a>
          </nav>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-4 py-2 text-[14px] font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      <main className="flex-1 w-full">
        {/* Hero Section */}
        <section className="mx-auto max-w-[1140px] px-5 pt-7 pb-14 sm:px-8 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            {/* Arched Portrait — top on mobile for immediate warmth & recognition, right on desktop */}
            <div className="flex justify-center lg:col-span-5 lg:order-2 lg:justify-end">
              <div className="relative w-full max-w-[230px] sm:max-w-[300px] lg:max-w-[400px] p-2 sm:p-2.5 rounded-t-[150px] sm:rounded-t-[190px] lg:rounded-t-[220px] rounded-b-[18px] border border-[#D4B46A]/80 bg-[#F4EAD6]/60 shadow-[0_24px_60px_-24px_rgba(42,20,0,0.28)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[140px] sm:rounded-t-[180px] lg:rounded-t-[210px] rounded-b-[10px] bg-[#2A1400]">
                  {!portraitFailed ? (
                    <img
                      src={MANISHJI_PAGE_CONFIG.portraitImage}
                      alt="Astrologer Manish Ji greeting with folded hands"
                      width={720}
                      height={964}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#3A1E08] to-[#1E0E02] px-6 text-center text-[#FCF7EE]">
                      <span className="font-display text-3xl font-semibold tracking-wide">
                        {MANISHJI_PAGE_CONFIG.brandTitle}
                      </span>
                      <span className="mt-2 text-sm text-[#D4B46A]">
                        Vedic Astrology Consultation
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Editorial Proposition & Primary WhatsApp Action */}
            <div className="flex flex-col items-center text-center lg:col-span-7 lg:order-1 lg:items-start lg:text-left">
              <p className="text-[13px] sm:text-[14px] font-medium tracking-[0.04em] text-[#79131E]">
                Vedic Astrology <span aria-hidden="true" className="mx-1.5 text-[#D4B46A]">·</span> Direct Consultation
              </p>

              <h1
                className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4.15rem)] font-semibold leading-[1.06] tracking-[-0.01em] text-[#2A1400]"
                style={{ textWrap: 'balance' }}
              >
                {MANISHJI_PAGE_CONFIG.brandTitle}
              </h1>

              <div className="mt-4 flex justify-center lg:justify-start">
                <ArchOrnament />
              </div>

              <p className="mt-5 max-w-[46ch] text-[16px] sm:text-[18px] leading-[1.65] text-[#5C4735]">
                Personal birth-chart guidance for love, marriage, career, and
                important family decisions. Speak directly and confidentially on
                WhatsApp for thoughtful, traditional insight.
              </p>

              <div className="mt-7 flex w-full max-w-[420px] flex-col items-center gap-3 lg:items-start">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#15803D] px-8 py-3.5 text-[16px] sm:text-[17px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(21,128,61,0.55)] hover:bg-[#166534] active:translate-y-[1px] transition-[background-color,transform] duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>{MANISHJI_PAGE_CONFIG.buttonLabel}</span>
                </a>

                <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px] sm:text-[14px] text-[#5C4735] lg:justify-start">
                  <span>{MANISHJI_PAGE_CONFIG.helperText}</span>
                  <span aria-hidden="true" className="hidden sm:inline text-[#C7B28E]">
                    ·
                  </span>
                  <a
                    href={TEL_URL}
                    className="whitespace-nowrap font-semibold lining-nums tabular-nums text-[#2A1400] hover:text-[#79131E] underline decoration-[#D4B46A] underline-offset-4 transition-colors"
                  >
                    {MANISHJI_PAGE_CONFIG.displayPhone}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Guidance Areas — Warm Parchment Editorial Band */}
        <section
          id="guidance"
          className="w-full border-y border-[#E5D6BC] bg-[#F4EAD6] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="text-[13px] font-medium tracking-[0.04em] text-[#79131E]">
                  Personal Consultations
                </p>
                <h2
                  className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.12] text-[#2A1400]"
                  style={{ textWrap: 'balance' }}
                >
                  Areas of Vedic Guidance
                </h2>
                <p className="mt-4 max-w-[34ch] text-[15px] leading-[1.65] text-[#5C4735]">
                  Every session focuses on your individual Kundli and practical
                  clarity rather than generic predictions.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="divide-y divide-[#DFCFAD] border-y border-[#DFCFAD]">
                  {GUIDANCE_AREAS.map((area) => (
                    <div
                      key={area.number}
                      className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                    >
                      <div className="flex items-baseline gap-3 sm:col-span-6">
                        <span className="font-display text-[20px] font-semibold lining-nums tabular-nums text-[#79131E] shrink-0">
                          {area.number}
                        </span>
                        <h3 className="font-display text-[23px] font-semibold leading-tight text-[#2A1400]">
                          {area.title}
                        </h3>
                      </div>
                      <p className="text-[15px] leading-[1.6] text-[#5C4735] sm:col-span-6">
                        {area.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Simple 3-Step Process & Closing CTA */}
        <section
          id="how-it-works"
          className="mx-auto max-w-[1140px] px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="text-center">
            <p className="text-[13px] font-medium tracking-[0.04em] text-[#79131E]">
              Simple Process
            </p>
            <h2
              className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.12] text-[#2A1400]"
              style={{ textWrap: 'balance' }}
            >
              How to Start Your Consultation
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="border-t border-[#D4B46A] pt-5 text-left"
              >
                <span className="font-display text-[22px] font-semibold lining-nums tabular-nums text-[#79131E]">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display text-[24px] font-semibold leading-tight text-[#2A1400]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[#5C4735]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Closing Consultation Callout */}
          <div className="mt-16 rounded-[20px] border border-[#E5D6BC] bg-[#F4EAD6]/70 px-6 py-12 text-center sm:px-12 sm:py-14">
            <h2
              className="font-display text-[clamp(1.9rem,3.2vw,2.6rem)] font-semibold leading-[1.15] text-[#2A1400]"
              style={{ textWrap: 'balance' }}
            >
              Begin Your Conversation Today
            </h2>
            <p className="mx-auto mt-3 max-w-[46ch] text-[15px] sm:text-[16px] leading-[1.65] text-[#5C4735]">
              Send &ldquo;{MANISHJI_PAGE_CONFIG.whatsappMessage}&rdquo; on
              WhatsApp and share your birth details whenever you are ready.
            </p>
            <div className="mt-7 flex flex-col items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#15803D] px-8 py-3.5 text-[16px] sm:text-[17px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(21,128,61,0.55)] hover:bg-[#166534] active:translate-y-[1px] transition-[background-color,transform] duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>{MANISHJI_PAGE_CONFIG.buttonLabel}</span>
              </a>
              <p className="text-[14px] text-[#5C4735]">
                WhatsApp &amp; Call:{' '}
                <a
                  href={TEL_URL}
                  className="font-semibold tabular-nums text-[#2A1400] hover:text-[#79131E] transition-colors"
                >
                  {MANISHJI_PAGE_CONFIG.displayPhone}
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="w-full border-t border-[#E5D6BC] bg-[#FCF7EE]">
        <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-3 px-5 py-7 text-center sm:flex-row sm:px-8 sm:text-left">
          <div className="font-display text-[20px] font-semibold text-[#2A1400]">
            {MANISHJI_PAGE_CONFIG.brandTitle}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13px] text-[#5C4735]">
            <span>Personal Vedic Consultation</span>
            <span aria-hidden="true" className="text-[#C7B28E]">
              ·
            </span>
            <a
              href={TEL_URL}
              className="tabular-nums hover:text-[#79131E] transition-colors"
            >
              {MANISHJI_PAGE_CONFIG.displayPhone}
            </a>
            <span aria-hidden="true" className="text-[#C7B28E]">
              ·
            </span>
            <a
              href="/"
              className="hover:text-[#79131E] transition-colors"
            >
              Main Website
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
