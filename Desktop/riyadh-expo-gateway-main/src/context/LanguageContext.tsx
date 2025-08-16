import React, { createContext, useContext, useState } from "react";

type Lang = "en" | "ar";

interface LangContextProps {
  currentLang: Lang;
  setCurrentLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LangContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLang, setCurrentLang] = useState<Lang>("en");

  return (
    <LanguageContext.Provider value={{ currentLang, setCurrentLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
};
