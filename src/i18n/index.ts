import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import type { Language } from '../types';
import ar from './locales/ar.json';
import en from './locales/en.json';

export function applyDocumentDirection(langCode: string) {
  const normalized: Language = langCode?.startsWith('ar') ? 'ar' : 'en';
  document.documentElement.lang = normalized;
  document.documentElement.dir = normalized === 'ar' ? 'rtl' : 'ltr';
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    fallbackLng: 'en',
    supportedLngs: ['en', 'ar'],
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'aoun_language',
    },
  });

applyDocumentDirection(i18n.language);

i18n.on('languageChanged', (lng) => {
  applyDocumentDirection(lng);
});

export default i18n;
