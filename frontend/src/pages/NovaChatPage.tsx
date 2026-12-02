import React, { useState } from 'react';
import { Sparkles, Shield, Compass, BookOpen, Video, MessageSquare, LayoutGrid } from 'lucide-react';
import { NovaChat } from '../components/chat/NovaChat';
import { DIDAvatar } from '../components/avatar/DIDAvatar';
import { StudentProfile } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { isDIDConfigured } from '../config/didConfig';

interface NovaChatPageProps {
  profile: StudentProfile | null;
  onNavigate: (route: string) => void;
}

export const NovaChatPage: React.FC<NovaChatPageProps> = ({ profile, onNavigate }) => {
  const { language, t } = useLanguage();
  const [layoutMode, setLayoutMode] = useState<'split' | 'chat-only' | 'avatar-focus'>('split');
  const didConfigured = isDIDConfigured();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-lavender-50 text-lavender-700 border border-lavender-200 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-lavender-600" />
            <span>
              {language === 'hi'
                ? 'D-ID इंटरैक्टिव मेंटरशिप स्पेस'
                : language === 'pa'
                ? 'D-ID ਇੰਟਰਐਕਟਿਵ ਮੈਂਟਰਸ਼ਿਪ ਸਪੇਸ'
                : 'Interactive AI Mentorship Space'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-charcoal-900 tracking-tight">
            {t('chat.title', 'Learn with Nova')}
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600">
            {language === 'hi'
              ? `नोवा आपकी आयु (${profile?.age_group || '13-18'} वर्ष), सीखने की शैली और चुनी गई भाषा के अनुसार मार्गदर्शन करती है।`
              : language === 'pa'
              ? `ਨੋਵਾ ਤੁਹਾਡੀ ਉਮਰ (${profile?.age_group || '13-18'} ਸਾਲ), ਸਿੱਖਣ ਦੀ ਸ਼ੈਲੀ ਅਤੇ ਚੁਣੀ ਹੋਈ ਭਾਸ਼ਾ ਅਨੁਸਾਰ ਮਾਰਗਦਰਸ਼ਨ ਕਰਦੀ ਹੈ।`
              : `Nova adapts explanations to your age (${profile?.age_group || '13-18'}), learning style, and stated interests.`}
          </p>
        </div>

        {/* View Layout Switcher & Action buttons */}
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center p-1 bg-white border border-charcoal-200 rounded-xl text-xs">
            <button
              onClick={() => setLayoutMode('split')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors flex items-center gap-1 cursor-pointer ${
                layoutMode === 'split' ? 'bg-lavender-100 text-lavender-800 font-bold' : 'text-charcoal-500 hover:text-charcoal-800'
              }`}
              title="Split view (Avatar + Chat)"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'विभाजित' : language === 'pa' ? 'ਵੰਡਿਆ' : 'Split'}</span>
            </button>
            <button
              onClick={() => setLayoutMode('chat-only')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors flex items-center gap-1 cursor-pointer ${
                layoutMode === 'chat-only' ? 'bg-lavender-100 text-lavender-800 font-bold' : 'text-charcoal-500 hover:text-charcoal-800'
              }`}
              title="Focus on text conversation"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'चैट' : language === 'pa' ? 'ਚੈਟ' : 'Chat'}</span>
            </button>
            <button
              onClick={() => setLayoutMode('avatar-focus')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors flex items-center gap-1 cursor-pointer ${
                layoutMode === 'avatar-focus' ? 'bg-lavender-100 text-lavender-800 font-bold' : 'text-charcoal-500 hover:text-charcoal-800'
              }`}
              title="Focus on talking avatar"
            >
              <Video className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'अवतार' : language === 'pa' ? 'ਅਵਤਾਰ' : 'Avatar'}</span>
            </button>
          </div>

          <button
            onClick={() => onNavigate('learn')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-charcoal-200 text-xs font-semibold text-charcoal-700 hover:bg-cream-100 transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t('landing.exploreCurriculumBtn', 'View Curriculum')}</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      {layoutMode === 'split' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Official D-ID Interactive Avatar */}
          <div className="lg:col-span-5 space-y-4">
            <DIDAvatar />

            {/* Avatar Integration Status Card */}
            <div className="p-4 bg-white rounded-2xl border border-charcoal-200/80 shadow-xs text-xs space-y-2">
              <div className="flex items-center justify-between font-bold text-charcoal-800">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-lavender-600" />
                  {language === 'hi' ? 'D-ID आधिकारिक एजेंट' : language === 'pa' ? 'D-ID ਅਧਿਕਾਰਤ ਏਜੰਟ' : 'Official D-ID Agent'}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] ${didConfigured ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-charcoal-100 text-charcoal-600'}`}>
                  {didConfigured ? (language === 'hi' ? 'सक्रिय' : language === 'pa' ? 'ਸਰਗਰਮ' : 'Active') : (language === 'hi' ? 'सेटअप आवश्यक' : language === 'pa' ? 'ਸੈੱਟਅੱਪ ਲੋੜੀਂਦਾ' : 'Setup Required')}
                </span>
              </div>
              <p className="text-charcoal-600 leading-relaxed text-[11px]">
                {language === 'hi'
                  ? 'यह आधिकारिक D-ID एम्बेड स्क्रिप्ट के माध्यम से सीधे आपके बनाए गए बात करने वाले AI अवतार को लाइव WebRTC के साथ जोड़ता है।'
                  : language === 'pa'
                  ? 'ਇਹ ਅਧਿਕਾਰਤ D-ID ਐਂਬੈੱਡ ਸਕ੍ਰਿਪਟ ਰਾਹੀਂ ਸਿੱਧੇ ਤੁਹਾਡੇ ਬਣਾਏ ਗਏ ਗੱਲਬਾਤ ਕਰਨ ਵਾਲੇ AI ਅਵਤਾਰ ਨੂੰ ਲਾਈਵ WebRTC ਨਾਲ ਜੋੜਦਾ ਹੈ।'
                  : 'Streams your custom interactive AI talking avatar directly via WebRTC using the official D-ID Agent embed script.'}
              </p>
            </div>
          </div>

          {/* Right Column: Socratic Chat Interface */}
          <div className="lg:col-span-7">
            <NovaChat studentId={profile?.id || 'guest-student'} />
          </div>
        </div>
      )}

      {layoutMode === 'chat-only' && (
        <div className="max-w-4xl mx-auto">
          <NovaChat studentId={profile?.id || 'guest-student'} />
        </div>
      )}

      {layoutMode === 'avatar-focus' && (
        <div className="max-w-3xl mx-auto space-y-6">
          <DIDAvatar className="min-h-[500px]" />
          <div className="max-w-xl mx-auto">
            <NovaChat studentId={profile?.id || 'guest-student'} className="h-[450px]" />
          </div>
        </div>
      )}

      {/* Mentorship Tips Footer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-charcoal-600 pt-2">
        <div className="p-4 bg-white rounded-2xl border border-charcoal-200/80 shadow-xs space-y-1">
          <span className="font-bold text-charcoal-800 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-lavender-600" />
            {language === 'hi' ? 'सुकराती मेंटरशिप' : language === 'pa' ? 'ਸੁਕਰਾਤੀ ਮੈਂਟਰਸ਼ਿਪ' : 'Socratic Mentoring'}
          </span>
          <p className="leading-relaxed">
            {language === 'hi'
              ? 'नोवा सिर्फ गृहकार्य का उत्तर नहीं देती, बल्कि आपके विचारों को दिशा देती है ताकि आप वास्तविक ज्ञान प्राप्त कर सकें।'
              : language === 'pa'
              ? 'ਨੋਵਾ ਸਿਰਫ਼ ਹੋਮਵਰਕ ਦਾ ਜਵਾਬ ਨਹੀਂ ਦਿੰਦੀ, ਸਗੋਂ ਤੁਹਾਡੇ ਵਿਚਾਰਾਂ ਨੂੰ ਸੇਧ ਦਿੰਦੀ ਹੈ।'
              : "Nova won't simply write your homework for you. Instead, Nova guides your reasoning so you truly understand the logic."}
          </p>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-charcoal-200/80 shadow-xs space-y-1">
          <span className="font-bold text-charcoal-800 flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-600" />
            {language === 'hi' ? 'सुरक्षा और गोपनीयता' : language === 'pa' ? 'ਸੁਰੱਖਿਆ ਅਤੇ ਨਿੱਜਤਾ' : 'Privacy & Safety First'}
          </span>
          <p className="leading-relaxed">
            {language === 'hi'
              ? 'सभी बातचीत आपकी गोपनीयता का सम्मान करती हैं। व्यक्तिगत विवरण मांगने वाले प्रश्नों को सुरक्षित रूप से पुनर्निर्देशित किया जाता है।'
              : language === 'pa'
              ? 'ਸਾਰੀਆਂ ਗੱਲਾਂ ਤੁਹਾਡੀ ਨਿੱਜਤਾ ਦਾ ਸਤਿਕਾਰ ਕਰਦੀਆਂ ਹਨ। ਨਿੱਜੀ ਵੇਰਵੇ ਮੰਗਣ ਵਾਲੇ ਸਵਾਲਾਂ ਨੂੰ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਨਿਰਦੇਸ਼ਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।'
              : 'All conversations respect your privacy. Sensitive personal data requests are intercepted with educational guardrails.'}
          </p>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-charcoal-200/80 shadow-xs space-y-1">
          <span className="font-bold text-charcoal-800 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            {language === 'hi' ? 'D-ID बहुभाषी समर्थन' : language === 'pa' ? 'D-ID ਬਹੁਭਾਸ਼ਾਈ ਸਮਰਥਨ' : 'D-ID Multilingual Ready'}
          </span>
          <p className="leading-relaxed">
            {language === 'hi'
              ? 'चुनी गई भाषा (अंग्रेजी, हिन्दी, पंजाबी) के अनुसार इंटरफ़ेस तुरंत अनुकूलित होता है।'
              : language === 'pa'
              ? 'ਚੁਣੀ ਹੋਈ ਭਾਸ਼ਾ (ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ, ਪੰਜਾਬੀ) ਅਨੁਸਾਰ ਇੰਟਰਫੇਸ ਤੁਰੰਤ ਅਨੁਕੂਲ ਹੁੰਦਾ ਹੈ।'
              : 'Interface adapts dynamically across English, Hindi, and Punjabi while linking seamlessly with the D-ID agent.'}
          </p>
        </div>
      </div>
    </div>
  );
};
