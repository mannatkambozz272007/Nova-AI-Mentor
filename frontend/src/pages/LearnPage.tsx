import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Sparkles,
  ArrowRight,
  Award,
  Loader2
} from 'lucide-react';
import { CurriculumModule, StudentProfile } from '../types';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { ClassificationSimulator } from '../components/activities/ClassificationSimulator';
import { TokenVisualizer } from '../components/activities/TokenVisualizer';
import { PromptSandbox } from '../components/activities/PromptSandbox';
import { HallucinationDetector } from '../components/activities/HallucinationDetector';
import { FactCheckChecklist } from '../components/activities/FactCheckChecklist';
import { BiasSpotter } from '../components/activities/BiasSpotter';
import { QuizEngine } from '../components/quiz/QuizEngine';

interface LearnPageProps {
  initialModuleId?: number | null;
  profile: StudentProfile | null;
  onNavigateToQuiz?: (moduleId: number) => void;
}

export const LearnPage: React.FC<LearnPageProps> = ({
  initialModuleId,
  profile,
  onNavigateToQuiz,
}) => {
  const { language, t } = useLanguage();
  const [modules, setModules] = useState<CurriculumModule[]>([]);
  const [selectedModuleId, setSelectedModuleId] = useState<number>(initialModuleId || 1);
  const [activeTab, setActiveTab] = useState<'lesson' | 'activity' | 'quiz'>('lesson');
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const studentId = profile?.id || 'guest-student';

  useEffect(() => {
    loadCurriculum();
  }, [studentId, language]);

  useEffect(() => {
    if (initialModuleId) {
      setSelectedModuleId(initialModuleId);
    }
  }, [initialModuleId]);

  const loadCurriculum = async () => {
    try {
      setLoading(true);
      const res = await api.getCurriculum(studentId, language);
      setModules(res.modules);
    } catch (err) {
      console.error('Failed to load curriculum:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async (modId: number, currentStatus: boolean) => {
    try {
      await api.completeModule(modId, !currentStatus, studentId, language);
      setModules(prev => prev.map(m => m.id === modId ? { ...m, completed: !currentStatus } : m));
    } catch (err) {
      console.error('Error toggling complete:', err);
    }
  };

  const activeModule = modules.find(m => m.id === selectedModuleId) || modules[0];

  const categories = [
    'All',
    'Foundations',
    'Machine Learning',
    'Generative AI',
    'Prompting',
    'Critical Thinking',
    'Ethics & Society',
    'Practical Skills',
    'Creation & Capstone'
  ];

  const filteredModules = filterCategory === 'All'
    ? modules
    : modules.filter(m => m.category === filterCategory);

  const renderActivityComponent = (componentName: string, activityType: string) => {
    switch (componentName) {
      case 'ClassificationSimulator':
        return <ClassificationSimulator activityType={activityType} />;
      case 'TokenVisualizer':
        return <TokenVisualizer activityType={activityType} />;
      case 'PromptSandbox':
        return <PromptSandbox activityType={activityType} />;
      case 'HallucinationDetector':
        return <HallucinationDetector />;
      case 'FactCheckChecklist':
        return <FactCheckChecklist />;
      case 'BiasSpotter':
        return <BiasSpotter />;
      default:
        return <ClassificationSimulator />;
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-3">
        <Loader2 className="w-8 h-8 mx-auto text-lavender-600 animate-spin" />
        <p className="text-sm text-charcoal-500">
          {language === 'hi'
            ? 'पाठ्यक्रम मॉड्यूल लोड हो रहे हैं...'
            : language === 'pa'
            ? 'ਪਾਠਕ੍ਰਮ ਮੋਡੀਊਲ ਲੋਡ ਹੋ ਰਹੇ ਹਨ...'
            : 'Loading curriculum modules...'}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-lavender-50 text-lavender-700 border border-lavender-200">
          <BookOpen className="w-3.5 h-3.5 text-lavender-600" />
          <span>{t('learn.headerTitle', 'AI Literacy Curriculum')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-charcoal-900 tracking-tight">
          {t('landing.heroTitle1', 'From AI User')} {t('landing.heroTitle2', 'to AI Creator')}
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-600 max-w-2xl">
          {t('learn.headerSubtitle', '10 structured modules taking you from AI principles to hands-on creation and ethical responsibility.')}
        </p>
      </div>

      {/* Category Pills Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              filterCategory === cat
                ? 'bg-lavender-600 text-white shadow-xs'
                : 'bg-white border border-charcoal-200 text-charcoal-600 hover:bg-cream-100'
            }`}
          >
            {cat === 'All' ? (language === 'hi' ? 'सभी विषय' : language === 'pa' ? 'ਸਾਰੇ ਵਿਸ਼ੇ' : 'All') : cat}
          </button>
        ))}
      </div>

      {/* Main Layout: Left Sidebar Module Navigator & Right Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar (Modules list) */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-charcoal-200/80 p-4 shadow-soft space-y-2">
          <div className="px-3 py-2 flex items-center justify-between text-xs font-bold text-charcoal-400 uppercase tracking-wider">
            <span>{language === 'hi' ? 'सभी 10 मॉड्यूल' : language === 'pa' ? 'ਸਾਰੇ 10 ਮੋਡੀਊਲ' : 'All 10 Modules'}</span>
            <span>
              {modules.filter(m => m.completed).length} / {modules.length} {t('common.completed', 'Completed')}
            </span>
          </div>

          <div className="space-y-1.5 max-h-[750px] overflow-y-auto pr-1">
            {filteredModules.map((mod) => {
              const isSelected = mod.id === selectedModuleId;
              return (
                <div
                  key={mod.id}
                  onClick={() => {
                    setSelectedModuleId(mod.id);
                    setActiveTab('lesson');
                  }}
                  className={`p-3 rounded-2xl cursor-pointer transition-all flex items-start gap-3 border ${
                    isSelected
                      ? 'bg-lavender-50/80 border-lavender-500 shadow-soft'
                      : 'bg-white border-transparent hover:bg-cream-50 hover:border-charcoal-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleComplete(mod.id, !!mod.completed);
                    }}
                    className="mt-0.5 text-lavender-600 hover:text-lavender-800 transition-transform active:scale-90"
                    title={mod.completed ? 'Mark uncompleted' : 'Mark completed'}
                  >
                    {mod.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                    ) : (
                      <Circle className="w-5 h-5 text-charcoal-300 hover:text-lavender-500" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-[11px] mb-0.5">
                      <span className={`font-bold ${isSelected ? 'text-lavender-700' : 'text-charcoal-400'}`}>
                        {t('learn.module', 'Module')} {mod.id}
                      </span>
                      <span className="text-charcoal-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {mod.estimated_minutes}m
                      </span>
                    </div>
                    <h4 className={`text-xs font-bold leading-snug line-clamp-2 ${
                      isSelected ? 'text-lavender-950 font-extrabold' : 'text-charcoal-800'
                    }`}>
                      {mod.title}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Content Area: Module Details & Tabs */}
        {activeModule && (
          <div className="lg:col-span-8 bg-white rounded-3xl border border-charcoal-200/80 shadow-soft overflow-hidden">
            {/* Module Hero Banner */}
            <div className="p-6 sm:p-8 bg-gradient-to-r from-cream-50 via-lavender-50/50 to-white border-b border-charcoal-200/80 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-lavender-100 text-lavender-800">
                    {t('learn.module', 'Module')} {activeModule.id}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-cream-200 text-charcoal-700">
                    {activeModule.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white border border-charcoal-200 text-charcoal-600">
                    {activeModule.level}
                  </span>
                </div>

                <button
                  onClick={() => handleToggleComplete(activeModule.id, !!activeModule.completed)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeModule.completed
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-white border border-charcoal-200 text-charcoal-700 hover:bg-cream-100'
                  }`}
                >
                  <CheckCircle2 className={`w-4 h-4 ${activeModule.completed ? 'text-emerald-600' : 'text-charcoal-400'}`} />
                  <span>
                    {activeModule.completed
                      ? t('learn.completedBadge', 'Lesson Completed')
                      : t('learn.markComplete', 'Mark Module as Completed')}
                  </span>
                </button>
              </div>

              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-black text-charcoal-900 tracking-tight">
                  {activeModule.title}
                </h2>
                <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                  {activeModule.summary}
                </p>
              </div>

              {/* Tab Selector */}
              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => setActiveTab('lesson')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'lesson'
                      ? 'bg-lavender-600 text-white shadow-xs'
                      : 'bg-cream-100 text-charcoal-600 hover:bg-cream-200'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{language === 'hi' ? 'पाठ सामग्री' : language === 'pa' ? 'ਸਬਕ ਸਮੱਗਰੀ' : 'Lesson Content'}</span>
                </button>
                <button
                  onClick={() => setActiveTab('activity')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'activity'
                      ? 'bg-lavender-600 text-white shadow-xs'
                      : 'bg-cream-100 text-charcoal-600 hover:bg-cream-200'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t('learn.interactiveActivity', 'Hands-on Mini Activity')}</span>
                </button>
                <button
                  onClick={() => setActiveTab('quiz')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'quiz'
                      ? 'bg-lavender-600 text-white shadow-xs'
                      : 'bg-cream-100 text-charcoal-600 hover:bg-cream-200'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>{t('quiz.title', 'Knowledge Check Quiz')}</span>
                </button>
              </div>
            </div>

            {/* Tab 1: Lesson Content */}
            {activeTab === 'lesson' && (
              <div className="p-6 sm:p-8 space-y-8 animate-fadeIn">
                {/* Learning Objectives */}
                <div className="p-5 bg-lavender-50/60 rounded-2xl border border-lavender-200 space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-lavender-800 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-lavender-600" />
                    <span>{t('learn.objectives', 'Learning Objectives')}</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {activeModule.objectives.map((obj, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-charcoal-700 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-lavender-600 flex-shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Explanation */}
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-charcoal-900">
                    {t('learn.lessonContent', 'Core Lesson & Intuitive Explanation')}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed font-sans whitespace-pre-line">
                    {activeModule.explanation}
                  </p>
                </div>

                {/* Key Takeaways */}
                <div className="p-5 bg-cream-50 rounded-2xl border border-cream-200 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-700">
                    {t('learn.takeaways', 'Key Takeaways')}
                  </h4>
                  <ul className="space-y-1 text-xs sm:text-sm text-charcoal-600">
                    {activeModule.key_takeaways.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-lavender-600 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Practical Real-World Examples */}
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-charcoal-900">
                    {language === 'hi' ? 'वास्तविक व्यावहारिक उदाहरण' : language === 'pa' ? 'ਅਸਲ ਸੰਸਾਰ ਵਿਹਾਰਕ ਉਦਾਹਰਣਾਂ' : 'Real-World Practical Examples'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeModule.practical_examples.map((ex, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-charcoal-200/80 bg-white space-y-1 text-xs">
                        <span className="font-bold text-lavender-700">{ex.domain}</span>
                        <p className="text-charcoal-600 leading-relaxed">
                          {ex.description || ex.scenario || ex.good_prompt || ''}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Worked Example */}
                {activeModule.worked_example && (
                  <div className="p-5 bg-cream-50/60 rounded-2xl border border-cream-200 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-800">
                      {t('learn.workedExample', 'Interactive Worked Example')}: {activeModule.worked_example.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-charcoal-600 italic">
                      {activeModule.worked_example.scenario || activeModule.worked_example.prompt_prefix || activeModule.worked_example.ai_output || ''}
                    </p>
                    {activeModule.worked_example.lesson && (
                      <div className="p-3 bg-white rounded-xl border border-charcoal-200 text-xs text-charcoal-700 font-medium">
                        💡 <strong>{language === 'hi' ? 'महत्वपूर्ण सीख:' : language === 'pa' ? 'ਮੁੱਖ ਸਿੱਖਿਆ:' : 'Takeaway:'}</strong> {activeModule.worked_example.lesson}
                      </div>
                    )}
                  </div>
                )}

                {/* Bottom Navigation between tabs */}
                <div className="flex items-center justify-between pt-6 border-t border-charcoal-100">
                  <span className="text-xs text-charcoal-500">
                    {language === 'hi' ? 'सीख की परीक्षा लेने के लिए तैयार?' : language === 'pa' ? 'ਸਿੱਖਿਆ ਦੀ ਪਰਖ ਕਰਨ ਲਈ ਤਿਆਰ?' : 'Ready to test what you learned?'}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setActiveTab('activity')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-lavender-50 text-lavender-700 hover:bg-lavender-100 text-xs font-semibold cursor-pointer"
                    >
                      <span>{t('learn.interactiveActivity', 'Hands-on Mini Activity')}</span> <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setActiveTab('quiz')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-lavender-600 text-white hover:bg-lavender-700 text-xs font-semibold shadow-soft cursor-pointer"
                    >
                      <span>{t('learn.takeQuiz', 'Take Knowledge Check')}</span> <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Interactive Mini Activity */}
            {activeTab === 'activity' && (
              <div className="p-6 sm:p-8 space-y-6 animate-fadeIn">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-charcoal-900">
                    {activeModule.interactive_activity.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-600">
                    {activeModule.interactive_activity.instructions}
                  </p>
                </div>

                {renderActivityComponent(
                  activeModule.interactive_activity.component,
                  activeModule.interactive_activity.type
                )}

                <div className="text-right pt-4">
                  <button
                    onClick={() => setActiveTab('quiz')}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-lavender-600 text-white text-xs font-bold hover:bg-lavender-700 transition-colors shadow-soft cursor-pointer"
                  >
                    {language === 'hi' ? 'ज्ञान जांच पर आगे बढ़ें' : language === 'pa' ? 'ਗਿਆਨ ਪਰਖ \'ਤੇ ਅੱਗੇ ਵਧੋ' : 'Proceed to Knowledge Check'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Tab 3: Knowledge Check Quiz */}
            {activeTab === 'quiz' && (
              <div className="p-6 sm:p-8 space-y-6 animate-fadeIn">
                <QuizEngine
                  moduleId={activeModule.id}
                  studentId={studentId}
                  onGoToNextLesson={() => {
                    const nextId = activeModule.id < 10 ? activeModule.id + 1 : 1;
                    setSelectedModuleId(nextId);
                    setActiveTab('lesson');
                  }}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
