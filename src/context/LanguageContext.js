import React, { createContext, useState } from "react";

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("en");

  const translations = {
    en: {
      login: "Login",
      register: "Register here",
      search: "Search schemes...",
      welcome: "Welcome Back",
      explore: "Explore Schemes",
    },
    mr: {
      login: "लॉगिन",
      register: "नोंदणी करा",
      search: "योजना शोधा...",
      welcome: "परत स्वागत आहे",
      explore: "योजना शोधा",
    },
    hi: {
      login: "लॉगिन",
      register: "रजिस्टर करें",
      search: "योजनाएँ खोजें...",
      welcome: "वापसी पर स्वागत है",
      explore: "योजनाएँ देखें",
    },
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, translations }}>
      {children}
    </LanguageContext.Provider>
  );
};