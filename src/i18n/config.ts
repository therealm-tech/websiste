import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import fr from './locales/fr.json';

export const supportedLanguages = ['en', 'fr'] as const;
export const languageStorageKey = 'therealm.language';

const isSupported = (value: string | null): value is (typeof supportedLanguages)[number] =>
  value !== null && (supportedLanguages as readonly string[]).includes(value);

// A stored choice wins over the browser's preference, which wins over English.
// `localStorage` throws rather than returning null when the browser blocks site
// data, so a failed read must not take the whole app down with it.
const initialLanguage = (): string => {
  try {
    const stored = window.localStorage.getItem(languageStorageKey);
    if (isSupported(stored)) {
      return stored;
    }
  } catch {
    /* storage unavailable */
  }

  return navigator.languages
    ?.map((tag) => tag.split('-')[0])
    .find(isSupported) ?? 'en';
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: en
      },
      fr: {
        translation: fr
      }
    },
    lng: initialLanguage(),
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
