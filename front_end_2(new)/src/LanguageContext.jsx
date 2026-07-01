import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

const translations = {
  English: {
    welcome: "Hello",
    home: "Home",
    fuelPricing: "Fuel & Pricing",
    deliveryAreas: "Delivery Areas",
    orderFuel: "Order Fuel Now",
    profile: "Profile",
    orders: "Orders History",
    language: "Language",
    helpCentre: "Help Centre",
    terms: "Terms & Conditions",
    policies: "Privacy Policies",
    licenses: "Licenses",
    logout: "Log Out",
    account: "Account"
  },
  Malayalam: {
    welcome: "ഹലോ",
    home: "ഹോം",
    fuelPricing: "ഇന്ധനവും വിലയും",
    deliveryAreas: "ഡെലിവറി മേഖലകൾ",
    orderFuel: "ഇന്ധനം ഓർഡർ ചെയ്യുക",
    profile: "പ്രൊഫൈൽ",
    orders: "ഓർഡർ ചരിത്രം",
    language: "ഭാഷ",
    helpCentre: "സഹായ കേന്ദ്രം",
    terms: "നിബന്ധനകൾ",
    policies: "നയങ്ങൾ",
    licenses: "ലൈസൻസുകൾ",
    logout: "ലോഗ് ഔട്ട്",
    account: "അക്കൗണ്ട്"
  },
  Hindi: {
    welcome: "नमस्ते",
    home: "होम",
    fuelPricing: "ईंधन और मूल्य निर्धारण",
    deliveryAreas: "डिलिवरी क्षेत्र",
    orderFuel: "ईंधन ऑर्डर करें",
    profile: "प्रोफ़ाइल",
    orders: "ऑर्डर इतिहास",
    language: "भाषा",
    helpCentre: "सहायता केंद्र",
    terms: "നിയമങ്ങൾ",
    policies: "नीतियां",
    licenses: "लाइसेंस",
    logout: "लॉग आउट",
    account: "अकाउंट"
  }
};

export function LanguageProvider({ children }) {
  const [currentLanguage, setCurrentLanguage] = useState('English');

  const t = (key) => {
    return translations[currentLanguage]?.[key] || translations['English'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setCurrentLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}