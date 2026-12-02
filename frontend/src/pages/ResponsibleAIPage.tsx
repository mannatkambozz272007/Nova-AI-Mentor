import React, { useState, useEffect } from 'react';
import { ShieldCheck, SearchCheck, ShieldAlert, Scale, GraduationCap, Video, UserCheck, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { ResponsibleAITopic } from '../types';

export const ResponsibleAIPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [topics, setTopics] = useState<ResponsibleAITopic[]>([]);
  const [loading, setLoading] = useState(true);
  const [scenarioChoices, setScenarioChoices] = useState<Record<string, number>>({});

  useEffect(() => {
    setLoading(true);
    api.getResponsibleTopics(language)
      .then(res => setTopics(res.topics || []))
      .catch(err => console.error('Failed to load responsible topics:', err))
      .finally(() => setLoading(false));
  }, [language]);

  const handleSelectOption = (topicId: string, optionIndex: number) => {
    setScenarioChoices(prev => ({
      ...prev,
      [topicId]: optionIndex
    }));
  };

  const getTopicIcon = (id: string) => {
    if (id.includes('hallucination')) return SearchCheck;
    if (id.includes('privacy')) return ShieldAlert;
    if (id.includes('bias')) return Scale;
    if (id.includes('academic')) return GraduationCap;
    if (id.includes('deepfake')) return Video;
    return UserCheck;
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-3">
        <Loader2 className="w-8 h-8 mx-auto text-lavender-600 animate-spin" />
        <p className="text-sm text-charcoal-500">
          {language === 'hi' ? 'जिम्मेदार AI केंद्र लोड हो रहा है...' : language === 'pa' ? 'ਜ਼ਿੰਮੇਵਾਰ AI ਕੇਂਦਰ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...' : 'Loading Responsible AI Centre...'}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 animate-fadeIn">
      {/* Header */}
      <div className="space-y-3 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-lavender-50 text-lavender-700 border border-lavender-200">
          <ShieldCheck className="w-3.5 h-3.5 text-lavender-600" />
          <span>{t('nav.responsibleAi', 'Ethics & Critical Thinking')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-charcoal-900 tracking-tight">
          {t('responsible.headerTitle', 'Responsible & Ethical AI')}
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
          {t('responsible.headerSubtitle', 'Explore realistic ethical dilemmas: hallucinations, privacy, bias, deepfakes, and human accountability.')}
        </p>
      </div>

      {/* Topics Grid */}
      <div className="space-y-8">
        {topics.map((item) => {
          const Icon = getTopicIcon(item.id);
          const userChoice = scenarioChoices[item.id];
          const hasChosen = userChoice !== undefined;

          return (
            <div
              key={item.id}
              className="p-6 sm:p-8 bg-white rounded-3xl border border-charcoal-200/80 shadow-soft space-y-6"
            >
              {/* Header */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-lavender-50 text-lavender-700 border border-lavender-200 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg sm:text-xl font-bold text-charcoal-900">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">{item.summary}</p>
                </div>
              </div>

              {/* Core Principles */}
              <div className="p-4 bg-cream-50 rounded-2xl border border-cream-200 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-700">
                  {t('responsible.corePrinciples', 'Core Principles')}
                </h4>
                <ul className="space-y-1.5 text-xs text-charcoal-600">
                  {item.core_principles.map((principle: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-lavender-600 font-bold">•</span>
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Dilemma Scenario */}
              {item.scenario && (
                <div className="p-5 bg-lavender-50/50 rounded-2xl border border-lavender-200 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-lavender-700 bg-lavender-100 px-2 py-0.5 rounded">
                      {t('responsible.dilemmaScenario', 'Interactive Ethical Dilemma')}
                    </span>
                    <h4 className="text-sm font-bold text-charcoal-900 pt-1">{item.scenario.title}</h4>
                    <p className="text-xs text-charcoal-700 leading-relaxed">{item.scenario.situation}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-charcoal-700">
                      {t('responsible.makeChoice', 'What would you do?')}
                    </p>
                    <div className="space-y-2">
                      {item.scenario.options.map((opt: any, optIdx: number) => {
                        const isSelected = userChoice === optIdx;
                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectOption(item.id, optIdx)}
                            className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex items-start gap-2.5 cursor-pointer ${
                              isSelected
                                ? opt.correct
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-medium'
                                  : 'bg-rose-50 border-rose-300 text-rose-900'
                                : 'bg-white border-charcoal-200 hover:border-lavender-300 text-charcoal-700'
                            }`}
                          >
                            <span className={`w-4 h-4 rounded-full border flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5 ${
                              isSelected
                                ? opt.correct ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-rose-600 text-white border-rose-600'
                                : 'border-charcoal-300 text-charcoal-500'
                            }`}>
                              {optIdx + 1}
                            </span>
                            <span className="flex-1 leading-relaxed">{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {hasChosen && (
                    <div className={`p-3.5 rounded-xl border text-xs animate-fadeIn ${
                      item.scenario.options[userChoice].correct
                        ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50/80 border-amber-200 text-amber-900'
                    }`}>
                      <div className="font-bold flex items-center gap-1.5 mb-1">
                        {item.scenario.options[userChoice].correct ? (
                          <><CheckCircle2 className="w-4 h-4 text-emerald-600" /> {language === 'hi' ? 'जिम्मेदार निर्णय' : language === 'pa' ? 'ਜ਼ਿੰਮੇਵਾਰ ਫੈਸਲਾ' : 'Responsible Decision'}</>
                        ) : (
                          <><AlertCircle className="w-4 h-4 text-amber-600" /> {language === 'hi' ? 'नैतिक चूक चेतावनी' : language === 'pa' ? 'ਨੈਤਿਕ ਗਲਤੀ ਚੇਤਾਵਨੀ' : 'Ethical Misstep Alert'}</>
                        )}
                      </div>
                      <p className="leading-relaxed">{item.scenario.options[userChoice].debrief}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
