import React, { useEffect } from "react";
import { LanguageContext, type Language } from "./language-context-object";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang: Language = "en";

  const setLang = () => {};
  const toggleLang = () => {};

  const t = (en: string) => en;

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = "en";
      localStorage.setItem("diseno_lang", "en");
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
