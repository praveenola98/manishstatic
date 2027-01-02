import { useEffect, useState } from 'react';

/**
 * Easy VS Code edit config for /manishji008
 * - To replace the top award banner image without editing code, overwrite:
 *     public/manishji-assets/astro_manish.jpeg
 */
export const MANISHJI_PAGE_CONFIG = {
  brandTitle: 'Astrologer Manish Ji',
  whatsappNumber: '919521772359',
  whatsappMessage: 'namaste pandit ji',
  buttonLabel: 'START FREE CHAT',
  helperText: 'Click here to start free chat on WhatsApp',
  bannerImage: '/manishji-assets/astro_manish.jpeg',
};

const WHATSAPP_URL = `https://wa.me/+${MANISHJI_PAGE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
  MANISHJI_PAGE_CONFIG.whatsappMessage
)}`;

function WhatsAppOutlineIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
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

export function ManishJiHomePage() {
  const [bannerFailed, setBannerFailed] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = MANISHJI_PAGE_CONFIG.brandTitle;
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <div className="min-h-[100dvh] w-full bg-white text-[#212121] flex flex-col font-sans">
      {/* Top Hero Banner matching reference Google Site */}
      <header className="relative w-full h-[260px] sm:h-[310px] lg:h-[350px] bg-[#2a2420] overflow-hidden">
        {!bannerFailed && (
          <img
            src={MANISHJI_PAGE_CONFIG.bannerImage}
            alt="Astrologer Manish Ji receiving National Fame Award"
            width={2048}
            height={1365}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setBannerFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-[50%_25%] md:object-[50%_45%]"
          />
        )}
        {/* Measured dark overlay matching Google Sites header readability */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/55"
          aria-hidden="true"
        />

        {/* Top-left Brand Title */}
        <div className="relative z-10 w-full px-5 sm:px-7 pt-4 sm:pt-5">
          <h1 className="text-[19px] sm:text-[21px] font-normal tracking-wide text-white/95 drop-shadow-sm">
            {MANISHJI_PAGE_CONFIG.brandTitle}
          </h1>
        </div>
      </header>

      {/* Main White CTA Section */}
      <main className="flex-1 w-full bg-white flex flex-col items-center justify-start pt-10 sm:pt-12 pb-16 px-4 text-center">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1FB858] active:bg-[#1DA851] text-white text-[19px] sm:text-[20px] font-bold px-8 sm:px-9 py-3.5 rounded-[10px] shadow-[0_4px_12px_rgba(37,211,102,0.35)] transition-colors whitespace-nowrap"
        >
          <WhatsAppOutlineIcon className="w-6 h-6 shrink-0" />
          <span>{MANISHJI_PAGE_CONFIG.buttonLabel}</span>
        </a>

        <p className="mt-3.5 text-[13px] sm:text-[14px] font-semibold text-[#2e7d32] inline-flex items-center gap-1.5">
          <span aria-hidden="true">&#128073;</span>
          <span>{MANISHJI_PAGE_CONFIG.helperText}</span>
        </p>
      </main>
    </div>
  );
}
