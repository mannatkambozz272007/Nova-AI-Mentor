import React, { useState, useEffect } from 'react';
import { Award, Clock, RotateCcw } from 'lucide-react';
import { StudentProfile } from '../types';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { QuizEngine } from '../components/quiz/QuizEngine';

interface QuizPageProps {
  initialModuleId?: number | null;
  profile: StudentProfile | null;
  onNavigate: (route: string, context?: any) => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({
  initialModuleId,
  profile,
  onNavigate,
}) => {
  const { language, t } = useLanguage();
  const [selectedModuleId, setSelectedModuleId] = useState<number>(initialModuleId || 1);
  const [history, setHistory] = useState<any[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const studentId = profile?.id || 'guest-student';

  const moduleTitles = [
    {
      id: 1,
      en: 'Intro to AI',
      hi: 'AI का परिचय',
      pa: 'AI ਦੀ ਜਾਣ-ਪਛਾਣ'
    },
    {
      id: 2,
      en: 'How AI Learns',
      hi: 'AI कैसे सीखता है',
      pa: 'AI ਕਿਵੇਂ ਸਿੱਖਦਾ ਹੈ'
    },
    {
      id: 3,
      en: 'ML Fundamentals',
      hi: 'मशीन लर्निंग के मूल सिद्धांत',
      pa: 'ਮਸ਼ੀਨ ਲਰਨਿੰਗ ਦੇ ਬੁਨਿਆਦੀ ਸਿਧਾਂਤ'
    },
    {
      id: 4,
      en: 'Generative AI & LLMs',
      hi: 'जेनरेटिव AI और LLMs',
      pa: 'ਜਨਰੇਟਿਵ AI ਅਤੇ LLMs'
    },
    {
      id: 5,
      en: 'Prompt Engineering',
      hi: 'प्रॉम्प्ट इंजीनियरिंग (CLEAR)',
      pa: 'ਪ੍ਰੋਂਪਟ ਇੰਜੀਨੀਅਰਿੰਗ (CLEAR)'
    },
    {
      id: 6,
      en: 'Limitations & Hallucinations',
      hi: 'सीमाएं और Hallucinations',
      pa: 'ਸੀਮਾਵਾਂ ਅਤੇ Hallucinations'
    },
    {
      id: 7,
      en: 'Fact-Checking & SIFT',
      hi: 'तथ्य-जांच और SIFT',
      pa: 'ਤੱਥ-ਪੜਤਾਲ ਅਤੇ SIFT'
    },
    {
      id: 8,
      en: 'Responsible & Ethical AI',
      hi: 'जिम्मेदार और नैतिक AI',
      pa: 'ਜ਼ਿੰਮੇਵਾਰ ਅਤੇ ਨੈਤਿਕ AI'
    },
    {
      id: 9,
      en: 'AI Tools & Applications',
      hi: 'AI टूल्स और अनुप्रयोग',
      pa: 'AI ਟੂਲਸ ਅਤੇ ਵਰਤੋਂ'
    },
    {
      id: 10,
      en: 'Building AI Projects',
      hi: 'अपना पहला AI प्रोजेक्ट',
      pa: 'ਆਪਣਾ ਪਹਿਲਾ AI ਪ੍ਰੋਜੈਕਟ'
    },
  ];

  useEffect(() => {
    loadHistory();
  }, [studentId]);

  const loadHistory = async () => {
    try {
      setLoadingHistory(true);
      const res = await api.getQuizHistory(studentId);
      setHistory(res.history || []);
    } catch (err) {
      console.warn('Could not load quiz history:', err);
    } finally {
      setLoadingHistory(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-lavender-50 text-lavender-700 border border-lavender-200">
          <Award className="w-3.5 h-3.5 text-lavender-600" />
          <span>{t('quiz.title', 'Knowledge Check Quiz')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-charcoal-900 tracking-tight">
          {language === 'hi'
            ? 'ज्ञान जांच और महारत केंद्र'
            : language === 'pa'
            ? 'ਗਿਆਨ ਪਰਖ ਅਤੇ ਮੁਹਾਰਤ ਕੇਂਦਰ'
            : 'Knowledge Checks & Mastery Hub'}
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-600 max-w-xl">
          {language === 'hi'
            ? 'सभी 10 मुख्य मॉड्यूल में अपनी समझ का परीक्षण करें। बैज अनलॉक करने के लिए 70%+ स्कोर करें।'
            : language === 'pa'
            ? 'ਸਾਰੇ 10 ਮੁੱਖ ਮੋਡੀਊਲਾਂ ਵਿੱਚ ਆਪਣੀ ਸਮਝ ਦੀ ਪਰਖ ਕਰੋ। ਬੈਜ ਅਨਲੌਕ ਕਰਨ ਲਈ 70%+ ਸਕੋਰ ਕਰੋ।'
            : 'Challenge your comprehension across all 10 core modules. Score 70%+ to unlock completion badges and advance to the next level.'}
        </p>
      </div>

      {/* Module Selector Pill Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
        {moduleTitles.map((m) => {
          const titleText = m[language] || m.en;
          return (
            <button
              key={m.id}
              onClick={() => setSelectedModuleId(m.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedModuleId === m.id
                  ? 'bg-lavender-600 text-white shadow-soft'
                  : 'bg-white border border-charcoal-200/80 text-charcoal-700 hover:bg-cream-100'
              }`}
            >
              {t('learn.module', 'Module')} {m.id}: {titleText}
            </button>
          );
        })}
      </div>

      {/* Main Quiz Runner Component */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <QuizEngine
            moduleId={selectedModuleId}
            studentId={studentId}
            onQuizCompleted={() => loadHistory()}
            onGoToNextLesson={() => {
              if (selectedModuleId < 10) {
                setSelectedModuleId(selectedModuleId + 1);
              } else {
                onNavigate('dashboard');
              }
            }}
          />
        </div>

        {/* Sidebar: Attempt History */}
        <div className="lg:col-span-4 p-5 bg-white rounded-3xl border border-charcoal-200/80 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-charcoal-900 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-charcoal-400" />
              <span>
                {language === 'hi' ? 'हालिया क्विज प्रयास' : language === 'pa' ? 'ਹਾਲੀਆ ਕੁਇਜ਼ ਯਤਨ' : 'Recent Quiz Attempts'}
              </span>
            </h3>
            <button
              onClick={loadHistory}
              title="Refresh History"
              className="p-1 text-charcoal-400 hover:text-charcoal-700 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {loadingHistory ? (
            <div className="py-6 text-center text-xs text-charcoal-400">{t('common.loading', 'Loading history...')}</div>
          ) : history.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <Award className="w-8 h-8 mx-auto text-charcoal-300" />
              <p className="text-xs text-charcoal-500">
                {language === 'hi'
                  ? 'अभी तक कोई प्रयास नहीं। अपना प्रदर्शन देखने के लिए क्विज पूरा करें!'
                  : language === 'pa'
                  ? 'ਅਜੇ ਕੋਈ ਯਤਨ ਨਹੀਂ। ਆਪਣਾ ਪ੍ਰਦਰਸ਼ਨ ਦੇਖਣ ਲਈ ਕੁਇਜ਼ ਮੁਕੰਮਲ ਕਰੋ!'
                  : 'No attempts yet. Finish a quiz to see your performance log here!'}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
              {history.map((att: any, idx: number) => (
                <div
                  key={idx}
                  onClick={() => setSelectedModuleId(att.module_id)}
                  className="p-3 rounded-xl border border-charcoal-200/70 hover:border-lavender-300 cursor-pointer bg-cream-50/40 text-xs transition-colors space-y-1"
                >
                  <div className="flex items-center justify-between font-bold text-charcoal-800">
                    <span>{t('learn.module', 'Module')} {att.module_id}</span>
                    <span className={att.passed ? 'text-emerald-700' : 'text-amber-700'}>
                      {att.score}/{att.total_questions} ({att.percentage}%)
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-charcoal-400">
                    <span>
                      {att.passed
                        ? (language === 'hi' ? '✓ उत्तीर्ण' : language === 'pa' ? '✓ ਪਾਸ' : '✓ Passed')
                        : (language === 'hi' ? 'समीक्षा अनुशंसित' : language === 'pa' ? 'ਸਮੀਖਿਆ ਦੀ ਸਿਫ਼ਾਰਸ਼' : 'Retry recommended')}
                    </span>
                    <span>{att.attempted_at ? new Date(att.attempted_at).toLocaleDateString() : ''}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
