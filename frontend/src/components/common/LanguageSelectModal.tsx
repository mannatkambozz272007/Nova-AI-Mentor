import React, { useState } from 'react';
import { Globe, Check, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { Language } from '../../types';

interface LanguageSelectModalProps {
  isOpen: boolean;
  onClose?: () => void;
  isFirstVisit?: boolean;
}

export const LanguageSelectModal: React.FC<LanguageSelectModalProps> = ({
  isOpen,
  onClose,
  isFirstVisit = false,
}) => {
  const { language, completeLanguageSelection } = useLanguage();
  const [selected, setSelected] = useState<Language>(language);

  if (!isOpen) return null;

  const languages: Array<{
    code: Language;
    nativeName: string;
    englishName: string;
    description: string;
    tagline: string;
    scriptBadge: string;
  }> = [
    {
      code: 'en',
      nativeName: 'English',
      englishName: 'English',
      description: 'Learn in English with global AI terminology, clear analogies, and interactive activities.',
      tagline: 'Learn in English',
      scriptBadge: 'Latin Script',
    },
    {
      code: 'hi',
      nativeName: 'हिन्दी',
      englishName: 'Hindi',
      description: 'हिंदी में सीखें (देवनागरी लिपि में सरल मार्गदर्शन, स्पष्ट व्याख्या और व्यावहारिक उदाहरण)।',
      tagline: 'हिंदी में सीखें',
      scriptBadge: 'देवनागरी लिपि (Devanagari)',
    },
    {
      code: 'pa',
      nativeName: 'ਪੰਜਾਬੀ',
      englishName: 'Punjabi',
      description: 'ਪੰਜਾਬੀ ਵਿੱਚ ਸਿੱਖੋ (ਗੁਰਮੁਖੀ ਲਿਪੀ ਵਿੱਚ ਸਰਲ ਸਮਝੌਤੀ, ਵਿਹਾਰਕ ਉਦਾਹਰਣਾਂ ਅਤੇ ਮਾਰਗਦਰਸ਼ਨ)।',
      tagline: 'ਪੰਜਾਬੀ ਵਿੱਚ ਸਿੱਖੋ',
      scriptBadge: 'ਗੁਰਮੁਖੀ ਲਿਪੀ (Gurmukhi)',
    },
  ];

  const handleConfirm = async () => {
    await completeLanguageSelection(selected);
    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-cream-50 border border-charcoal-200 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-elevated relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-lavender-300/30 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-lavender-100 border border-lavender-200 text-lavender-700 flex items-center justify-center shadow-xs">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-charcoal-900 tracking-tight">
                {selected === 'hi' ? 'सीखने की भाषा चुनें' : selected === 'pa' ? 'ਸਿੱਖਣ ਦੀ ਭਾਸ਼ਾ ਚੁਣੋ' : 'Choose Your Learning Language'}
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-600 mt-0.5">
                {selected === 'hi'
                  ? 'अपनी पसंदीदा भाषा चुनें। आप इसे कभी भी बदल सकते हैं।'
                  : selected === 'pa'
                  ? 'ਆਪਣੀ ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ ਚੁਣੋ। ਤੁਸੀਂ ਇਸਨੂੰ ਕਦੇ ਵੀ ਬਦਲ ਸਕਦੇ ਹੋ।'
                  : 'Select your preferred learning language. You can change this anytime.'}
              </p>
            </div>
          </div>

          {!isFirstVisit && onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-charcoal-400 hover:text-charcoal-700 hover:bg-cream-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Language Selection Cards */}
        <div className="space-y-3 mb-6">
          {languages.map((lang) => {
            const isChosen = selected === lang.code;
            return (
              <div
                key={lang.code}
                onClick={() => setSelected(lang.code)}
                className={`relative p-4 sm:p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                  isChosen
                    ? 'border-lavender-600 bg-lavender-50/70 shadow-soft scale-[1.01]'
                    : 'border-charcoal-200/80 bg-white hover:border-lavender-300 hover:bg-cream-100/60'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 pr-3">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-lg sm:text-xl font-extrabold text-charcoal-900">
                        {lang.nativeName}
                      </span>
                      {lang.code !== 'en' && (
                        <span className="text-xs font-semibold text-charcoal-500">
                          ({lang.englishName})
                        </span>
                      )}
                      <span className="inline-block px-2 py-0.5 text-[10px] font-bold rounded-md bg-cream-200 text-charcoal-700 border border-charcoal-300/40">
                        {lang.scriptBadge}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-lavender-700 mb-1">
                      {lang.tagline}
                    </p>
                    <p className="text-xs text-charcoal-600 leading-relaxed">
                      {lang.description}
                    </p>
                  </div>

                  {/* Radio Indicator */}
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 transition-colors ${
                      isChosen
                        ? 'border-lavender-600 bg-lavender-600 text-white'
                        : 'border-charcoal-300 bg-white'
                    }`}
                  >
                    {isChosen && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Technical Notice Banner */}
        <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5 mb-6">
          <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {selected === 'hi' ? (
              <span>
                <strong>महत्वपूर्ण:</strong> मूल तकनीकी शब्द (जैसे AI, Machine Learning, Prompt, Token, Neural Network) समझ में सरलता और वैश्विक मानकों के लिए अंग्रेजी/लिप्यंतरण में रखे गए हैं।
              </span>
            ) : selected === 'pa' ? (
              <span>
                <strong>ਮਹੱਤਵਪੂਰਨ:</strong> ਮੁੱਖ ਤਕਨੀਕੀ ਸ਼ਬਦ (ਜਿਵੇਂ AI, Machine Learning, Prompt, Token, Neural Network) ਸਮਝਣ ਵਿੱਚ ਆਸਾਨੀ ਅਤੇ ਗਲੋਬਲ ਮਿਆਰਾਂ ਲਈ ਅੰਗਰੇਜ਼ੀ/ਲਿਪੀਅੰਤਰਨ ਵਿੱਚ ਰੱਖੇ ਗਏ ਹਨ।
              </span>
            ) : (
              <span>
                <strong>Pedagogical Standard:</strong> Core computer science terminology (AI, Machine Learning, Prompt, Token, Neural Network) is maintained in standard notation with intuitive teen-friendly explanations.
              </span>
            )}
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={handleConfirm}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-lavender-700 to-lavender-600 text-white font-bold text-sm sm:text-base hover:from-lavender-800 hover:to-lavender-700 transition-all shadow-soft flex items-center justify-center gap-2 group cursor-pointer"
        >
          <span>
            {selected === 'hi'
              ? 'हिंदी में जारी रखें'
              : selected === 'pa'
              ? 'ਪੰਜਾਬੀ ਵਿੱਚ ਜਾਰੀ ਰੱਖੋ'
              : 'Continue in English'}
          </span>
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </button>
      </div>
    </div>
  );
};
