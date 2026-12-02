import React, { useState } from 'react';
import { Settings, Globe, Volume2, RotateCcw, X, Check, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { Language } from '../../types';
import { api } from '../../services/api';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProfileReset?: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onProfileReset,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [selectedLang, setSelectedLang] = useState<Language>(language);
  const [resetConfirming, setResetConfirming] = useState<boolean>(false);
  const [resetting, setResetting] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSaveLanguage = async (newLang: Language) => {
    setSelectedLang(newLang);
    await setLanguage(newLang);
  };

  const handleResetData = async () => {
    setResetting(true);
    try {
      await api.resetProfile('guest-student');
      localStorage.removeItem('ai_guide_language_selected');
      if (onProfileReset) {
        onProfileReset();
      }
      onClose();
    } catch (err) {
      console.error('Reset failed:', err);
    } finally {
      setResetting(false);
      setResetConfirming(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-cream-50 border border-charcoal-200 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-elevated relative">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-charcoal-200 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-lavender-100 text-lavender-700 flex items-center justify-center">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-charcoal-900">
                {t('settings.title', 'Learning Preferences & Settings')}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-charcoal-400 hover:text-charcoal-700 hover:bg-cream-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language Selection */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-4 h-4 text-lavender-600" />
            <h3 className="text-sm font-bold text-charcoal-800">
              {t('settings.switchLanguage', 'Switch Learning Language')}
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {[
              { code: 'en' as Language, label: 'English', sub: 'Learn in English' },
              { code: 'hi' as Language, label: 'हिन्दी (Hindi)', sub: 'हिंदी में सीखें (Devanagari)' },
              { code: 'pa' as Language, label: 'ਪੰਜਾਬੀ (Punjabi)', sub: 'ਪੰਜਾਬੀ ਵਿੱਚ ਸਿੱਖੋ (Gurmukhi)' },
            ].map((item) => {
              const active = selectedLang === item.code;
              return (
                <button
                  key={item.code}
                  onClick={() => handleSaveLanguage(item.code)}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-lavender-600 bg-lavender-50/80 shadow-xs'
                      : 'border-charcoal-200 bg-white hover:border-lavender-300'
                  }`}
                >
                  <div>
                    <span className="text-sm font-extrabold text-charcoal-900 block">
                      {item.label}
                    </span>
                    <span className="text-xs text-charcoal-500 font-medium">
                      {item.sub}
                    </span>
                  </div>
                  {active && (
                    <div className="w-5 h-5 rounded-full bg-lavender-600 text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Data Reset Section */}
        <div className="pt-4 border-t border-charcoal-200">
          <div className="flex items-center gap-2 mb-2">
            <RotateCcw className="w-4 h-4 text-rose-600" />
            <h3 className="text-sm font-bold text-charcoal-800">
              {t('settings.resetProfile', 'Reset Progress & Data')}
            </h3>
          </div>
          <p className="text-xs text-charcoal-500 mb-3 leading-relaxed">
            {t('settings.resetWarning', 'This will clear all completed modules, quiz scores, and streak data.')}
          </p>

          {resetConfirming ? (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 space-y-2">
              <div className="flex items-center gap-2 text-rose-800 text-xs font-bold">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Are you sure? This action cannot be undone.</span>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={handleResetData}
                  disabled={resetting}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 disabled:opacity-50"
                >
                  {resetting ? 'Resetting...' : 'Yes, Reset Everything'}
                </button>
                <button
                  onClick={() => setResetConfirming(false)}
                  className="px-3 py-1.5 rounded-lg border border-charcoal-300 text-xs font-semibold text-charcoal-700 hover:bg-cream-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setResetConfirming(true)}
              className="px-3.5 py-2 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t('settings.resetBtn', 'Reset All Data')}</span>
            </button>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-charcoal-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-charcoal-800 text-white text-xs font-bold hover:bg-charcoal-900 transition-colors shadow-soft"
          >
            {t('settings.saveClose', 'Save & Close')}
          </button>
        </div>
      </div>
    </div>
  );
};
