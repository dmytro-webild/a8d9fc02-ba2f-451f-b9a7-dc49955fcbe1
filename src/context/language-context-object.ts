import { createContext } from "react";

export type Language = "en";

export interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (en: string, sq?: string) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
