export type Locale = "es" | "en";

export interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: <T>(translations: { es: T; en: T }) => T;
}

