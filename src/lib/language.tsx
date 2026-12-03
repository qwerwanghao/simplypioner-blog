import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'en' | 'zh-CN';
export type Translate = (english: string, chinese: string) => string;

export const DEFAULT_LANGUAGE: Language = 'en';
const STORAGE_KEY = 'simplypioner-language';

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translate;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setCurrentLanguage] = useState<Language>(DEFAULT_LANGUAGE);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'zh-CN') setCurrentLanguage(saved);
    } catch {
      // The language can still be changed within this session when storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (nextLanguage: Language) => {
    setCurrentLanguage(nextLanguage);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    } catch {
      // Keep the in-memory selection even when it cannot be saved.
    }
  };

  const t = useCallback<Translate>((english, chinese) => language === 'en' ? english : chinese, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage requires a LanguageProvider');
  return context;
}

export function formatReadingTime(value: string, t: Translate) {
  const minutes = /^(\d+)\s*(?:分钟|min read)$/i.exec(value)?.[1];
  return minutes ? t(`${minutes} min read`, `${minutes} 分钟`) : value;
}
