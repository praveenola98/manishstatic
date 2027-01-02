import { useEffect, useRef, useState } from 'react';
import type { Language } from './types/cms';
import {
  SEED_SITE_CONTENT,
  STATIC_ASSIGNMENTS_BY_SLOT,
  STATIC_MEDIA_BY_ID,
} from './data/siteData';
import { PublicWebsite } from './components/PublicWebsite';
import { TalkWithAstroManishPage } from './components/TalkWithAstroManishPage';
import { IndiaAstroManishPage } from './components/IndiaAstroManishPage';
import { ManishJiHomePage } from './components/ManishJiHomePage';
import { ManishJi009Page } from './components/ManishJi009Page';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const LANG_STORAGE_KEY = 'manish_astrology_lang';
const TALK_PAGE_PATH = '/talk-with-astro-manish';
const INDIA_PAGE_PATH = '/india-astro-manish';
const MANISHJI_PAGE_PATH = '/manishji008';
const MANISHJI_009_PAGE_PATH = '/manishji009';
const GA_MEASUREMENT_ID = 'G-39Y4KXX5NG';

function isTalkPagePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  return normalized === TALK_PAGE_PATH;
}

function isIndiaPagePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  return normalized === INDIA_PAGE_PATH;
}

function isManishJiPagePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  return normalized === MANISHJI_PAGE_PATH;
}

function isManishJi009PagePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  return normalized === MANISHJI_009_PAGE_PATH;
}

function getNormalizedRoute(pathname: string): string {
  if (isTalkPagePath(pathname)) return TALK_PAGE_PATH;
  if (isIndiaPagePath(pathname)) return INDIA_PAGE_PATH;
  if (isManishJiPagePath(pathname)) return MANISHJI_PAGE_PATH;
  if (isManishJi009PagePath(pathname)) return MANISHJI_009_PAGE_PATH;
  return pathname || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      if (isTalkPagePath(window.location.pathname)) return TALK_PAGE_PATH;
      if (isIndiaPagePath(window.location.pathname)) return INDIA_PAGE_PATH;
      if (isManishJiPagePath(window.location.pathname)) return MANISHJI_PAGE_PATH;
      if (isManishJi009PagePath(window.location.pathname)) return MANISHJI_009_PAGE_PATH;
    }
    return '/';
  });
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'hi' || saved === 'en') return saved;
    }
    return SEED_SITE_CONTENT.settings.defaultLanguage || 'en';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }

      if (isTalkPagePath(window.location.pathname)) {
        // Normalize trailing slash while keeping user on /talk-with-astro-manish on refresh.
        // On direct arrival (e.g. from an ad), inject '/' underneath so Back always goes to the main page.
        if (!window.history.state?.talkGuard) {
          window.history.replaceState({ page: 'home-fallback' }, '', '/');
          window.history.pushState({ page: 'talk', talkGuard: true }, '', TALK_PAGE_PATH);
        } else if (window.location.pathname !== TALK_PAGE_PATH) {
          window.history.replaceState(window.history.state, '', TALK_PAGE_PATH);
        }
        setCurrentPath(TALK_PAGE_PATH);
      } else if (isIndiaPagePath(window.location.pathname)) {
        if (!window.history.state?.indiaGuard) {
          window.history.replaceState({ page: 'home-fallback' }, '', '/');
          window.history.pushState({ page: 'india', indiaGuard: true }, '', INDIA_PAGE_PATH);
        } else if (window.location.pathname !== INDIA_PAGE_PATH) {
          window.history.replaceState(window.history.state, '', INDIA_PAGE_PATH);
        }
        setCurrentPath(INDIA_PAGE_PATH);
      } else if (isManishJiPagePath(window.location.pathname)) {
        if (!window.history.state?.manishJiGuard) {
          window.history.replaceState({ page: 'home-fallback' }, '', '/');
          window.history.pushState({ page: 'manishji', manishJiGuard: true }, '', MANISHJI_PAGE_PATH);
        } else if (window.location.pathname !== MANISHJI_PAGE_PATH) {
          window.history.replaceState(window.history.state, '', MANISHJI_PAGE_PATH);
        }
        setCurrentPath(MANISHJI_PAGE_PATH);
      } else if (isManishJi009PagePath(window.location.pathname)) {
        if (!window.history.state?.manishJi009Guard) {
          window.history.replaceState({ page: 'home-fallback' }, '', '/');
          window.history.pushState({ page: 'manishji009', manishJi009Guard: true }, '', MANISHJI_009_PAGE_PATH);
        } else if (window.location.pathname !== MANISHJI_009_PAGE_PATH) {
          window.history.replaceState(window.history.state, '', MANISHJI_009_PAGE_PATH);
        }
        setCurrentPath(MANISHJI_009_PAGE_PATH);
      } else {
        if (window.location.pathname !== '/' || window.location.hash) {
          window.history.replaceState({}, '', '/');
        }
        setCurrentPath('/');
      }

      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      requestAnimationFrame(() =>
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      );
    }

    const onPopState = () => {
      const path = window.location.pathname || '/';
      setCurrentPath(getNormalizedRoute(path));
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Track SPA route changes in GA4 without double-counting the initial page load
  const hasTrackedInitial = useRef(false);
  useEffect(() => {
    if (!hasTrackedInitial.current) {
      hasTrackedInitial.current = true;
      return;
    }
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('config', GA_MEASUREMENT_ID, {
        page_path: currentPath,
      });
    }
  }, [currentPath]);

  const navigate = (nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      const state = isTalkPagePath(nextPath)
        ? { page: 'talk', talkGuard: true }
        : isIndiaPagePath(nextPath)
          ? { page: 'india', indiaGuard: true }
          : isManishJiPagePath(nextPath)
            ? { page: 'manishji', manishJiGuard: true }
            : isManishJi009PagePath(nextPath)
              ? { page: 'manishji009', manishJi009Guard: true }
              : {};
      window.history.pushState(state, '', nextPath);
      setCurrentPath(nextPath);
      window.scrollTo(0, 0);
    }
  };

  const handleLanguageChange = (nextLang: Language) => {
    setLanguage(nextLang);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    }
  };

  if (isTalkPagePath(currentPath)) {
    return <TalkWithAstroManishPage />;
  }

  if (isIndiaPagePath(currentPath)) {
    return <IndiaAstroManishPage />;
  }

  if (isManishJiPagePath(currentPath)) {
    return <ManishJiHomePage />;
  }

  if (isManishJi009PagePath(currentPath)) {
    return <ManishJi009Page />;
  }

  return (
    <PublicWebsite
      content={SEED_SITE_CONTENT}
      mediaById={STATIC_MEDIA_BY_ID}
      assignments={STATIC_ASSIGNMENTS_BY_SLOT}
      language={language}
      onChangeLanguage={handleLanguageChange}
      currentPath={currentPath}
      onNavigate={navigate}
    />
  );
}
