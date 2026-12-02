import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { api } from '../services/api';
import { defaultAvatarProvider } from '../services/avatar/placeholderProvider';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => Promise<void>;
  t: (key: string, fallback?: string) => string;
  showLanguageModal: boolean;
  setShowLanguageModal: (show: boolean) => void;
  isFirstVisit: boolean;
  completeLanguageSelection: (lang: Language) => Promise<void>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = 'ai_guide_language';
const LANGUAGE_SELECTED_KEY = 'ai_guide_language_selected';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'hi' || saved === 'pa' || saved === 'en') {
      return saved;
    }
    return 'en';
  });

  const [showLanguageModal, setShowLanguageModal] = useState<boolean>(false);
  const [isFirstVisit, setIsFirstVisit] = useState<boolean>(false);

  useEffect(() => {
    // Check if student has already chosen a language
    const hasChosen = localStorage.getItem(LANGUAGE_SELECTED_KEY);
    if (!hasChosen) {
      setIsFirstVisit(true);
      setShowLanguageModal(true);
    }
    
    // Set initial HTML lang attribute
    document.documentElement.lang = language;
    updateAvatarLocale(language);
  }, []);

  const updateAvatarLocale = (lang: Language) => {
    const localeMap: Record<Language, string> = {
      en: 'en-US',
      hi: 'hi-IN',
      pa: 'pa-IN',
    };
    defaultAvatarProvider.initialize({ languageLocale: localeMap[lang] || 'en-US' });
  };

  const setLanguage = async (newLang: Language) => {
    setLanguageState(newLang);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, newLang);
    document.documentElement.lang = newLang;
    updateAvatarLocale(newLang);

    try {
      await api.setLanguage(newLang);
    } catch (err) {
      console.warn('Could not persist language to server:', err);
    }
  };

  const completeLanguageSelection = async (chosenLang: Language) => {
    localStorage.setItem(LANGUAGE_SELECTED_KEY, 'true');
    setIsFirstVisit(false);
    setShowLanguageModal(false);
    await setLanguage(chosenLang);
  };

  const t = (key: string, fallback?: string): string => {
    const translated = getTranslation(key, language);
    if (translated === key && fallback) {
      return fallback;
    }
    return translated;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        showLanguageModal,
        setShowLanguageModal,
        isFirstVisit,
        completeLanguageSelection,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
