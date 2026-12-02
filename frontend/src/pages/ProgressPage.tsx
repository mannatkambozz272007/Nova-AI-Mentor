import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Award,
  Flame,
  Lock,
  Footprints,
  Terminal,
  SearchCheck,
  ShieldCheck,
  GraduationCap,
  Hammer,
  Loader2
} from 'lucide-react';
import { StudentProfile, RecommendationResponse } from '../types';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

interface ProgressPageProps {
  profile: StudentProfile | null;
  onNavigate: (route: string) => void;
  onOpenOnboarding: () => void;
}

export const ProgressPage: React.FC<ProgressPageProps> = ({
  profile,
}) => {
  const { language, t } = useLanguage();
  const [data, setData] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const studentId = profile?.id || 'guest-student';

  useEffect(() => {
    loadProgress();
  }, [studentId, language]);

  const loadProgress = async () => {
    try {
      setLoading(true);
      const res = await api.getRecommendations(studentId, language);
      setData(res);
    } catch (err) {
      console.error('Failed to load progress data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Footprints': return Footprints;
      case 'Terminal': return Terminal;
      case 'SearchCheck': return SearchCheck;
      case 'ShieldCheck': return ShieldCheck;
      case 'Flame': return Flame;
      case 'Hammer': return Hammer;
      case 'GraduationCap': return GraduationCap;
      default: return Award;
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-3">
        <Loader2 className="w-8 h-8 mx-auto text-lavender-600 animate-spin" />
        <p className="text-sm text-charcoal-500">
          {language === 'hi' ? 'उपलब्धियां और बैज लोड हो रहे हैं...' : language === 'pa' ? 'ਪ੍ਰਾਪਤੀਆਂ ਅਤੇ ਬੈਜ ਲੋਡ ਹੋ ਰਹੇ ਹਨ...' : 'Compiling achievements & badge data...'}
        </p>
      </div>
    );
  }

  const earnedCount = (data?.badges || []).filter(b => b.earned).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-lavender-50 text-lavender-700 border border-lavender-200">
          <Sparkles className="w-3.5 h-3.5 text-lavender-600" />
          <span>{t('progress.headerTitle', 'Your Learning Journey & Achievements')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-charcoal-900 tracking-tight">
          {language === 'hi'
            ? 'आपकी AI यात्रा के मील के पत्थर'
            : language === 'pa'
            ? 'ਤੁਹਾਡੇ AI ਸਫ਼ਰ ਦੇ ਮੀਲ ਪੱਥਰ'
            : 'Your AI Journey Milestones'}
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-600 max-w-xl">
          {t('progress.headerSubtitle', 'Track verified competencies, quiz mastery, and real badge achievements earned through the curriculum.')}
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-1">
          <span className="text-xs font-semibold text-charcoal-500">
            {language === 'hi' ? 'पूर्ण किए गए मॉड्यूल' : language === 'pa' ? 'ਮੁਕੰਮਲ ਕੀਤੇ ਮੋਡੀਊਲ' : 'Modules Completed'}
          </span>
          <div className="text-2xl font-black text-charcoal-900">
            {data?.completed_modules_count || 0} <span className="text-xs font-normal text-charcoal-400">/ 10</span>
          </div>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-1">
          <span className="text-xs font-semibold text-charcoal-500">
            {t('dash.avgScore', 'Avg Quiz Score')}
          </span>
          <div className="text-2xl font-black text-charcoal-900">
            {data?.average_quiz_score ? `${data.average_quiz_score}%` : '—'}
          </div>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-1">
          <span className="text-xs font-semibold text-charcoal-500">
            {t('dash.activeStreak', 'Active Streak')}
          </span>
          <div className="text-2xl font-black text-amber-600 flex items-center gap-1">
            <Flame className="w-5 h-5 fill-amber-500" />
            <span>{data?.current_streak || 1}d</span>
          </div>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-1">
          <span className="text-xs font-semibold text-charcoal-500">
            {t('progress.badgesUnlocked', 'Badges Earned')}
          </span>
          <div className="text-2xl font-black text-lavender-700">
            {earnedCount} <span className="text-xs font-normal text-charcoal-400">/ {data?.badges?.length || 8}</span>
          </div>
        </div>
      </div>

      {/* Badges Showcase Grid */}
      <div className="p-6 sm:p-8 bg-white rounded-3xl border border-charcoal-200/80 shadow-soft space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-charcoal-900">
              {language === 'hi' ? 'बैज संग्रह' : language === 'pa' ? 'ਬੈਜ ਸੰਗ੍ਰਹਿ' : 'Badge Showcase'}
            </h3>
            <p className="text-xs text-charcoal-500">
              {language === 'hi'
                ? 'बैज आपकी वास्तविक प्रगति के आधार पर स्वचालित रूप से प्रदान किए जाते हैं।'
                : language === 'pa'
                ? 'ਬੈਜ ਤੁਹਾਡੀ ਅਸਲ ਤਰੱਕੀ ਦੇ ਆਧਾਰ \'ਤੇ ਸਵੈਚਾਲਿਤ ਤੌਰ \'ਤੇ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ।'
                : 'Badges are awarded automatically based on real stored state.'}
            </p>
          </div>
          <span className="text-xs font-bold text-lavender-700 bg-lavender-50 px-3 py-1 rounded-full border border-lavender-200">
            {earnedCount} {t('common.unlocked', 'Unlocked')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(data?.badges || []).map((b) => {
            const Icon = getBadgeIcon(b.icon);
            return (
              <div
                key={b.id}
                className={`p-5 rounded-2xl border transition-all text-center space-y-3 flex flex-col justify-between ${
                  b.earned
                    ? 'bg-gradient-to-b from-lavender-50/70 to-white border-lavender-300 shadow-soft'
                    : 'bg-gray-50/60 border-gray-200 opacity-60'
                }`}
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 mx-auto rounded-2xl flex items-center justify-center ${
                    b.earned ? 'bg-lavender-600 text-white shadow-soft' : 'bg-gray-200 text-gray-400'
                  }`}>
                    {b.earned ? <Icon className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-charcoal-800">{b.name}</h4>
                    <p className="text-[11px] text-charcoal-500 mt-1 leading-relaxed">{b.description}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    b.earned ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {b.earned ? `${t('common.unlocked', 'Unlocked')} ✓` : t('common.locked', 'Locked')}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
