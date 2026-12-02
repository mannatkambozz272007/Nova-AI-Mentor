import React, { useState } from 'react';
import { Sparkles, Shield, Lock, Mail } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { language, t } = useLanguage();
  const [modalContent, setModalContent] = useState<{ title: string; body: string } | null>(null);

  const openModal = (title: string, body: string) => {
    setModalContent({ title, body });
  };

  return (
    <footer className="bg-white border-t border-charcoal-200/80 mt-16 text-charcoal-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Vision */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-lavender-600 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-base text-charcoal-900">
                {t('nav.brandTitle', 'AI Guide')}
              </span>
            </div>
            <p className="text-xs text-charcoal-500 leading-relaxed">
              {language === 'hi'
                ? '13-18 वर्ष के छात्रों को AI के निष्क्रिय उपभोक्ताओं से आलोचनात्मक विचारकों, नैतिक प्रबंधकों और रचनात्मक निर्माताओं में बदलने के लिए सशक्त बनाना।'
                : language === 'pa'
                ? '13-18 ਸਾਲ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ AI ਦੇ ਸੁਸਤ ਖਪਤਕਾਰਾਂ ਤੋਂ ਆਲੋਚਨਾਤਮਕ ਚਿੰਤਕਾਂ, ਨੈਤਿਕ ਰਖਵਾਲਿਆਂ ਅਤੇ ਰਚਨਾਤਮਕ ਸਿਰਜਣਹਾਰਾਂ ਵਿੱਚ ਬਦਲਣ ਲਈ ਸਮਰੱਥ ਬਣਾਉਣਾ।'
                : 'Empowering students aged 13–18 to move from passive consumers of AI into critical thinkers, ethical stewards, and creative builders.'}
            </p>
          </div>

          {/* Platform Navigation */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-900">
              {language === 'hi' ? 'सीखने का केंद्र' : language === 'pa' ? 'ਸਿੱਖਣ ਕੇਂਦਰ' : 'Learning Center'}
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={() => onNavigate('learn')} className="hover:text-lavender-600 transition-colors cursor-pointer">
                  {language === 'hi' ? 'पाठ्यक्रम (10 मॉड्यूल)' : language === 'pa' ? 'ਪਾਠਕ੍ਰਮ (10 ਮੋਡੀਊਲ)' : 'Curriculum (10 Modules)'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('chat')} className="hover:text-lavender-600 transition-colors cursor-pointer">
                  {t('nav.chat', 'Learn with Nova (Mentor)')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('quizzes')} className="hover:text-lavender-600 transition-colors cursor-pointer">
                  {t('quiz.title', 'Interactive Knowledge Checks')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('projects')} className="hover:text-lavender-600 transition-colors cursor-pointer">
                  {t('project.headerTitle', 'Project Lab (5 Real Builds)')}
                </button>
              </li>
            </ul>
          </div>

          {/* Ethics & Safety */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-900">
              {t('nav.responsibleAi', 'Responsible AI')}
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={() => onNavigate('responsible-ai')} className="hover:text-lavender-600 transition-colors cursor-pointer">
                  {language === 'hi' ? 'AI मतिभ्रम और सत्यापन' : language === 'pa' ? 'AI ਭਰਮ ਅਤੇ ਪੁਸ਼ਟੀ' : 'AI Hallucinations & Verification'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => openModal(
                    language === 'hi' ? 'छात्र गोपनीयता चार्टर' : language === 'pa' ? 'ਵਿਦਿਆਰਥੀ ਨਿੱਜਤਾ ਚਾਰਟਰ' : 'Student Privacy Charter',
                    language === 'hi'
                      ? 'AI Guide कभी भी छात्र जानकारी नहीं बेचता, तीसरे पक्ष के विज्ञापन कुकीज़ के साथ ट्रैक नहीं करता, और संवेदनशील व्यक्तिगत डेटा की मांग नहीं करता। नोवा के साथ सभी बातचीत सुरक्षित सीमाओं में आलोचनात्मक सोच सिखाने के लिए डिज़ाइन की गई हैं।'
                      : language === 'pa'
                      ? 'AI Guide ਕਦੇ ਵੀ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਜਾਣਕਾਰੀ ਨਹੀਂ ਵੇਚਦਾ, ਤੀਜੀ-ਧਿਰ ਦੇ ਇਸ਼ਤਿਹਾਰ ਕੂਕੀਜ਼ ਨਾਲ ਟਰੈਕ ਨਹੀਂ ਕਰਦਾ, ਅਤੇ ਸੰਵੇਦਨਸ਼ੀਲ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਦੀ ਮੰਗ ਨਹੀਂ ਕਰਦਾ। ਨੋਵਾ ਨਾਲ ਸਾਰੀਆਂ ਗੱਲਾਂ ਸੁਰੱਖਿਅਤ ਸੀਮਾਵਾਂ ਵਿੱਚ ਆਲੋਚਨਾਤਮਕ ਸੋਚ ਸਿਖਾਉਣ ਲਈ ਤਿਆਰ ਕੀਤੀਆਂ ਗਈਆਂ ਹਨ।'
                      : 'AI Guide never sells student information, does not track with third-party advertising cookies, and requires no sensitive personal data. All interactions with Nova are designed to teach critical thinking within safe educational boundaries.'
                  )}
                  className="hover:text-lavender-600 transition-colors cursor-pointer"
                >
                  {language === 'hi' ? 'छात्र गोपनीयता चार्टर' : language === 'pa' ? 'ਵਿਦਿਆਰਥੀ ਨਿੱਜਤਾ ਚਾਰਟਰ' : 'Student Privacy Charter'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => openModal(
                    language === 'hi' ? 'एल्गोरिदम निष्पक्षता प्रतिबद्धता' : language === 'pa' ? 'ਐਲਗੋਰਿਦਮ ਨਿਰਪੱਖਤਾ ਵਚਨਬੱਧਤਾ' : 'Algorithmic Fairness Commitment',
                    language === 'hi'
                      ? 'हमारा मानना है कि प्रत्येक छात्र को पृष्ठभूमि की परवाह किए बिना AI साक्षरता तक समान पहुंच का अधिकार है। हमारा पाठ्यक्रम समावेशी भविष्य के प्रौद्योगिकीविदों को तैयार करने के लिए डेटासेट पूर्वाग्रह, सामाजिक समानता और नैतिक डिजाइन की स्पष्ट रूप से जांच करता है।'
                      : language === 'pa'
                      ? 'ਸਾਡਾ ਮੰਨਣਾ ਹੈ ਕਿ ਹਰ ਵਿਦਿਆਰਥੀ ਨੂੰ ਪਿਛੋਕੜ ਦੀ ਪਰਵਾਹ ਕੀਤੇ ਬਿਨਾਂ AI ਸਾਖਰਤਾ ਤੱਕ ਬਰਾਬਰ ਪਹੁੰਚ ਦਾ ਹੱਕ ਹੈ। ਸਾਡਾ ਪਾਠਕ੍ਰਮ ਸਮਾਵੇਸ਼ੀ ਭਵਿੱਖ ਦੇ ਤਕਨਾਲੋਜੀ ਮਾਹਰ ਤਿਆਰ ਕਰਨ ਲਈ ਡੇਟਾਸੈਟ ਪੱਖਪਾਤ, ਸਮਾਜਿਕ ਬਰਾਬਰੀ ਅਤੇ ਨੈਤਿਕ ਡਿਜ਼ਾਈਨ ਦੀ ਸਪੱਸ਼ਟ ਜਾਂਚ ਕਰਦਾ ਹੈ।'
                      : 'We believe every teenager deserves equitable access to AI literacy regardless of background. Our curriculum explicitly examines dataset bias, social equity, and ethical design to foster inclusive future technologists.'
                  )}
                  className="hover:text-lavender-600 transition-colors cursor-pointer"
                >
                  {language === 'hi' ? 'एल्गोरिदम निष्पक्षता प्रतिबद्धता' : language === 'pa' ? 'ਐਲਗੋਰਿਦਮ ਨਿਰਪੱਖਤਾ ਵਚਨਬੱਧਤਾ' : 'Algorithmic Fairness Commitment'}
                </button>
              </li>
            </ul>
          </div>

          {/* About & Contact */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-900">
              {language === 'hi' ? 'संपर्क और जानकारी' : language === 'pa' ? 'ਸੰਪਰਕ ਅਤੇ ਜਾਣਕਾਰੀ' : 'About & Contact'}
            </h4>
            <p className="text-xs text-charcoal-500 leading-relaxed">
              {language === 'hi'
                ? 'छात्रों, शिक्षकों और स्कूलों के लिए एक खुले, गैर-व्यावसायिक शैक्षिक मंच के रूप में निर्मित।'
                : language === 'pa'
                ? 'ਵਿਦਿਆਰਥੀਆਂ, ਅਧਿਆਪਕਾਂ ਅਤੇ ਸਕੂਲਾਂ ਲਈ ਇੱਕ ਖੁੱਲ੍ਹੇ, ਗੈਰ-ਵਪਾਰਕ ਵਿਦਿਅਕ ਪਲੇਟਫਾਰਮ ਵਜੋਂ ਬਣਾਇਆ ਗਿਆ।'
                : 'Designed as an open, educational platform for students, educators, and schools.'}
            </p>
            <div className="pt-1">
              <button
                onClick={() => openModal(
                  language === 'hi' ? 'शैक्षिक टीम से संपर्क करें' : language === 'pa' ? 'ਵਿਦਿਅਕ ਟੀਮ ਨਾਲ ਸੰਪਰਕ ਕਰੋ' : 'Contact AI Guide Educational Team',
                  'support@aiguide-learning.org — We welcome school feedback and educator contributions.'
                )}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-lavender-700 hover:text-lavender-800 cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" /> {language === 'hi' ? 'शैक्षिक टीम से संपर्क' : language === 'pa' ? 'ਵਿਦਿਅਕ ਟੀਮ ਨਾਲ ਸੰਪਰਕ' : 'Contact Educational Team'}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-charcoal-200/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-400">
          <p>© 2026 AI Guide — From AI User to AI Creator. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-emerald-600" /> Non-commercial Educational Platform
            </span>
            <span className="inline-flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-lavender-600" /> Secure Server-Side LLM Routing
            </span>
          </div>
        </div>
      </div>

      {/* Info Modal */}
      {modalContent && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-2xl p-6 shadow-card space-y-4 animate-fadeIn">
            <h3 className="text-base font-bold text-charcoal-900">{modalContent.title}</h3>
            <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">{modalContent.body}</p>
            <div className="pt-2 text-right">
              <button
                onClick={() => setModalContent(null)}
                className="px-4 py-2 rounded-xl bg-lavender-600 text-white text-xs font-semibold hover:bg-lavender-700 transition-colors cursor-pointer"
              >
                {t('common.cancel', 'Close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
