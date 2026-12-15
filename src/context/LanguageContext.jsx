import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../constants/translations';

const LanguageContext = createContext();

// Saved choice first, then the browser language (French visitors get FR, everyone else EN)
const getInitialLanguage = () => {
    if (typeof window === 'undefined') return 'fr';
    const saved = localStorage.getItem('language');
    if (saved === 'fr' || saved === 'en') return saved;
    return (navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en';
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(getInitialLanguage);

    useEffect(() => {
        document.documentElement.lang = language;
        localStorage.setItem('language', language);
    }, [language]);

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'fr' ? 'en' : 'fr'));
    };

    const t = translations[language];

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
