// src/context/LanguageProvider.jsx
import React, { useState, useEffect } from "react";
import { LanguageContext } from "./LanguageContext";

export const LanguageProvider = ({ children }) => {
   const [language, setLanguage] = useState(
      localStorage.getItem("language") || "en"
   );

   const toggleLanguage = () => {
      const newLang = language === "en" ? "ar" : "en";
      setLanguage(newLang);
      localStorage.setItem("language", newLang);
   };

   useEffect(() => {
      const html = document.documentElement;
      if (language === "ar") {
         html.setAttribute("dir", "rtl");
         html.setAttribute("lang", "ar");
      } else {
         html.setAttribute("dir", "ltr");
         html.setAttribute("lang", "en");
      }
   }, [language]);

   return (
      <LanguageContext.Provider value={{ language, toggleLanguage }}>
         {children}
      </LanguageContext.Provider>
   );
};
