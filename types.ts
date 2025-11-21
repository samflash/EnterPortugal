export type Language = 'en' | 'pt';

export interface NameOriginResult {
  emoji: string;
  name: string;
  mainInfluence: string;
  meaning: string;
  origin: string;
  inContext: string;
}

export interface Translation {
  title: string;
  subtitle: string;
  inputPlaceholder: string;
  buttonSearch: string;
  buttonLoading: string;
  errorGeneric: string;
  errorEmpty: string;
  labelInfluence: string;
  labelMeaning: string;
  labelOrigin: string;
  labelContext: string;
}

export interface Translations {
  en: Translation;
  pt: Translation;
}