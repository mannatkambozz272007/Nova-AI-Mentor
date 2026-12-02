import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2, Globe, Sparkles } from 'lucide-react';
import { AgeGroup, KnowledgeLevel, LearningGoal, LearningStyle, StudentProfile, Language } from '../../types';
import { api } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';

interface StudentProfileFormProps {
  onCompleted: (profile: StudentProfile) => void;
  onCancel?: () => void;
}

export const StudentProfileForm: React.FC<StudentProfileFormProps> = ({
  onCompleted,
  onCancel,
}) => {
  const { language, setLanguage, t } = useLanguage();

  const [step, setStep] = useState(1);
  const [name, setName] = useState('Alex');
  const [profileLang, setProfileLang] = useState<Language>(language);
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('16-18');
  const [knowledgeLevel, setKnowledgeLevel] = useState<KnowledgeLevel>('Beginner');
  const [toolFamiliarity, setToolFamiliarity] = useState('Casual (ChatGPT/Claude)');
  const [interests, setInterests] = useState<string[]>(['Technology']);
  const [learningGoal, setLearningGoal] = useState<LearningGoal>('Understand AI');
  const [learningStyle, setLearningStyle] = useState<LearningStyle>('Mixed');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const interestOptions = [
    { id: 'Technology', en: 'Technology', hi: 'प्रौद्योगिकी (Technology)', pa: 'ਤਕਨਾਲੋਜੀ (Technology)' },
    { id: 'Gaming', en: 'Gaming', hi: 'गेमिंग (Gaming)', pa: 'ਗੇਮਿੰਗ (Gaming)' },
    { id: 'Environment', en: 'Environment', hi: 'पर्यावरण (Environment)', pa: 'ਵਾਤਾਵਰਣ (Environment)' },
    { id: 'Art and Creativity', en: 'Art & Creativity', hi: 'कला और रचनात्मकता', pa: 'ਕਲਾ ਅਤੇ ਰਚਨਾਤਮਕਤਾ' },
    { id: 'Education', en: 'Education', hi: 'शिक्षा (Education)', pa: 'ਸਿੱਖਿਆ (Education)' },
    { id: 'Other', en: 'Other', hi: 'अन्य (Other)', pa: 'ਹੋਰ (Other)' },
  ];

  const toolOptions = [
    { id: 'Never used an AI tool', en: 'Never used an AI tool', hi: 'कभी किसी AI टूल का उपयोग नहीं किया', pa: 'ਕਦੇ ਕਿਸੇ AI ਟੂਲ ਦੀ ਵਰਤੋਂ ਨਹੀਂ ਕੀਤੀ' },
    { id: 'Casual (ChatGPT/Claude for quick questions)', en: 'Casual (ChatGPT/Claude for quick questions)', hi: 'सामान्य उपयोगकर्ता (त्वरित प्रश्नों के लिए ChatGPT/Claude)', pa: 'ਆਮ ਉਪਭੋਗਤਾ (ਛੋਟੇ ਸਵਾਲਾਂ ਲਈ ChatGPT/Claude)' },
    { id: 'Regular user (use AI weekly for homework or hobbies)', en: 'Regular user (use AI weekly for homework or hobbies)', hi: 'नियमित उपयोगकर्ता (गृहकार्य या शौक के लिए साप्ताहिक उपयोग)', pa: 'ਨਿਯਮਿਤ ਉਪਭੋਗਤਾ (ਹੋਮਵਰਕ ਜਾਂ ਸ਼ੌਕ ਲਈ ਹਫ਼ਤਾਵਾਰੀ ਵਰਤੋਂ)' },
    { id: 'Creator (have tried building prompts or simple AI tools)', en: 'Creator (have tried building prompts or simple AI tools)', hi: 'निर्माता (प्रॉम्प्ट या सरल AI टूल्स बनाने की कोशिश की है)', pa: 'ਸਿਰਜਣਹਾਰ (ਪ੍ਰੋਂਪਟ ਜਾਂ ਸਰਲ AI ਟੂਲ ਬਣਾਉਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕੀਤੀ ਹੈ)' },
  ];

  const toggleInterest = (item: string) => {
    setInterests(prev => {
      if (prev.includes(item)) {
        return prev.length > 1 ? prev.filter(i => i !== item) : prev;
      } else {
        return [...prev, item];
      }
    });
  };

  const handleNext = () => {
    setError(null);
    if (step === 1 && !ageGroup) {
      setError(language === 'hi' ? 'कृपया अपना आयु वर्ग चुनें' : language === 'pa' ? 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਉਮਰ ਵਰਗ ਚੁਣੋ' : 'Please select your age group');
      return;
    }
    if (step < 4) {
      setStep(prev => prev + 1);
    } else {
      submitProfile();
    }
  };

  const handleBack = () => {
    setError(null);
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  const handleLangChange = async (newLang: Language) => {
    setProfileLang(newLang);
    await setLanguage(newLang);
  };

  const submitProfile = async () => {
    try {
      setLoading(true);
      setError(null);

      const payload = {
        id: 'guest-student',
        name: name.trim() || 'Explorer',
        age_group: ageGroup,
        knowledge_level: knowledgeLevel,
        tool_familiarity: toolFamiliarity,
        interests: interests.join(', '),
        learning_goal: learningGoal,
        learning_style: learningStyle,
        language: profileLang,
      };

      await api.saveProfile(payload);
      const res = await api.getProfile('guest-student');
      if (res.profile) {
        onCompleted(res.profile);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to save profile');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async () => {
    try {
      setLoading(true);
      await api.seedDemoProfile();
      const res = await api.getProfile('guest-student');
      if (res.profile) {
        onCompleted(res.profile);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load demo profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 sm:p-8 bg-white rounded-3xl border border-charcoal-200/80 shadow-card space-y-6">
      {/* Stepper Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-charcoal-500 uppercase tracking-wider">
          <span>{t('onboard.title', 'Personalize Your AI Learning Journey')}</span>
          <span>
            {language === 'hi' ? `चरण ${step} / 4` : language === 'pa' ? `ਕਦਮ ${step} / 4` : `Step ${step} of 4`}
          </span>
        </div>
        <div className="w-full bg-cream-200 rounded-full h-2 overflow-hidden flex gap-1">
          {[1, 2, 3, 4].map(s => (
            <div
              key={s}
              className={`h-full flex-1 rounded-full transition-all duration-300 ${
                s <= step ? 'bg-lavender-600' : 'bg-cream-300'
              }`}
            />
          ))}
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
          {error}
        </div>
      )}

      {/* Step 1: Age, Identity & Language */}
      {step === 1 && (
        <div className="space-y-5 animate-fadeIn">
          <div>
            <h3 className="text-xl font-bold text-charcoal-900">
              {language === 'hi'
                ? 'AI Guide में आपका स्वागत है!'
                : language === 'pa'
                ? 'AI Guide ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ!'
                : 'Welcome to AI Guide!'}
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              {t('onboard.subtitle', 'Tell us a bit about yourself so Nova can adapt lesson recommendations and pacing to your interests.')}
            </p>
          </div>

          {/* Language Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-charcoal-700 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-lavender-600" />
              <span>{t('onboard.languageLabel', 'Preferred Learning Language')}</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { code: 'en' as Language, label: 'English', script: 'English' },
                { code: 'hi' as Language, label: 'हिन्दी', script: 'Hindi' },
                { code: 'pa' as Language, label: 'ਪੰਜਾਬੀ', script: 'Punjabi' },
              ].map(item => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleLangChange(item.code)}
                  className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    profileLang === item.code
                      ? 'bg-lavender-50 border-lavender-600 text-lavender-900 font-bold shadow-xs'
                      : 'bg-white border-charcoal-200 text-charcoal-700 hover:border-lavender-300'
                  }`}
                >
                  <span className="text-sm font-bold block">{item.label}</span>
                  <span className="text-[10px] text-charcoal-500 font-medium">{item.script}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-charcoal-700">
              {t('onboard.nameLabel', 'Your Name or Explorer Handle')}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Maya, Jordan, Alex"
              className="w-full px-4 py-2.5 rounded-xl border border-charcoal-200 focus:outline-none focus:ring-2 focus:ring-lavender-500 text-sm text-charcoal-800"
            />
          </div>

          {/* Age Group */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-charcoal-700">
              {t('onboard.ageLabel', 'Age Group')}
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(['13-15', '16-18'] as AgeGroup[]).map((ag) => (
                <button
                  key={ag}
                  type="button"
                  onClick={() => setAgeGroup(ag)}
                  className={`p-4 rounded-xl border text-center transition-all cursor-pointer ${
                    ageGroup === ag
                      ? 'bg-lavender-50 border-lavender-600 text-lavender-900 font-bold shadow-xs'
                      : 'bg-white border-charcoal-200 text-charcoal-700 hover:border-lavender-300'
                  }`}
                >
                  <span className="text-base block mb-0.5">
                    {ag} {language === 'hi' ? 'वर्ष' : language === 'pa' ? 'ਸਾਲ' : 'years old'}
                  </span>
                  <span className="text-xs text-charcoal-500 font-normal">
                    {ag === '13-15'
                      ? (language === 'hi' ? 'माध्यमिक / शुरुआती हाई स्कूल' : language === 'pa' ? 'ਮਿਡਲ / ਸ਼ੁਰੂਆਤੀ ਹਾਈ ਸਕੂਲ' : 'Middle School / Early High')
                      : (language === 'hi' ? 'सीनियर सेकंडरी स्कूल' : language === 'pa' ? 'ਸੀਨੀਅਰ ਸੈਕੰਡਰੀ ਸਕੂਲ' : 'Upper High School')}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Knowledge & Familiarity */}
      {step === 2 && (
        <div className="space-y-5 animate-fadeIn">
          <div>
            <h3 className="text-xl font-bold text-charcoal-900">
              {t('onboard.levelLabel', 'Current AI Knowledge Level')}
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              {language === 'hi'
                ? 'कोई गलत उत्तर नहीं है! नोवा आपकी शुरुआत के अनुसार पाठों को अनुकूलित करती है।'
                : language === 'pa'
                ? 'ਕੋਈ ਗਲਤ ਜਵਾਬ ਨਹੀਂ ਹੈ! ਨੋਵਾ ਤੁਹਾਡੀ ਸ਼ੁਰੂਆਤ ਅਨੁਸਾਰ ਸਬਕਾਂ ਨੂੰ ਤਿਆਰ ਕਰਦੀ ਹੈ।'
                : "There are no wrong answers! Nova adjusts lessons to match where you're starting from."}
            </p>
          </div>

          <div className="space-y-2">
            <div className="grid grid-cols-3 gap-2">
              {[
                { lvl: 'Beginner' as KnowledgeLevel, label: t('common.beginner', 'Beginner') },
                { lvl: 'Intermediate' as KnowledgeLevel, label: t('common.intermediate', 'Intermediate') },
                { lvl: 'Advanced' as KnowledgeLevel, label: t('common.advanced', 'Advanced') },
              ].map(({ lvl, label }) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setKnowledgeLevel(lvl)}
                  className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                    knowledgeLevel === lvl
                      ? 'bg-lavender-50 border-lavender-600 text-lavender-900 font-bold'
                      : 'bg-white border-charcoal-200 text-charcoal-700 hover:border-lavender-300'
                  }`}
                >
                  <span className="text-xs sm:text-sm block">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-charcoal-700">
              {language === 'hi' ? 'AI टूल्स के साथ अनुभव' : language === 'pa' ? 'AI ਟੂਲਸ ਨਾਲ ਅਨੁਭਵ' : 'Experience with AI Tools'}
            </label>
            <div className="space-y-2">
              {toolOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setToolFamiliarity(opt.id)}
                  className={`w-full p-3 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${
                    toolFamiliarity === opt.id
                      ? 'bg-lavender-50 border-lavender-600 text-lavender-900 font-medium shadow-xs'
                      : 'bg-white border-charcoal-200 text-charcoal-700 hover:border-lavender-300'
                  }`}
                >
                  {opt[profileLang] || opt.en}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Interests */}
      {step === 3 && (
        <div className="space-y-5 animate-fadeIn">
          <div>
            <h3 className="text-xl font-bold text-charcoal-900">
              {t('onboard.interestsLabel', 'Primary Passions & Interests (Select multiple)')}
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              {language === 'hi'
                ? 'नोवा आपकी रुचियों से जुड़े व्यावहारिक उदाहरणों और प्रोजेक्ट्स की सिफारिश करेगी।'
                : language === 'pa'
                ? 'ਨੋਵਾ ਤੁਹਾਡੀਆਂ ਰੁਚੀਆਂ ਨਾਲ ਜੁੜੀਆਂ ਵਿਹਾਰਕ ਉਦਾਹਰਣਾਂ ਅਤੇ ਪ੍ਰੋਜੈਕਟਾਂ ਦੀ ਸਿਫਾਰਸ਼ ਕਰੇਗੀ।'
                : 'Nova will use practical examples and recommend hands-on projects related to your interests.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {interestOptions.map((item) => {
              const isSelected = interests.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleInterest(item.id)}
                  className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-lavender-50 border-lavender-600 text-lavender-900 font-semibold shadow-xs'
                      : 'bg-white border-charcoal-200 text-charcoal-700 hover:border-lavender-300'
                  }`}
                >
                  <span>{item[profileLang] || item.en}</span>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-lavender-600" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 4: Goals & Learning Style */}
      {step === 4 && (
        <div className="space-y-5 animate-fadeIn">
          <div>
            <h3 className="text-xl font-bold text-charcoal-900">
              {t('onboard.goalsLabel', 'What is your primary AI goal?')}
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              {language === 'hi' ? 'इस समय आपका मुख्य लक्ष्य क्या है?' : language === 'pa' ? 'ਇਸ ਸਮੇਂ ਤੁਹਾਡਾ ਮੁੱਖ ਟੀਚਾ ਕੀ ਹੈ?' : 'What is your primary milestone right now?'}
            </p>
          </div>

          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'Understand AI' as LearningGoal, label: t('onboard.goalUnderstand', 'Understand how AI works under the hood') },
                { id: 'Use AI tools' as LearningGoal, label: t('onboard.goalTools', 'Learn to use AI tools effectively for school') },
                { id: 'Learn prompting' as LearningGoal, label: t('onboard.goalPrompting', 'Master prompt engineering and clarity') },
                { id: 'Build AI projects' as LearningGoal, label: t('onboard.goalProjects', 'Build hands-on practical AI projects') },
              ].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setLearningGoal(g.id)}
                  className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${
                    learningGoal === g.id
                      ? 'bg-lavender-50 border-lavender-600 text-lavender-900 font-semibold'
                      : 'bg-white border-charcoal-200 text-charcoal-700 hover:border-lavender-300'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-charcoal-700">
              {t('onboard.stylesLabel', 'Preferred Learning Style')}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'Examples' as LearningStyle, label: language === 'hi' ? 'उदाहरणों द्वारा' : language === 'pa' ? 'ਉਦਾਹਰਣਾਂ ਰਾਹੀਂ' : 'Examples' },
                { id: 'Visual explanations' as LearningStyle, label: language === 'hi' ? 'दृश्य व्याख्या' : language === 'pa' ? 'ਦ੍ਰਿਸ਼ਟੀਗਤ ਵਿਆਖਿਆ' : 'Visual explanations' },
                { id: 'Practice' as LearningStyle, label: language === 'hi' ? 'व्यावहारिक अभ्यास' : language === 'pa' ? 'ਵਿਹਾਰਕ ਅਭਿਆਸ' : 'Practice' },
                { id: 'Mixed' as LearningStyle, label: language === 'hi' ? 'मिश्रित दृष्टिकोण' : language === 'pa' ? 'ਮਿਸ਼ਰਤ ਨਜ਼ਰੀਆ' : 'Mixed' },
              ].map((ls) => (
                <button
                  key={ls.id}
                  type="button"
                  onClick={() => setLearningStyle(ls.id)}
                  className={`p-3 rounded-xl border text-center text-xs transition-all cursor-pointer ${
                    learningStyle === ls.id
                      ? 'bg-lavender-50 border-lavender-600 text-lavender-900 font-semibold'
                      : 'bg-white border-charcoal-200 text-charcoal-700 hover:border-lavender-300'
                  }`}
                >
                  {ls.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Controls & Demo shortcut */}
      <div className="pt-4 border-t border-charcoal-200/60 flex items-center justify-between gap-3">
        {step > 1 ? (
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-charcoal-200 text-xs sm:text-sm font-semibold text-charcoal-600 hover:bg-cream-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> {t('common.back', 'Back')}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleQuickDemo}
            className="text-xs text-lavender-700 hover:underline font-semibold cursor-pointer"
          >
            ⚡ {language === 'hi' ? 'नमूना छात्र प्रोफ़ाइल लोड करें' : language === 'pa' ? 'ਨਮੂਨਾ ਵਿਦਿਆਰਥੀ ਪ੍ਰੋਫਾਈਲ ਲੋਡ ਕਰੋ' : 'Load Sample Student Demo'}
          </button>
        )}

        <button
          type="button"
          disabled={loading}
          onClick={handleNext}
          className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-lavender-600 text-white text-xs sm:text-sm font-semibold hover:bg-lavender-700 transition-colors shadow-soft cursor-pointer"
        >
          {loading
            ? t('common.loading', 'Loading...')
            : step === 4
            ? t('onboard.submitBtn', 'Complete Setup & Enter Dashboard')
            : t('common.next', 'Next')}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
