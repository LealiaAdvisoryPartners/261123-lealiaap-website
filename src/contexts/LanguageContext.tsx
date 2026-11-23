import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { en } from "@/translations/en";
import { pt } from "@/translations/pt";
import { es } from "@/translations/es";
import { getLanguageFromPath, isLanguage, type Language } from "@/lib/routing";
import { LanguageContext, useLanguage } from "./language-context";

export { useLanguage };

const translations = {
  en,
  pt,
  es,
};

/** Idioma do caminho; sem prefixo, o último escolhido (localStorage) ou "en". */
const resolveLanguage = (pathname: string): Language => {
  const pathLang = getLanguageFromPath(pathname);
  if (pathLang) return pathLang;
  if (typeof window !== "undefined") {
    const saved = window.localStorage.getItem("language");
    if (isLanguage(saved)) return saved;
  }
  return "en";
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const location = useLocation();
  // Initialize synchronously from URL so the first render matches the active
  // language. Otherwise titles re-animate when the language switches in the
  // post-mount effect below.
  const [language, setLanguageState] = useState<Language>(() => resolveLanguage(location.pathname));


  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    
    // Save to localStorage
    localStorage.setItem("language", lang);
    
    // Tell Netlify to override future IP redirects
    document.cookie = `nf_country=${getNfCountry(lang)}; path=/; max-age=${60 * 60 * 24 * 365}`;
  };

  // Helper: map lang to Netlify country override
  const getNfCountry = (lang: Language): string => {
    if (lang === "pt") return "PT";
    if (lang === "es") return "ES";
    return "US"; // en
  };

  // Sync language with URL path changes
  useEffect(() => {
    setLanguageState(resolveLanguage(location.pathname));
    const pathLang = getLanguageFromPath(location.pathname);
    if (pathLang) localStorage.setItem("language", pathLang);
  }, [location.pathname]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
