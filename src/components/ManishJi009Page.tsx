import { useEffect, useState } from 'react';

declare global {
  interface Window {
    fbq?: {
      (...args: unknown[]): void;
      callMethod?: (...args: unknown[]) => void;
      queue: unknown[];
      push: (...args: unknown[]) => void;
      loaded: boolean;
      version: string;
    };
    _fbq?: unknown;
    __initializedMetaPixels?: Record<string, boolean>;
  }
}

/**
 * Easy VS Code edit config for /manishji009
 * - Background image: public/talk-assets/astro-manish.jpeg
 */
export const MANISHJI_009_CONFIG = {
  brandTitle: 'Astrologer Manish Ji',
  kicker: 'Vedic Astrology · Private Consultation',
  whatsappNumber: '919982699258',
  whatsappMessage: 'namaste pandit ji',
  buttonLabel: 'START FREE CHAT',
  helperText: 'Click here to start free chat on WhatsApp',
  subtitle: 'Love, marriage, career & family guidance',
  portraitImage: '/talk-assets/astro-manish.jpeg',
  metaPixelId: '1674870757719376',
};

const WHATSAPP_URL = `https://wa.me/+${MANISHJI_009_CONFIG.whatsappNumber}?text=${encodeURIComponent(
  MANISHJI_009_CONFIG.whatsappMessage
)}`;

function WhatsAppIcon({ className }: { className?: string }) {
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

function GoldDivider() {
  return (
    <svg
      width="84"
      height="12"
      viewBox="0 0 84 12"
      fill="none"
      aria-hidden="true"
      className="text-[#DFBE73]"
    >
      <path d="M0 6H32" stroke="currentColor" strokeWidth="1" strokeOpacity="0.85" />
      <path d="M42 1.5L46.5 6L42 10.5L37.5 6L42 1.5Z" stroke="currentColor" strokeWidth="1" />
      <path d="M52 6H84" stroke="currentColor" strokeWidth="1" strokeOpacity="0.85" />
    </svg>
  );
}

function initMetaPixel(pixelId: string) {
  if (typeof window === 'undefined' || !pixelId) return;

  if (!window.fbq) {
    const fbqFn = function (...args: unknown[]) {
      if (fbqFn.callMethod) {
        fbqFn.callMethod(...args);
      } else {
        fbqFn.queue.push(args);
      }
    } as NonNullable<Window['fbq']>;

    fbqFn.push = fbqFn;
    fbqFn.loaded = true;
    fbqFn.version = '2.0';
    fbqFn.queue = [];

    window.fbq = fbqFn;
    if (!window._fbq) {
      window._fbq = fbqFn;
    }

    if (!document.getElementById('meta-pixel-script')) {
      const script = document.createElement('script');
      script.id = 'meta-pixel-script';
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      const firstScript = document.getElementsByTagName('script')[0];
      if (firstScript?.parentNode) {
        firstScript.parentNode.insertBefore(script, firstScript);
      } else {
        document.head.appendChild(script);
      }
    }
  }

  if (!window.__initializedMetaPixels) {
    window.__initializedMetaPixels = {};
  }
  if (!window.__initializedMetaPixels[pixelId]) {
    window.__initializedMetaPixels[pixelId] = true;
    window.fbq('init', pixelId);
  }

  window.fbq('trackSingle', pixelId, 'PageView');
}

export function ManishJi009Page() {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${MANISHJI_009_CONFIG.brandTitle} — WhatsApp Consultation`;
    initMetaPixel(MANISHJI_009_CONFIG.metaPixelId);
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const handleWhatsAppClick = () => {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('trackSingle', MANISHJI_009_CONFIG.metaPixelId, 'Lead');
    }
  };

  return (
    <div className="relative h-[100dvh] min-h-[600px] w-full overflow-hidden bg-[#1D0F04] text-[#FCF7EE] font-body flex flex-col justify-between">
      {/* Full-Screen Background Image */}
      {!imageFailed && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {/* Desktop ambient warm blurred backdrop extending edge-to-edge */}
          <img
            src={MANISHJI_009_CONFIG.portraitImage}
            alt=""
            width={720}
            height={964}
            loading="eager"
            decoding="async"
            className="hidden md:block absolute inset-0 h-full w-full object-cover object-[50%_28%] scale-110 blur-2xl brightness-[0.58] saturate-[1.05]"
          />

          {/* Mobile edge-to-edge full-screen background */}
          <img
            src={MANISHJI_009_CONFIG.portraitImage}
            alt="Astrologer Manish Ji"
            width={720}
            height={964}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-[50%_18%] md:hidden"
          />

          {/* Desktop sharp centered image seamlessly feathered into the ambient backdrop */}
          <img
            src={MANISHJI_009_CONFIG.portraitImage}
            alt="Astrologer Manish Ji"
            width={720}
            height={964}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)',
            }}
            className="hidden md:block absolute inset-y-0 left-1/2 h-full w-auto min-w-[680px] lg:min-w-[780px] -translate-x-1/2 object-cover object-[50%_18%]"
          />
        </div>
      )}

      {/* Measured top & bottom gradient scrims keeping the face completely clear and bright */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[32%] bg-gradient-to-b from-[#140902]/80 via-[#140902]/38 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#140902]/92 via-[#140902]/58 to-transparent"
        aria-hidden="true"
      />

      {/* Top-Center Brand Title */}
      <header className="relative z-10 flex w-full flex-col items-center px-5 pt-7 text-center sm:px-8 sm:pt-8">
        <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.06em] text-[#DFBE73] drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
          {MANISHJI_009_CONFIG.kicker}
        </p>
        <h1
          className="mt-1.5 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.06] tracking-[0.01em] text-white drop-shadow-[0_3px_16px_rgba(0,0,0,0.7)]"
          style={{ textWrap: 'balance' }}
        >
          {MANISHJI_009_CONFIG.brandTitle}
        </h1>
        <div className="mt-2.5">
          <GoldDivider />
        </div>
      </header>

      {/* Bottom-Centered WhatsApp CTA */}
      <main className="relative z-10 mt-auto flex w-full flex-col items-center px-5 pb-10 text-center sm:px-8 sm:pb-12">
        <div className="flex max-w-[540px] flex-col items-center">
          <p className="text-[15px] sm:text-[17px] leading-[1.5] text-[#FCF7EE]/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            {MANISHJI_009_CONFIG.subtitle}
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="mt-5 inline-flex min-h-[58px] items-center justify-center gap-3 rounded-xl bg-[#168A41] px-9 sm:px-11 py-4 text-[18px] sm:text-[20px] font-bold tracking-[0.02em] text-white shadow-[0_14px_34px_-8px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.22)_inset] hover:bg-[#137236] active:translate-y-[1px] transition-[background-color,transform] duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFBE73]"
          >
            <WhatsAppIcon className="h-6 w-6 shrink-0" />
            <span>{MANISHJI_009_CONFIG.buttonLabel}</span>
          </a>

          <p className="mt-3.5 text-[14px] sm:text-[15px] font-semibold text-[#FCF7EE] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            {MANISHJI_009_CONFIG.helperText}
          </p>
        </div>
      </main>
    </div>
  );
}
