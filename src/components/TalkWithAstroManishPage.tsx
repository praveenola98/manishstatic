import { useEffect, useState } from 'react';

/**
 * Easy VS Code edit config for /talk-with-astro-manish
 * - To replace the portrait image without editing code, overwrite:
 *     public/talk-assets/astro-manish.jpeg
 * - To replace the rotating zodiac wheel SVG without editing code, overwrite:
 *     public/talk-assets/astro-circle.svg
 */
export const TALK_PAGE_CONFIG = {
  whatsappNumber: '919646072359',
  displayPhone: '+91-9646072359',
  whatsappMessage:
    'Namaskar Pandit Ji, I want to consult about my love & relationship problem.',
  portraitImage: '/talk-assets/astro-manish.jpeg',
  zodiacWheelImage: '/talk-assets/astro-circle.svg',
};

const WHATSAPP_URL = `https://wa.me/${TALK_PAGE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
  TALK_PAGE_CONFIG.whatsappMessage
)}`;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
    </svg>
  );
}

function SacredEmblemIcon({ className }: { className?: string }) {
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

export function TalkWithAstroManishPage() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Talk With Astro Manish — Manish Astrology';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  // Clicking ANY non-anchor area on the page opens WhatsApp lead chat
  const handlePageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('a, button')) {
      return; // Native <a> tag handles the WhatsApp navigation
    }
    const opened = window.open(WHATSAPP_URL, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = WHATSAPP_URL;
    }
  };

  return (
    <div
      className="talk-page min-h-[100dvh] w-full flex flex-col cursor-pointer select-none overflow-x-clip pb-[68px] sm:pb-[82px]"
      onClick={handlePageClick}
    >
      {/* Top Header Section */}
      <header className="w-full pt-3 sm:pt-5">
        <div className="w-[92%] max-w-7xl mx-auto pb-3 sm:pb-4">
          <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-3 md:gap-6">
            {/* Brand Lockup */}
            <div className="flex justify-center md:justify-start md:flex-1 min-w-0">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Meet with Astro Manish on WhatsApp"
                className="relative inline-flex items-center gap-2.5 sm:gap-3.5 text-left"
              >
                <span className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 shrink-0">
                  <span
                    className="talk-spin-badge absolute inset-0 flex items-center justify-center text-white/80 text-5xl sm:text-6xl leading-none pointer-events-none"
                    aria-hidden="true"
                  >
                    &#10039;
                  </span>
                  <SacredEmblemIcon className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 text-[#ff9d0d] drop-shadow-[0_2px_8px_rgba(255,216,156,0.55)]" />
                </span>
                <span className="leading-tight min-w-0">
                  <span className="block text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-white drop-shadow-[0_2px_6px_#ffaa00]">
                    Meet With
                  </span>
                  <span className="block text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#ffd89c] leading-none whitespace-nowrap">
                    Astro Manish
                  </span>
                  <span className="block text-[12px] sm:text-[15px] text-white/95 mt-0.5 whitespace-nowrap">
                    Connect with Astrologers Anytime
                  </span>
                </span>
              </a>
            </div>

            {/* Middle Live Badge (Tablet/Desktop matching reference) + Phone CTA */}
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-end gap-3 md:gap-8 lg:gap-12 shrink-0">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-3.5 rounded-full bg-white px-5 py-2.5 border border-[#e0e0e0] shadow-md hover:scale-[1.02] transition-transform"
              >
                <span className="leading-tight text-left">
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#4d573c]">
                    Chat With
                  </span>
                  <span className="block text-lg font-extrabold uppercase text-[#0a0a0a] leading-none">
                    Astrologer!
                  </span>
                </span>
                <span
                  className="talk-pulse-green w-6 h-6 rounded-full border-[6px] border-[#529a01] bg-white shrink-0"
                  aria-hidden="true"
                />
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat on WhatsApp ${TALK_PAGE_CONFIG.displayPhone}`}
                className="inline-flex items-center gap-2.5 sm:gap-3.5"
              >
                <WhatsAppIcon className="w-8 h-8 sm:w-11 sm:h-11 text-white shrink-0 drop-shadow-sm" />
                <span className="leading-none text-left">
                  <span className="talk-phone-flash block text-[28px] sm:text-4xl lg:text-[40px] font-extrabold tracking-tight tabular-nums whitespace-nowrap">
                    {TALK_PAGE_CONFIG.displayPhone}
                  </span>
                  <span className="hidden md:block text-[13px] font-bold uppercase tracking-[0.08em] text-white mt-0.5 whitespace-nowrap">
                    Solve Your Problems
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width Cream Banner Strip */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-[#fff1d2] border-y border-[#ffd89c]/70 py-1.5 sm:py-2 px-4 shadow-sm"
        >
          <p className="w-[92%] max-w-7xl mx-auto text-center md:text-left text-[19px] sm:text-2xl lg:text-[30px] font-bold text-[#850502] leading-snug">
            Solve your all problems with us!
          </p>
        </a>
      </header>

      {/* Main Hero Section */}
      <main className="flex-1 flex items-center w-full py-4 sm:py-8 lg:py-10 pb-20 lg:pb-10">
        <div className="w-[92%] max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-6 lg:gap-10">
          {/* Portrait + Rotating Zodiac Wheel (First on mobile for exact reference visual impact!) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Talk with Astro Manish on WhatsApp"
              className="relative flex items-center justify-center w-[256px] h-[256px] sm:w-[370px] sm:h-[370px] lg:w-[440px] lg:h-[440px] xl:w-[480px] xl:h-[480px]"
            >
              {/* Rotating Golden Zodiac Wheel */}
              <img
                src={TALK_PAGE_CONFIG.zodiacWheelImage}
                alt=""
                aria-hidden="true"
                width={480}
                height={480}
                loading="eager"
                decoding="async"
                className="talk-spin-slow absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
              />

              {/* Circular Responsive Portrait Container — handles ANY image size/ratio cleanly */}
              <div className="relative z-10 w-[72%] h-[72%] rounded-full overflow-hidden border-4 border-[#fff1d2]/90 shadow-[0_14px_40px_rgba(94,13,22,0.45)] bg-gradient-to-b from-[#79131E] to-[#4A0B12] flex items-center justify-center">
                {!portraitFailed ? (
                  <img
                    src={TALK_PAGE_CONFIG.portraitImage}
                    alt="Astro Manish — Love & Relationship Vedic Astrologer"
                    width={360}
                    height={360}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center px-4 text-[#fff1d2]">
                    <SacredEmblemIcon className="w-16 h-16 text-[#ffd89c] mb-2" />
                    <span className="text-xl font-bold">Astro Manish</span>
                  </div>
                )}
              </div>
            </a>
          </div>

          {/* Copy + Primary CTA (Left on desktop, neatly centered below portrait on mobile) */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-col items-center lg:items-start gap-3 sm:gap-4"
            >
              <span className="inline-block rounded-full bg-[#b8301a] px-6 py-1.5 text-base sm:text-xl font-semibold uppercase tracking-[0.14em] text-white shadow-[0_0_12px_rgba(251,255,161,0.45)]">
                Solve Your
              </span>

              <h1 className="text-[clamp(2.35rem,5.2vw,4.5rem)] font-extrabold leading-[1.04] tracking-tight text-[#111111] drop-shadow-[0_1px_0_rgba(255,241,210,0.35)]">
                Love &amp; Relationship
              </h1>

              <p className="max-w-xl text-base sm:text-xl lg:text-[22px] font-medium leading-relaxed text-white drop-shadow-[0_1px_3px_rgba(80,10,0,0.45)]">
                Let Manish Astrology help you discover true love, unlocking the cosmic path to your
                perfect match.
              </p>

              <span className="mt-1 inline-flex items-center gap-3 rounded-full bg-[#9e0b00] hover:bg-[#7d0900] px-7 sm:px-9 py-3 sm:py-3.5 text-xl sm:text-2xl font-semibold text-white shadow-[0_10px_24px_rgba(94,13,22,0.42)] transition-transform hover:scale-[1.02]">
                <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#f6b600] shrink-0" />
                <span className="whitespace-nowrap">Talk With Astro Now</span>
              </span>
            </a>
          </div>
        </div>
      </main>

      {/* Floating Pulsing WhatsApp Bubble with Badge "1" */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Start WhatsApp chat (1 new message)"
        className="talk-wa-ripple fixed right-3.5 sm:right-8 bottom-[70px] sm:bottom-[90px] z-50 w-13 h-13 sm:w-[68px] sm:h-[68px] rounded-full bg-[#03bd00] hover:bg-[#029e00] text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-105"
      >
        <span className="absolute -top-1 -right-1 w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-[#d80000] text-white text-xs sm:text-base font-bold flex items-center justify-center shadow-[0_0_8px_#d80000]">
          1
        </span>
        <WhatsAppIcon className="talk-wa-wobble w-7 h-7 sm:w-10 sm:h-10 text-white" />
      </a>

      {/* Fixed Full-Width Bottom Green CTA Bar */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-0 left-0 right-0 z-40 w-full bg-[#008000] hover:bg-[#006b00] text-white py-3 sm:py-3.5 px-4 flex items-center justify-center gap-3 sm:gap-4 shadow-[0_-4px_18px_rgba(0,0,0,0.28)] transition-colors"
      >
        <WhatsAppIcon className="talk-arrow-nudge w-8 h-8 sm:w-10 sm:h-10 text-white shrink-0" />
        <span className="text-[24px] sm:text-3xl md:text-4xl font-bold tracking-tight whitespace-nowrap">
          Start FREE Chat Now
        </span>
      </a>
    </div>
  );
}
