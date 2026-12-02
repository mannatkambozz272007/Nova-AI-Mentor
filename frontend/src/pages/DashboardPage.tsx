import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Award,
  Flame,
  ArrowRight,
  RotateCcw,
  Hammer,
  ShieldCheck,
  Clock,
  Compass,
  Loader2
} from 'lucide-react';
import { StudentProfile, RecommendationResponse } from '../types';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

interface DashboardPageProps {
  profile: StudentProfile | null;
  onNavigate: (route: string, context?: any) => void;
  onOpenOnboarding: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  profile,
  onNavigate,
  onOpenOnboarding,
}) => {
  const { language, t } = useLanguage();
  const [data, setData] = useState<(RecommendationResponse & { recent_activities: any[] }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboard();
  }, [profile, language]);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError(null);
      const studentId = profile?.id || 'guest-student';
      const dashboardData = await api.getDashboardSummary(studentId, language);
      setData(dashboardData);
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-3">
        <Loader2 className="w-8 h-8 mx-auto text-lavender-600 animate-spin" />
        <p className="text-sm text-charcoal-500">
          {language === 'hi'
            ? 'आपकी व्यक्तिगत सीखने की योजना तैयार हो रही है...'
            : language === 'pa'
            ? 'ਤੁਹਾਡੀ ਨਿੱਜੀ ਸਿੱਖਣ ਯੋਜਨਾ ਤਿਆਰ ਹੋ ਰਹੀ ਹੈ...'
            : 'Calculating your personalized learning path...'}
        </p>
      </div>
    );
  }

  const rec = data?.recommended_lesson;
  const recentActivities = data?.recent_activities || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-cream-50 via-lavender-50 to-white rounded-3xl border border-charcoal-200/80 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-lavender-100 text-lavender-800">
            <Sparkles className="w-3.5 h-3.5 text-lavender-600" />
            <span>
              {language === 'hi' ? 'सक्रिय शिक्षार्थी प्रोफ़ाइल' : language === 'pa' ? 'ਸਰਗਰਮ ਸਿੱਖਿਆਰਥੀ ਪ੍ਰੋਫਾਈਲ' : 'Learner Profile Active'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-charcoal-900 tracking-tight">
            {t('dash.welcome', 'Welcome back,')} {profile?.name || (language === 'hi' ? 'अन्वेषक' : language === 'pa' ? 'ਖੋਜੀ' : 'Explorer')}!
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 max-w-xl">
            {language === 'hi' ? 'स्तर: ' : language === 'pa' ? 'ਪੱਧਰ: ' : 'Level: '}
            <strong className="text-charcoal-800">{profile?.knowledge_level || 'Beginner'}</strong> •{' '}
            {language === 'hi' ? 'लक्ष्य: ' : language === 'pa' ? 'ਟੀਚਾ: ' : 'Goal: '}
            <strong className="text-charcoal-800">{profile?.learning_goal || 'Understand AI'}</strong> •{' '}
            {language === 'hi' ? 'रुचियां: ' : language === 'pa' ? 'ਰੁਚੀਆਂ: ' : 'Interests: '}
            <strong className="text-charcoal-800">{profile?.interests || 'Technology'}</strong>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenOnboarding}
            className="px-4 py-2 rounded-xl bg-white border border-charcoal-200 text-charcoal-700 hover:bg-cream-100 text-xs font-semibold transition-colors shadow-xs cursor-pointer"
          >
            {t('nav.editProfile', 'Edit Profile')}
          </button>
          <button
            onClick={() => onNavigate('chat')}
            className="px-4 py-2 rounded-xl bg-lavender-600 text-white text-xs font-semibold hover:bg-lavender-700 transition-colors shadow-soft cursor-pointer"
          >
            {t('nav.chat', 'Ask Nova')}
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Progress % */}
        <div className="p-5 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-charcoal-500">
            <span>{t('dash.overallProgress', 'Curriculum Progress')}</span>
            <BookOpen className="w-4 h-4 text-lavender-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-charcoal-900">
            {data?.progress_percentage || 0}%
          </div>
          <div className="w-full bg-cream-200 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-lavender-600 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${data?.progress_percentage || 0}%` }}
            />
          </div>
          <p className="text-[11px] text-charcoal-500">
            {data?.completed_modules_count || 0} / {data?.total_modules_count || 10} {t('dash.modulesCompleted', 'Modules Finished')}
          </p>
        </div>

        {/* Learning Streak */}
        <div className="p-5 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-charcoal-500">
            <span>{t('dash.activeStreak', 'Active Streak')}</span>
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-charcoal-900 flex items-baseline gap-1.5">
            <span>{data?.current_streak || 1}</span>
            <span className="text-xs font-bold text-charcoal-400">
              {language === 'hi' ? 'दिन' : language === 'pa' ? 'ਦਿਨ' : 'Days'}
            </span>
          </div>
          <p className="text-[11px] text-charcoal-500">
            {language === 'hi'
              ? 'दैनिक अभ्यास से महारत हासिल होती है'
              : language === 'pa'
              ? 'ਰੋਜ਼ਾਨਾ ਅਭਿਆਸ ਨਾਲ ਮੁਹਾਰਤ ਬਣਦੀ ਹੈ'
              : 'Daily practice builds lasting mastery'}
          </p>
        </div>

        {/* Quiz Performance */}
        <div className="p-5 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-charcoal-500">
            <span>{t('dash.avgScore', 'Avg Quiz Score')}</span>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-charcoal-900">
            {data?.average_quiz_score ? `${data.average_quiz_score}%` : '—'}
          </div>
          <p className="text-[11px] text-charcoal-500">
            {data?.average_quiz_score
              ? (language === 'hi' ? 'औसत ज्ञान-जांच स्कोर' : language === 'pa' ? 'ਔਸਤ ਗਿਆਨ ਪਰਖ ਸਕੋਰ' : 'Average knowledge check score')
              : (language === 'hi' ? 'औसत देखने के लिए क्विज दें' : language === 'pa' ? 'ਔਸਤ ਦੇਖਣ ਲਈ ਕੁਇਜ਼ ਦਿਓ' : 'Take a quiz to see your average')}
          </p>
        </div>

        {/* Badges Earned */}
        <div className="p-5 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-charcoal-500">
            <span>{t('progress.badgesUnlocked', 'Badges Earned')}</span>
            <Sparkles className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-charcoal-900">
            {data?.badges ? data.badges.filter(b => b.earned).length : 0}
            <span className="text-xs font-normal text-charcoal-400"> / {data?.badges?.length || 8}</span>
          </div>
          <button
            onClick={() => onNavigate('progress')}
            className="text-[11px] font-bold text-lavender-700 hover:underline block cursor-pointer"
          >
            {language === 'hi' ? 'बैज संग्रह देखें →' : language === 'pa' ? 'ਬੈਜ ਸੰਗ੍ਰਹਿ ਦੇਖੋ →' : 'View badge collection →'}
          </button>
        </div>
      </div>

      {/* Recommended Next Lesson Card (Powered by Personalization Engine) */}
      {rec && (
        <div className={`p-6 sm:p-8 rounded-3xl border shadow-card transition-all ${
          rec.recommendation_type === 'revision'
            ? 'bg-amber-50/60 border-amber-300'
            : 'bg-white border-lavender-300'
        }`}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  rec.recommendation_type === 'revision'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-lavender-100 text-lavender-800'
                }`}>
                  {rec.recommendation_type === 'revision'
                    ? (language === 'hi' ? 'अनुशंसित समीक्षा' : language === 'pa' ? 'ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਸਮੀਖਿਆ' : 'Recommended Revision')
                    : t('dash.recommendedTitle', 'Recommended Next Step')}
                </span>
                <span className="text-xs font-semibold text-charcoal-400">
                  {t('learn.module', 'Module')} {rec.id}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-charcoal-900">
                {rec.title}
              </h2>

              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed max-w-2xl">
                {rec.recommendation_reason}
              </p>

              <div className="flex items-center gap-4 text-xs text-charcoal-500 font-medium">
                <span>⏱️ {rec.estimated_minutes} {t('common.minutes', 'min')}</span>
                <span>📊 {rec.level}</span>
                <span>🏷️ {rec.category}</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('learn', { moduleId: rec.id })}
              className={`px-6 py-3.5 rounded-2xl font-bold text-sm inline-flex items-center gap-2 shadow-soft transition-all cursor-pointer ${
                rec.recommendation_type === 'revision'
                  ? 'bg-amber-600 text-white hover:bg-amber-700'
                  : 'bg-lavender-600 text-white hover:bg-lavender-700'
              }`}
            >
              {rec.recommendation_type === 'revision' ? (
                <>
                  <RotateCcw className="w-4 h-4" />
                  {language === 'hi' ? 'पाठ की समीक्षा करें और पुनः प्रयास करें' : language === 'pa' ? 'ਸਬਕ ਦੀ ਸਮੀਖਿਆ ਕਰੋ ਅਤੇ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ' : 'Review Lesson & Retry Quiz'}
                </>
              ) : (
                <>
                  {t('dash.resumeLesson', 'Start Lesson')} <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Grid: Recommended Projects & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recommended Projects tailored to interests */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-charcoal-900 flex items-center gap-2">
              <Hammer className="w-4 h-4 text-lavender-600" />
              <span>{t('dash.recommendedProjects', 'Recommended Hands-On Projects')}</span>
            </h3>
            <button
              onClick={() => onNavigate('projects')}
              className="text-xs font-bold text-lavender-700 hover:underline cursor-pointer"
            >
              {t('dash.exploreLab', 'Explore Project Lab')} →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(data?.recommended_projects || []).slice(0, 2).map((p) => (
              <div
                key={p.id}
                onClick={() => onNavigate('projects', { projectId: p.id })}
                className="p-5 bg-white rounded-2xl border border-charcoal-200/80 hover:border-lavender-400 cursor-pointer shadow-soft transition-all space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2 py-0.5 rounded bg-cream-100 text-charcoal-700 font-semibold">
                      {p.difficulty}
                    </span>
                    <span className="text-charcoal-400">~{p.estimated_hours} {t('common.hours', 'hours')}</span>
                  </div>
                  <h4 className="font-bold text-sm text-charcoal-800 leading-snug">{p.title}</h4>
                  <p className="text-xs text-charcoal-500 line-clamp-2">{p.tagline}</p>
                </div>
                <div className="pt-2 text-xs font-bold text-lavender-700 flex items-center justify-between">
                  <span>
                    {p.is_completed
                      ? (language === 'hi' ? 'पूर्ण हुआ ✓' : language === 'pa' ? 'ਮੁਕੰਮਲ ✓' : 'Completed ✓')
                      : (language === 'hi' ? 'ब्लूप्रिंट खोलें →' : language === 'pa' ? 'ਬਲੂਪ੍ਰਿੰਟ ਖੋਲ੍ਹੋ →' : 'Open Blueprint →')}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Responsible AI Card shortcut */}
          <div className="p-5 bg-cream-50 rounded-2xl border border-cream-200 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-charcoal-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{t('nav.responsibleAi', 'Responsible AI')}</span>
              </div>
              <p className="text-xs text-charcoal-600">
                {language === 'hi'
                  ? 'पूर्वाग्रह, गोपनीयता दिशा-निर्देशों और डीपफेक की पहचान का अन्वेषण करें।'
                  : language === 'pa'
                  ? 'ਪੱਖਪਾਤ, ਨਿੱਜਤਾ ਨਿਰਦੇਸ਼ਾਂ ਅਤੇ ਡੀਪਫੇਕ ਦੀ ਪਛਾਣ ਦੀ ਪੜਚੋਲ ਕਰੋ।'
                  : 'Explore bias dilemmas, privacy guidelines, and how deepfakes are identified.'}
              </p>
            </div>
            <button
              onClick={() => onNavigate('responsible-ai')}
              className="px-4 py-2 rounded-xl bg-white border border-charcoal-200 text-xs font-semibold text-charcoal-700 hover:bg-cream-100 whitespace-nowrap cursor-pointer"
            >
              {language === 'hi' ? 'अन्वेषण करें' : language === 'pa' ? 'ਪੜਚੋਲ ਕਰੋ' : 'Explore Ethics'}
            </button>
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <div className="p-5 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-charcoal-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-charcoal-500" />
              <span>{t('dash.recentActivity', 'Recent Learning Activities')}</span>
            </h3>
          </div>

          {recentActivities.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <Compass className="w-8 h-8 mx-auto text-charcoal-300" />
              <p className="text-xs text-charcoal-500">
                {t('dash.noActivity', 'No activities logged yet. Complete a lesson or quiz to see your timeline!')}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentActivities.map((act: any, idx: number) => (
                <div key={idx} className="p-2.5 rounded-xl bg-cream-50/70 border border-cream-200 text-xs space-y-1">
                  <div className="font-semibold text-charcoal-800 flex items-center justify-between">
                    <span>{act.title}</span>
                  </div>
                  {act.description && (
                    <p className="text-charcoal-500 text-[11px] leading-relaxed line-clamp-2">
                      {act.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
