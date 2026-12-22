import { useEffect, useState } from 'react';
import type { Language } from './types/cms';
import {
  SEED_SITE_CONTENT,
  STATIC_ASSIGNMENTS_BY_SLOT,
  STATIC_MEDIA_BY_ID,
} from './data/siteData';
import { PublicWebsite } from './components/PublicWebsite';

const LANG_STORAGE_KEY = 'manish_astrology_lang';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('/');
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
      if (window.location.pathname !== '/' || window.location.hash) {
        window.history.replaceState({}, '', '/');
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      requestAnimationFrame(() =>
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      );
    }
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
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
