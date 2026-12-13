import React, { useState, useEffect } from "react";
import { LanguageContext, type Language } from "./language-context-object";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("diseno_lang") as Language;
      if (saved === "en" || saved === "sq") return saved;
    }
    return "en";
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    if (typeof window !== "undefined") {
      localStorage.setItem("diseno_lang", newLang);
    }
  };

  const toggleLang = () => {
    setLang(lang === "en" ? "sq" : "en");
  };

  const t = (en: string, sq: string) => (lang === "sq" ? sq : en);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
