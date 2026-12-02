import React from 'react';
import { Sparkles, ArrowRight, BookOpen, MessageSquare, Award, Hammer, ChevronRight } from 'lucide-react';
import { NovaAvatar } from '../components/avatar/NovaAvatar';
import { StudentProfile } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface LandingPageProps {
  onNavigate: (route: string) => void;
  profile: StudentProfile | null;
  onOpenOnboarding: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
  profile,
  onOpenOnboarding,
}) => {
  const { language, t } = useLanguage();

  const features = [
    {
      title: t('landing.pillar1Title', 'Demystify the Tech'),
      description: t('landing.pillar1Desc', 'Learn how neural networks predict next tokens instead of holding human consciousness.'),
      icon: BookOpen,
      tag: language === 'hi' ? 'अनुकूली' : language === 'pa' ? 'ਅਨੁਕੂਲ' : 'Adaptive',
    },
    {
      title: t('landing.pillar2Title', 'Prompt Engineering'),
      description: t('landing.pillar2Desc', 'Master structured prompting frameworks like CLEAR to get precise, high-value outputs.'),
      icon: MessageSquare,
      tag: language === 'hi' ? 'संवादात्मक' : language === 'pa' ? 'ਇੰਟਰਐਕਟਿਵ' : 'Interactive',
    },
    {
      title: t('landing.pillar3Title', 'Verify & Fact-Check'),
      description: t('landing.pillar3Desc', 'Identify hallucinations and master lateral reading before citing AI in your studies.'),
      icon: Award,
      tag: language === 'hi' ? 'मूल्यांकन' : language === 'pa' ? 'ਮੁਲਾਂਕਣ' : 'Evaluated',
    },
    {
      title: t('landing.pillar4Title', 'Build Real Projects'),
      description: t('landing.pillar4Desc', 'Design prompt assistants, classification tools, and ethical audits in the Project Lab.'),
      icon: Hammer,
      tag: language === 'hi' ? 'व्यावहारिक' : language === 'pa' ? 'ਵਿਹਾਰਕ' : 'Hands-on',
    },
  ];

  const curriculumHighlights = [
    { id: 1, title: language === 'hi' ? 'आर्टिफिशियल इंटेलिजेंस का परिचय' : language === 'pa' ? 'ਆਰਟੀਫ਼ਿਸ਼ਲ ਇੰਟੈਲੀਜੈਂਸ ਦੀ ਜਾਣ-ਪਛਾਣ' : 'Intro to Artificial Intelligence', level: t('common.beginner', 'Beginner'), time: '15m' },
    { id: 4, title: language === 'hi' ? 'जेनरेटिव AI और लार्ज लैंग्वेज मॉडल्स' : language === 'pa' ? 'ਜਨਰੇਟਿਵ AI ਅਤੇ ਵੱਡੇ ਭਾਸ਼ਾ ਮਾਡਲ' : 'Generative AI & LLMs', level: t('common.intermediate', 'Intermediate'), time: '25m' },
    { id: 5, title: language === 'hi' ? 'प्रॉम्प्ट इंजीनियरिंग (CLEAR फ्रेमवर्क)' : language === 'pa' ? 'ਪ੍ਰੋਂਪਟ ਇੰਜੀਨੀਅਰਿੰਗ (CLEAR ਫਰੇਮਵਰਕ)' : 'CLEAR Prompt Engineering', level: t('common.intermediate', 'Intermediate'), time: '25m' },
    { id: 7, title: language === 'hi' ? 'AI तथ्य-जांच और मतिभ्रम' : language === 'pa' ? 'AI ਤੱਥ-ਪੜਤਾਲ ਅਤੇ ਭਰਮ' : 'AI Fact-Checking (SIFT)', level: t('common.intermediate', 'Intermediate'), time: '20m' },
    { id: 8, title: language === 'hi' ? 'जिम्मेदार और नैतिक AI' : language === 'pa' ? 'ਜ਼ਿੰਮੇਵਾਰ ਅਤੇ ਨੈਤਿਕ AI' : 'Responsible & Ethical AI', level: t('common.advanced', 'Advanced'), time: '25m' },
    { id: 10, title: language === 'hi' ? 'अपना पहला AI प्रोजेक्ट बनाना' : language === 'pa' ? 'ਆਪਣਾ ਪਹਿਲਾ AI ਪ੍ਰੋਜੈਕਟ ਬਣਾਉਣਾ' : 'Building Your First AI Project', level: t('common.advanced', 'Advanced'), time: '30m' },
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-20 pb-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        {/* Subtle Pill Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lavender-50 border border-lavender-200 text-xs font-semibold text-lavender-800 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-lavender-600" />
          <span>{t('landing.badge', 'Empowering Young AI Innovators (Ages 13–18)')}</span>
        </div>

        {/* Hero Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-charcoal-900 tracking-tight leading-[1.15] max-w-4xl mx-auto">
          {t('landing.heroTitle1', 'From AI User')}{' '}
          <span className="text-lavender-600">{t('landing.heroTitle2', 'to AI Creator')}</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-charcoal-600 max-w-2xl mx-auto leading-relaxed">
          {t('landing.heroSubtitle', 'Understand how artificial intelligence really works under the hood. Master clear prompting, detect hallucinations, practice responsible ethics, and build your own practical AI projects with Nova.')}
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => profile ? onNavigate('dashboard') : onOpenOnboarding()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-lavender-600 text-white font-bold text-sm sm:text-base hover:bg-lavender-700 transition-all shadow-elevated hover:shadow-soft cursor-pointer"
          >
            <span>{profile ? t('dash.welcome', 'Dashboard') : t('landing.startLearningBtn', 'Start Learning Free')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate('learn')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white border border-charcoal-200 text-charcoal-800 font-semibold text-sm sm:text-base hover:bg-cream-100 transition-colors cursor-pointer"
          >
            <span>{t('landing.exploreCurriculumBtn', 'Explore Curriculum')}</span>
          </button>
        </div>

        {/* Interactive Nova Showcase Preview Card */}
        <div className="pt-8 max-w-2xl mx-auto">
          <div className="p-6 bg-white/90 backdrop-blur-sm rounded-3xl border border-lavender-200 shadow-card flex flex-col sm:flex-row items-center gap-5 text-left">
            <NovaAvatar size="lg" showControls={true} />
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-charcoal-900 text-base">
                  {t('landing.novaMeetTitle', 'Meet Nova — Your AI Mentor')}
                </h4>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-lavender-100 text-lavender-700">
                  {language === 'hi' ? 'अनुकूली मेंटर' : language === 'pa' ? 'ਅਨੁਕੂਲ ਮੈਂਟਰ' : 'Adaptive Tutor'}
                </span>
              </div>
              <p className="text-xs text-charcoal-600 leading-relaxed italic">
                {language === 'hi'
                  ? '“नमस्ते! मैं केवल गृहकार्य में कॉपी करने के लिए उत्तर नहीं देती। बल्कि मैं एल्गोरिदम के सोचने के तरीके को समझाने, विचारोत्तेजक प्रश्न पूछने और आपकी खुद की रचनाएं बनाने में मदद करती हूँ।”'
                  : language === 'pa'
                  ? '“ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਸਿਰਫ਼ ਹੋਮਵਰਕ ਵਿੱਚ ਕਾਪੀ ਕਰਨ ਲਈ ਜਵਾਬ ਨਹੀਂ ਦਿੰਦੀ। ਸਗੋਂ ਮੈਂ ਐਲਗੋਰਿਦਮ ਦੇ ਕੰਮ ਕਰਨ ਦੇ ਤਰੀਕੇ ਨੂੰ ਸਮਝਾਉਣ, ਸੋਚਣ ਵਾਲੇ ਸਵਾਲ ਪੁੱਛਣ ਅਤੇ ਤੁਹਾਡੀਆਂ ਖੁਦ ਦੀਆਂ ਰਚਨਾਵਾਂ ਬਣਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰਦੀ ਹਾਂ।”'
                  : '“Hi! I don\'t give you ready-made answers to paste into homework. Instead, I help you understand how algorithms think, quiz your reasoning, and guide you in building your own creations.”'}
              </p>
              <div className="pt-1">
                <button
                  onClick={() => onNavigate('chat')}
                  className="text-xs font-bold text-lavender-700 hover:text-lavender-800 inline-flex items-center gap-1 cursor-pointer"
                >
                  {t('landing.talkNovaBtn', 'Start a conversation with Nova')} <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal-900">
            {language === 'hi'
              ? 'युवा शिक्षार्थियों के लिए विशेष रूप से डिज़ाइन किया गया मंच'
              : language === 'pa'
              ? 'ਨੌਜਵਾਨ ਸਿੱਖਿਆਰਥੀਆਂ ਲਈ ਵਿਸ਼ੇਸ਼ ਤੌਰ \'ਤੇ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਪਲੇਟਫਾਰਮ'
              : 'A Complete Platform Designed for Teen Learners'}
          </h2>
          <p className="text-sm text-charcoal-600 max-w-xl mx-auto">
            {language === 'hi'
              ? 'बौद्धिक स्वतंत्रता और रचनात्मक तकनीकी आत्मविश्वास को बढ़ावा देने के लिए निर्मित।'
              : language === 'pa'
              ? 'ਬੌਧਿਕ ਸੁਤੰਤਰਤਾ ਅਤੇ ਰਚਨਾਤਮਕ ਤਕਨੀਕੀ ਭਰੋਸੇ ਨੂੰ ਉਤਸ਼ਾਹਿਤ ਕਰਨ ਲਈ ਬਣਾਇਆ ਗਿਆ।'
              : 'Built from the ground up to foster intellectual independence and creative technical confidence.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-lavender-50 border border-lavender-200 flex items-center justify-center text-lavender-600">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-charcoal-900 leading-snug">{f.title}</h3>
                  <p className="text-xs text-charcoal-600 leading-relaxed">{f.description}</p>
                </div>
                <div className="pt-2 text-[11px] font-bold text-lavender-700 uppercase tracking-wider">
                  {f.tag}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Curriculum Preview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal-900">
              {language === 'hi'
                ? 'संरचित 10-मॉड्यूल पाठ्यक्रम'
                : language === 'pa'
                ? 'ਸੰਰਚਿਤ 10-ਮੋਡੀਊਲ ਪਾਠਕ੍ਰਮ'
                : 'Structured 10-Module Curriculum'}
            </h2>
            <p className="text-sm text-charcoal-600 mt-1">
              {t('learn.headerSubtitle', 'Start with fundamentals and build up to hands-on architecture and AI creation.')}
            </p>
          </div>
          <button
            onClick={() => onNavigate('learn')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-lavender-700 hover:text-lavender-800 cursor-pointer"
          >
            {language === 'hi' ? 'सभी 10 मॉड्यूल देखें' : language === 'pa' ? 'ਸਾਰੇ 10 ਮੋਡੀਊਲ ਦੇਖੋ' : 'View Full 10 Modules'} <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {curriculumHighlights.map((m) => (
            <div
              key={m.id}
              onClick={() => onNavigate('learn')}
              className="p-5 bg-white rounded-2xl border border-charcoal-200/80 hover:border-lavender-400 cursor-pointer shadow-soft transition-all space-y-3"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-lavender-700">
                  {t('learn.module', 'Module')} {m.id}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-cream-100 text-charcoal-600 font-medium">
                  {m.time}
                </span>
              </div>
              <h4 className="font-bold text-sm text-charcoal-800 leading-snug">{m.title}</h4>
              <div className="flex items-center justify-between text-xs text-charcoal-400 pt-2 border-t border-charcoal-100">
                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-lavender-50 text-lavender-700">
                  {m.level}
                </span>
                <span className="flex items-center gap-1 text-charcoal-500 hover:text-lavender-700 font-semibold">
                  {t('dash.resumeLesson', 'Start Lesson')} <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Responsible AI Spotlight Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-charcoal-800 to-charcoal-900 text-white shadow-elevated flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 flex-1">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-lavender-500/20 text-lavender-300 border border-lavender-400/30">
              {t('nav.responsibleAi', 'Ethical AI Stewardship')}
            </span>
            <h3 className="text-2xl font-bold">
              {language === 'hi' ? 'अंधविश्वास कभी न करें। हमेशा पुष्टि करें।' : language === 'pa' ? 'ਅੰਨ੍ਹਾ ਭਰੋਸਾ ਕਦੇ ਨਾ ਕਰੋ। ਹਮੇਸ਼ਾ ਪੁਸ਼ਟੀ ਕਰੋ।' : 'Never Trust Blindly. Verify.'}
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-300 leading-relaxed max-w-lg">
              {language === 'hi'
                ? 'हमारे जिम्मेदार AI केंद्र में अन्वेषण करें: जानें कि प्रशिक्षण डेटासेट मानवीय पूर्वाग्रहों को कैसे दर्शाते हैं, डीपफेक कैसे काम करते हैं, और तथ्य-जांच कैसे आपकी अकादमिक ईमानदारी की रक्षा करती है।'
                : language === 'pa'
                ? 'ਸਾਡੇ ਜ਼ਿੰਮੇਵਾਰ AI ਕੇਂਦਰ ਵਿੱਚ ਖੋਜ ਕਰੋ: ਜਾਣੋ ਕਿ ਸਿਖਲਾਈ ਡੇਟਾਸੈਟ ਮਨੁੱਖੀ ਪੱਖਪਾਤਾਂ ਨੂੰ ਕਿਵੇਂ ਦਰਸਾਉਂਦੇ ਹਨ, ਡੀਪਫੇਕ ਕਿਵੇਂ ਕੰਮ ਕਰਦੇ ਹਨ, ਅਤੇ ਤੱਥ-ਪੜਤਾਲ ਤੁਹਾਡੀ ਅਕਾਦਮਿਕ ਇਮਾਨਦਾਰੀ ਦੀ ਰੱਖਿਆ ਕਿਵੇਂ ਕਰਦੀ ਹੈ।'
                : 'Explore our Responsible AI Centre: learn how training datasets encode human biases, how deepfakes work, and how lateral reading protects your academic integrity.'}
            </p>
          </div>
          <button
            onClick={() => onNavigate('responsible-ai')}
            className="px-6 py-3 rounded-2xl bg-white text-charcoal-900 font-bold text-sm hover:bg-cream-100 transition-colors shadow-soft whitespace-nowrap cursor-pointer"
          >
            {t('nav.responsibleAi', 'Visit Responsible AI Centre')}
          </button>
        </div>
      </section>
    </div>
  );
};
