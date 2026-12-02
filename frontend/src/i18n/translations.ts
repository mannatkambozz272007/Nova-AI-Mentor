import { Language } from '../types';

export interface TranslationDictionary {
  [key: string]: {
    en: string;
    hi: string;
    pa: string;
  };
}

export const translations = {
  // Navigation
  'nav.brandTitle': {
    en: 'AI Guide',
    hi: 'AI Guide',
    pa: 'AI Guide',
  },
  'nav.brandSubtitle': {
    en: 'User to Creator',
    hi: 'उपभोक्ता से निर्माता',
    pa: 'ਖਪਤਕਾਰ ਤੋਂ ਸਿਰਜਣਹਾਰ',
  },
  'nav.dashboard': {
    en: 'Dashboard',
    hi: 'डैशबोर्ड',
    pa: 'ਡੈਸ਼ਬੋਰਡ',
  },
  'nav.learn': {
    en: 'Learn AI',
    hi: 'AI सीखें',
    pa: 'AI ਸਿੱਖੋ',
  },
  'nav.chat': {
    en: 'Ask Nova',
    hi: 'नोवा से पूछें',
    pa: 'ਨੋਵਾ ਨੂੰ ਪੁੱਛੋ',
  },
  'nav.quizzes': {
    en: 'Quizzes',
    hi: 'क्विज',
    pa: 'ਕੁਇਜ਼',
  },
  'nav.projects': {
    en: 'Project Lab',
    hi: 'प्रोजेक्ट लैब',
    pa: 'ਪ੍ਰੋਜੈਕਟ ਲੈਬ',
  },
  'nav.responsibleAi': {
    en: 'Responsible AI',
    hi: 'जिम्मेदार AI',
    pa: 'ਜ਼ਿੰਮੇਵਾਰ AI',
  },
  'nav.progress': {
    en: 'Progress',
    hi: 'प्रगति',
    pa: 'ਤਰੱਕੀ',
  },
  'nav.streak': {
    en: 'Day Streak',
    hi: 'दिन की निरंतरता',
    pa: 'ਦਿਨ ਦਾ ਸਿਲਸਿਲਾ',
  },
  'nav.getStarted': {
    en: 'Get Started',
    hi: 'शुरू करें',
    pa: 'ਸ਼ੁਰੂ ਕਰੋ',
  },
  'nav.editProfile': {
    en: 'Edit Profile',
    hi: 'प्रोफ़ाइल संपादित करें',
    pa: 'ਪ੍ਰੋਫਾਈਲ ਸੋਧੋ',
  },
  'nav.settings': {
    en: 'Settings',
    hi: 'सेटिंग्स',
    pa: 'ਸੈਟਿੰਗਾਂ',
  },
  'nav.language': {
    en: 'Language',
    hi: 'भाषा',
    pa: 'ਭਾਸ਼ਾ',
  },

  // Language Selection Modal
  'langModal.title': {
    en: 'Choose Your Learning Language',
    hi: 'अपनी सीखने की भाषा चुनें',
    pa: 'ਆਪਣੀ ਸਿੱਖਣ ਦੀ ਭਾਸ਼ਾ ਚੁਣੋ',
  },
  'langModal.subtitle': {
    en: 'Select the language you want to learn AI in. You can change this anytime from the navigation bar.',
    hi: 'वह भाषा चुनें जिसमें आप AI सीखना चाहते हैं। आप इसे नेविगेशन बार से कभी भी बदल सकते हैं।',
    pa: 'ਉਹ ਭਾਸ਼ਾ ਚੁਣੋ ਜਿਸ ਵਿੱਚ ਤੁਸੀਂ AI ਸਿੱਖਣਾ ਚਾਹੁੰਦੇ ਹੋ। ਤੁਸੀਂ ਇਸਨੂੰ ਕਿਸੇ ਵੀ ਸਮੇਂ ਨੇਵੀਗੇਸ਼ਨ ਬਾਰ ਤੋਂ ਬਦਲ ਸਕਦੇ ਹੋ।',
  },
  'langModal.englishTitle': {
    en: 'English',
    hi: 'English',
    pa: 'English',
  },
  'langModal.englishDesc': {
    en: 'Learn in English with global AI terminology and examples.',
    hi: 'वैश्विक AI शब्दावली और उदाहरणों के साथ अंग्रेजी में सीखें।',
    pa: 'ਗਲੋਬਲ AI ਸ਼ਬਦਾਵਲੀ ਅਤੇ ਉਦਾਹਰਣਾਂ ਨਾਲ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸਿੱਖੋ।',
  },
  'langModal.hindiTitle': {
    en: 'हिन्दी (Hindi)',
    hi: 'हिन्दी (Hindi)',
    pa: 'हिन्दी (Hindi)',
  },
  'langModal.hindiDesc': {
    en: 'हिंदी में सीखें (देवनागरी लिपि में सरल मार्गदर्शन और स्पष्ट व्याख्या)।',
    hi: 'हिंदी में सीखें (देवनागरी लिपि में सरल मार्गदर्शन और स्पष्ट व्याख्या)।',
    pa: 'ਹਿੰਦੀ ਵਿੱਚ ਸਿੱਖੋ (ਦੇਵਨਾਗਰੀ ਲਿਪੀ ਵਿੱਚ ਆਸਾਨ ਮਾਰਗਦਰਸ਼ਨ ਅਤੇ ਸਪੱਸ਼ਟ ਵਿਆਖਿਆ)।',
  },
  'langModal.punjabiTitle': {
    en: 'ਪੰਜਾਬੀ (Punjabi)',
    hi: 'ਪੰਜਾਬੀ (Punjabi)',
    pa: 'ਪੰਜਾਬੀ (Punjabi)',
  },
  'langModal.punjabiDesc': {
    en: 'ਪੰਜਾਬੀ ਵਿੱਚ ਸਿੱਖੋ (ਗੁਰਮੁਖੀ ਲਿਪੀ ਵਿੱਚ ਸਰਲ ਸਮਝੌਤੀ ਅਤੇ ਉਦਾਹਰਣਾਂ)।',
    hi: 'ਪੰਜਾਬੀ ਵਿੱਚ ਸਿੱਖੋ (ਗੁਰਮੁਖੀ ਲਿਪੀ ਵਿੱਚ ਸਰਲ ਸਮਝੌਤੀ ਅਤੇ ਉਦਾਹਰਣਾਂ)।',
    pa: 'ਪੰਜਾਬੀ ਵਿੱਚ ਸਿੱਖੋ (ਗੁਰਮੁਖੀ ਲਿਪੀ ਵਿੱਚ ਸਰਲ ਸਮਝੌਤੀ ਅਤੇ ਉਦਾਹਰਣਾਂ)।',
  },
  'langModal.continue': {
    en: 'Continue in Selected Language',
    hi: 'चुनी गई भाषा में आगे बढ़ें',
    pa: 'ਚੁਣੀ ਹੋਈ ਭਾਸ਼ਾ ਵਿੱਚ ਅੱਗੇ ਵਧੋ',
  },
  'langModal.technicalNotice': {
    en: 'Note: Core technical terms (like AI, Machine Learning, Prompt, Neural Network) are kept in English/transliteration for clarity.',
    hi: 'नोट: मुख्य तकनीकी शब्द (जैसे AI, Machine Learning, Prompt, Neural Network) स्पष्टता के लिए अंग्रेजी/लिप्यंतरण में रखे गए हैं।',
    pa: 'ਨੋਟ: ਮੁੱਖ ਤਕਨੀਕੀ ਸ਼ਬਦ (ਜਿਵੇਂ AI, Machine Learning, Prompt, Neural Network) ਸਪੱਸ਼ਟਤਾ ਲਈ ਅੰਗਰੇਜ਼ੀ/ਲਿਪੀਅੰਤਰਨ ਵਿੱਚ ਰੱਖੇ ਗਏ ਹਨ।',
  },

  // Common UI Buttons & Labels
  'common.back': {
    en: 'Back',
    hi: 'वापस जाएं',
    pa: 'ਵਾਪਸ ਜਾਓ',
  },
  'common.next': {
    en: 'Next',
    hi: 'अगला',
    pa: 'ਅਗਲਾ',
  },
  'common.save': {
    en: 'Save',
    hi: 'सुरक्षित करें',
    pa: 'ਸੰਭਾਲੋ',
  },
  'common.cancel': {
    en: 'Cancel',
    hi: 'रद्द करें',
    pa: 'ਰੱਦ ਕਰੋ',
  },
  'common.loading': {
    en: 'Loading...',
    hi: 'लोड हो रहा है...',
    pa: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...',
  },
  'common.completed': {
    en: 'Completed',
    hi: 'पूर्ण हुआ',
    pa: 'ਮੁਕੰਮਲ',
  },
  'common.inProgress': {
    en: 'In Progress',
    hi: 'प्रगति पर',
    pa: 'ਜਾਰੀ ਹੈ',
  },
  'common.locked': {
    en: 'Locked',
    hi: 'लॉक किया गया',
    pa: 'ਲਾਕ ਕੀਤਾ',
  },
  'common.unlocked': {
    en: 'Unlocked',
    hi: 'अनलॉक किया गया',
    pa: 'ਅਨਲੌਕ ਕੀਤਾ',
  },
  'common.minutes': {
    en: 'min',
    hi: 'मिनट',
    pa: 'ਮਿੰਟ',
  },
  'common.hours': {
    en: 'hours',
    hi: 'घंटे',
    pa: 'ਘੰਟੇ',
  },
  'common.beginner': {
    en: 'Beginner',
    hi: 'आरंभिक (Beginner)',
    pa: 'ਮੁੱਢਲਾ (Beginner)',
  },
  'common.intermediate': {
    en: 'Intermediate',
    hi: 'मध्यम (Intermediate)',
    pa: 'ਮੱਧਵਰਤੀ (Intermediate)',
  },
  'common.advanced': {
    en: 'Advanced',
    hi: 'उन्नत (Advanced)',
    pa: 'ਉੱਨਤ (Advanced)',
  },

  // Landing Page
  'landing.badge': {
    en: 'Empowering Young AI Innovators (Ages 13–18)',
    hi: 'युवा AI अन्वेषकों का सशक्तिकरण (आयु 13–18 वर्ष)',
    pa: 'ਨੌਜਵਾਨ AI ਖੋਜੀਆਂ ਦਾ ਸਸ਼ਕਤੀਕਰਨ (ਉਮਰ 13–18 ਸਾਲ)',
  },
  'landing.heroTitle1': {
    en: 'From AI User',
    hi: 'AI उपभोक्ता से',
    pa: 'AI ਖਪਤਕਾਰ ਤੋਂ',
  },
  'landing.heroTitle2': {
    en: 'to AI Creator',
    hi: 'AI निर्माता तक',
    pa: 'AI ਸਿਰਜਣਹਾਰ ਤੱਕ',
  },
  'landing.heroSubtitle': {
    en: 'Understand how artificial intelligence really works under the hood. Master clear prompting, detect hallucinations, practice responsible ethics, and build your own practical AI projects with Nova.',
    hi: 'समझें कि कृत्रिम बुद्धिमत्ता वास्तव में कैसे काम करती है। बेहतरीन प्रॉम्प्ट लिखें, AI के काल्पनिक तथ्यों को पहचानें, नैतिक मूल्यों का पालन करें और नोवा के साथ अपने व्यावहारिक प्रोजेक्ट बनाएं।',
    pa: 'ਸਮਝੋ ਕਿ ਆਰਟੀਫੀਸ਼ੀਅਲ ਇੰਟੈਲੀਜੈਂਸ ਅਸਲ ਵਿੱਚ ਕਿਵੇਂ ਕੰਮ ਕਰਦੀ ਹੈ। ਉੱਤਮ ਪ੍ਰੋਂਪਟ ਲਿਖੋ, AI ਦੇ ਭਰਮਾਂ ਦੀ ਪਛਾਣ ਕਰੋ, ਨੈਤਿਕ ਕਦਰਾਂ-ਕੀਮਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ ਅਤੇ ਨੋਵਾ ਨਾਲ ਆਪਣੇ ਵਿਹਾਰਕ ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ।',
  },
  'landing.startLearningBtn': {
    en: 'Start Learning Journey',
    hi: 'सीखने की यात्रा शुरू करें',
    pa: 'ਸਿੱਖਣ ਦਾ ਸਫ਼ਰ ਸ਼ੁਰੂ ਕਰੋ',
  },
  'landing.talkNovaBtn': {
    en: 'Talk with Nova AI',
    hi: 'नोवा AI से बात करें',
    pa: 'ਨੋਵਾ AI ਨਾਲ ਗੱਲ ਕਰੋ',
  },
  'landing.exploreCurriculumBtn': {
    en: 'Explore Curriculum',
    hi: 'पाठ्यक्रम देखें',
    pa: 'ਪਾਠਕ੍ਰਮ ਦੇਖੋ',
  },
  'landing.pillar1Title': {
    en: 'Demystify the Tech',
    hi: 'तकनीक का रहस्य समझें',
    pa: 'ਤਕਨੀਕ ਦਾ ਭੇਤ ਸਮਝੋ',
  },
  'landing.pillar1Desc': {
    en: 'Learn how neural networks predict next tokens instead of holding human consciousness.',
    hi: 'जानें कि न्यूरल नेटवर्क मानवीय चेतना के बिना अगले टोकन का अनुमान कैसे लगाते हैं।',
    pa: 'ਸਿੱਖੋ ਕਿ ਨਿਊਰਲ ਨੈੱਟਵਰਕ ਮਨੁੱਖੀ ਚੇਤਨਾ ਤੋਂ ਬਿਨਾਂ ਅਗਲੇ ਟੋਕਨ ਦਾ ਅੰਦਾਜ਼ਾ ਕਿਵੇਂ ਲਗਾਉਂਦੇ ਹਨ।',
  },
  'landing.pillar2Title': {
    en: 'Prompt Engineering',
    hi: 'प्रॉम्प्ट इंजीनियरिंग',
    pa: 'ਪ੍ਰੋਂਪਟ ਇੰਜੀਨੀਅਰਿੰਗ',
  },
  'landing.pillar2Desc': {
    en: 'Master structured prompting frameworks like CLEAR to get precise, high-value outputs.',
    hi: 'सटीक और उपयोगी परिणाम प्राप्त करने के लिए CLEAR जैसे संरचित प्रॉम्प्ट फ्रेमवर्क में महारत हासिल करें।',
    pa: 'ਸਹੀ ਅਤੇ ਲਾਭਦਾਇਕ ਨਤੀਜੇ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ CLEAR ਵਰਗੇ ਸੰਰਚਿਤ ਪ੍ਰੋਂਪਟ ਫਰੇਮਵਰਕ ਵਿੱਚ ਮੁਹਾਰਤ ਹਾਸਲ ਕਰੋ।',
  },
  'landing.pillar3Title': {
    en: 'Verify & Fact-Check',
    hi: 'सत्यापन और तथ्य-जांच',
    pa: 'ਪੁਸ਼ਟੀ ਅਤੇ ਤੱਥ-ਪੜਤਾਲ',
  },
  'landing.pillar3Desc': {
    en: 'Identify hallucinations and master lateral reading before citing AI in your studies.',
    hi: 'अपनी पढ़ाई में AI का संदर्भ देने से पहले काल्पनिक तथ्यों को पहचानें और लैटरल रीडिंग सीखें।',
    pa: 'ਆਪਣੀ ਪੜ੍ਹਾਈ ਵਿੱਚ AI ਦਾ ਹਵਾਲਾ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਭਰਮਾਂ ਦੀ ਪਛਾਣ ਕਰੋ ਅਤੇ ਲੈਟਰਲ ਰੀਡਿੰਗ ਸਿੱਖੋ।',
  },
  'landing.pillar4Title': {
    en: 'Build Real Projects',
    hi: 'वास्तविक प्रोजेक्ट बनाएं',
    pa: 'ਅਸਲ ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ',
  },
  'landing.pillar4Desc': {
    en: 'Design prompt assistants, classification tools, and ethical audits in the Project Lab.',
    hi: 'प्रोजेक्ट लैब में प्रॉम्प्ट सहायक, वर्गीकरण उपकरण और नैतिक ऑडिट तैयार करें।',
    pa: 'ਪ੍ਰੋਜੈਕਟ ਲੈਬ ਵਿੱਚ ਪ੍ਰੋਂਪਟ ਸਹਾਇਕ, ਵਰਗੀਕਰਨ ਸੰਦ ਅਤੇ ਨੈਤਿਕ ਆਡਿਟ ਤਿਆਰ ਕਰੋ।',
  },
  'landing.novaMeetTitle': {
    en: 'Meet Nova — Your AI Mentor',
    hi: 'मिलिए नोवा से — आपकी AI मेंटर',
    pa: 'ਮਿਲੋ ਨੋਵਾ ਨਾਲ — ਤੁਹਾਡੀ AI ਮੈਂਟਰ',
  },
  'landing.novaMeetDesc': {
    en: 'Nova is designed specifically for students aged 13–18. Rather than doing your homework for you, Nova asks Socratic questions, breaks down concepts into intuitive analogies, and encourages your independent critical thinking.',
    hi: 'नोवा को विशेष रूप से 13–18 वर्ष के छात्रों के लिए डिज़ाइन किया गया है। आपका गृहकार्य करने के बजाय, नोवा विचारोत्तेजक प्रश्न पूछती है, जटिल अवधारणाओं को सरल उपमाओं में समझाती है, और आपकी स्वतंत्र सोच को बढ़ावा देती है।',
    pa: 'ਨੋਵਾ ਨੂੰ ਖਾਸ ਤੌਰ \'ਤੇ 13–18 ਸਾਲ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਹੈ। ਤੁਹਾਡਾ ਹੋਮਵਰਕ ਕਰਨ ਦੀ ਬਜਾਏ, ਨੋਵਾ ਸੋਚਣ ਵਾਲੇ ਸਵਾਲ ਪੁੱਛਦੀ ਹੈ, ਗੁੰਝਲਦਾਰ ਸੰਕਲਪਾਂ ਨੂੰ ਸਰਲ ਉਦਾਹਰਣਾਂ ਨਾਲ ਸਮਝਾਉਂਦੀ ਹੈ, ਅਤੇ ਤੁਹਾਡੀ ਸੁਤੰਤਰ ਸੋਚ ਨੂੰ ਉਤਸ਼ਾਹਿਤ ਕਰਦੀ ਹੈ।',
  },

  // Onboarding Form
  'onboard.title': {
    en: 'Personalize Your AI Learning Journey',
    hi: 'अपनी AI सीखने की यात्रा को अनुकूलित करें',
    pa: 'ਆਪਣੇ AI ਸਿੱਖਣ ਦੇ ਸਫ਼ਰ ਨੂੰ ਨਿੱਜੀ ਬਣਾਓ',
  },
  'onboard.subtitle': {
    en: 'Tell us a bit about yourself so Nova can adapt lesson recommendations and pacing to your interests.',
    hi: 'अपने बारे में थोड़ा बताएं ताकि नोवा आपकी रुचियों के अनुसार पाठ सुझाव और गति निर्धारित कर सके।',
    pa: 'ਆਪਣੇ ਬਾਰੇ ਕੁਝ ਦੱਸੋ ਤਾਂ ਜੋ ਨੋਵਾ ਤੁਹਾਡੀਆਂ ਰੁਚੀਆਂ ਅਨੁਸਾਰ ਸਬਕਾਂ ਦੇ ਸੁਝਾਅ ਅਤੇ ਗਤੀ ਤੈਅ ਕਰ ਸਕੇ।',
  },
  'onboard.nameLabel': {
    en: 'Your Name or Explorer Handle',
    hi: 'आपका नाम या उपनाम',
    pa: 'ਤੁਹਾਡਾ ਨਾਮ ਜਾਂ ਉਪਨਾਮ',
  },
  'onboard.languageLabel': {
    en: 'Preferred Learning Language',
    hi: 'पसंदीदा सीखने की भाषा',
    pa: 'ਤਰਜੀਹੀ ਸਿੱਖਣ ਦੀ ਭਾਸ਼ਾ',
  },
  'onboard.ageLabel': {
    en: 'Age Group',
    hi: 'आयु वर्ग',
    pa: 'ਉਮਰ ਵਰਗ',
  },
  'onboard.ageOption1': {
    en: '13–15 Years Old (Middle / Early High School)',
    hi: '13–15 वर्ष (माध्यमिक / शुरुआती हाई स्कूल)',
    pa: '13–15 ਸਾਲ (ਮਿਡਲ / ਸ਼ੁਰੂਆਤੀ ਹਾਈ ਸਕੂਲ)',
  },
  'onboard.ageOption2': {
    en: '16–18 Years Old (Upper High School / Pre-College)',
    hi: '16–18 वर्ष (सीनियर सेकंडरी / कॉलेज पूर्व)',
    pa: '16–18 ਸਾਲ (ਸੀਨੀਅਰ ਸੈਕੰਡਰੀ / ਕਾਲਜ ਤੋਂ ਪਹਿਲਾਂ)',
  },
  'onboard.levelLabel': {
    en: 'Current AI Knowledge Level',
    hi: 'वर्तमान AI ज्ञान स्तर',
    pa: 'ਮੌਜੂਦਾ AI ਗਿਆਨ ਪੱਧਰ',
  },
  'onboard.levelBeginner': {
    en: 'Beginner — New to AI, curious how it functions',
    hi: 'आरंभिक — AI के लिए नए हैं, जानना चाहते हैं यह कैसे काम करता है',
    pa: 'ਮੁੱਢਲਾ — AI ਲਈ ਨਵੇਂ ਹੋ, ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋ ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
  },
  'onboard.levelIntermediate': {
    en: 'Intermediate — Have used ChatGPT/Claude, want deeper understanding',
    hi: 'मध्यम — ChatGPT/Claude का उपयोग किया है, गहरी समझ चाहते हैं',
    pa: 'ਮੱਧਵਰਤੀ — ChatGPT/Claude ਦੀ ਵਰਤੋਂ ਕੀਤੀ ਹੈ, ਡੂੰਘੀ ਸਮਝ ਚਾਹੁੰਦੇ ਹੋ',
  },
  'onboard.levelAdvanced': {
    en: 'Advanced — Know some coding or ML, ready to build projects',
    hi: 'उन्नत — कोडिंग या ML से परिचित हैं, प्रोजेक्ट बनाने के लिए तैयार हैं',
    pa: 'ਉੱਨਤ — ਕੋਡਿੰਗ ਜਾਂ ML ਦੀ ਜਾਣਕਾਰੀ ਹੈ, ਪ੍ਰੋਜੈਕਟ ਬਣਾਉਣ ਲਈ ਤਿਆਰ ਹੋ',
  },
  'onboard.interestsLabel': {
    en: 'Primary Passions & Interests (Select multiple)',
    hi: 'मुख्य रुचियां और पसंदीदा विषय',
    pa: 'ਮੁੱਖ ਰੁਚੀਆਂ ਅਤੇ ਮਨਪਸੰਦ ਵਿਸ਼ੇ',
  },
  'onboard.goalsLabel': {
    en: 'What is your primary AI goal?',
    hi: 'आपका प्राथमिक AI लक्ष्य क्या है?',
    pa: 'ਤੁਹਾਡਾ ਮੁੱਖ AI ਟੀਚਾ ਕੀ ਹੈ?',
  },
  'onboard.goalUnderstand': {
    en: 'Understand how AI works under the hood',
    hi: 'समझना कि AI अंदरूनी रूप से कैसे काम करता है',
    pa: 'ਸਮਝਣਾ ਕਿ AI ਅੰਦਰੂਨੀ ਤੌਰ \'ਤੇ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
  },
  'onboard.goalTools': {
    en: 'Learn to use AI tools effectively for school',
    hi: 'स्कूल की पढ़ाई के लिए AI टूल्स का प्रभावी उपयोग सीखना',
    pa: 'ਸਕੂਲ ਦੀ ਪੜ੍ਹਾਈ ਲਈ AI ਟੂਲਸ ਦੀ ਸਹੀ ਵਰਤੋਂ ਸਿੱਖਣਾ',
  },
  'onboard.goalPrompting': {
    en: 'Master prompt engineering and clarity',
    hi: 'प्रॉम्प्ट इंजीनियरिंग और स्पष्टता में महारत हासिल करना',
    pa: 'ਪ੍ਰੋਂਪਟ ਇੰਜੀਨੀਅਰਿੰਗ ਅਤੇ ਸਪੱਸ਼ਟਤਾ ਵਿੱਚ ਮੁਹਾਰਤ ਹਾਸਲ ਕਰਨਾ',
  },
  'onboard.goalProjects': {
    en: 'Build hands-on practical AI projects',
    hi: 'व्यावहारिक AI प्रोजेक्ट्स का निर्माण करना',
    pa: 'ਵਿਹਾਰਕ AI ਪ੍ਰੋਜੈਕਟਾਂ ਦਾ ਨਿਰਮਾਣ ਕਰਨਾ',
  },
  'onboard.stylesLabel': {
    en: 'Preferred Learning Style',
    hi: 'सीखने की पसंदीदा शैली',
    pa: 'ਸਿੱਖਣ ਦੀ ਮਨਪਸੰਦ ਸ਼ੈਲੀ',
  },
  'onboard.submitBtn': {
    en: 'Complete Setup & Enter Dashboard',
    hi: 'सेटअप पूरा करें और डैशबोर्ड पर जाएं',
    pa: 'ਸੈੱਟਅੱਪ ਪੂਰਾ ਕਰੋ ਅਤੇ ਡੈਸ਼ਬੋਰਡ \'ਤੇ ਜਾਓ',
  },

  // Dashboard Page
  'dash.welcome': {
    en: 'Welcome back,',
    hi: 'स्वागत है,',
    pa: 'ਜੀ ਆਇਆਂ ਨੂੰ,',
  },
  'dash.overallProgress': {
    en: 'Curriculum Progress',
    hi: 'पाठ्यक्रम प्रगति',
    pa: 'ਪਾਠਕ੍ਰਮ ਤਰੱਕੀ',
  },
  'dash.activeStreak': {
    en: 'Active Streak',
    hi: 'सक्रिय स्ट्रीक',
    pa: 'ਸਰਗਰਮ ਸਿਲਸਿਲਾ',
  },
  'dash.avgScore': {
    en: 'Avg Quiz Score',
    hi: 'औसत क्विज स्कोर',
    pa: 'ਔਸਤ ਕੁਇਜ਼ ਸਕੋਰ',
  },
  'dash.modulesCompleted': {
    en: 'Modules Finished',
    hi: 'पूर्ण किए गए मॉड्यूल',
    pa: 'ਮੁਕੰਮਲ ਕੀਤੇ ਮੋਡੀਊਲ',
  },
  'dash.recommendedTitle': {
    en: 'Recommended Next Step',
    hi: 'अनुशंसित अगला कदम',
    pa: 'ਸਿਫ਼ਾਰਸ਼ ਕੀਤਾ ਅਗਲਾ ਕਦਮ',
  },
  'dash.resumeLesson': {
    en: 'Start Lesson',
    hi: 'पाठ शुरू करें',
    pa: 'ਸਬਕ ਸ਼ੁਰੂ ਕਰੋ',
  },
  'dash.recommendedProjects': {
    en: 'Recommended Hands-On Projects',
    hi: 'अनुशंसित व्यावहारिक प्रोजेक्ट',
    pa: 'ਸਿਫ਼ਾਰਸ਼ ਕੀਤੇ ਵਿਹਾਰਕ ਪ੍ਰੋਜੈਕਟ',
  },
  'dash.exploreLab': {
    en: 'Explore Project Lab',
    hi: 'प्रोजेक्ट लैब देखें',
    pa: 'ਪ੍ਰੋਜੈਕਟ ਲੈਬ ਦੇਖੋ',
  },
  'dash.achievements': {
    en: 'Badges & Achievements',
    hi: 'बैज और उपलब्धियां',
    pa: 'ਬੈਜ ਅਤੇ ਪ੍ਰਾਪਤੀਆਂ',
  },
  'dash.recentActivity': {
    en: 'Recent Learning Activities',
    hi: 'हाल की गतिविधियां',
    pa: 'ਹਾਲੀਆ ਸਰਗਰਮੀਆਂ',
  },
  'dash.noActivity': {
    en: 'No activities logged yet. Complete a lesson or quiz to see your timeline!',
    hi: 'अभी तक कोई गतिविधि दर्ज नहीं है। अपनी समयरेखा देखने के लिए कोई पाठ या क्विज पूरा करें!',
    pa: 'ਅਜੇ ਕੋਈ ਸਰਗਰਮੀ ਦਰਜ ਨਹੀਂ ਹੈ। ਆਪਣੀ ਸਮਾਂ-ਰੇਖਾ ਦੇਖਣ ਲਈ ਕੋਈ ਸਬਕ ਜਾਂ ਕੁਇਜ਼ ਪੂਰਾ ਕਰੋ!',
  },

  // Learn Page
  'learn.headerTitle': {
    en: 'AI Literacy Curriculum',
    hi: 'AI साक्षरता पाठ्यक्रम',
    pa: 'AI ਸਾਖਰਤਾ ਪਾਠਕ੍ਰਮ',
  },
  'learn.headerSubtitle': {
    en: '10 structured modules taking you from AI principles to hands-on creation and ethical responsibility.',
    hi: '10 संरचित मॉड्यूल जो आपको बुनियादी सिद्धांतों से व्यावहारिक निर्माण और नैतिक जिम्मेदारी तक ले जाते हैं।',
    pa: '10 ਸੰਰਚਿਤ ਮੋਡੀਊਲ ਜੋ ਤੁਹਾਨੂੰ ਬੁਨਿਆਦੀ ਸਿਧਾਂਤਾਂ ਤੋਂ ਵਿਹਾਰਕ ਨਿਰਮਾਣ ਅਤੇ ਨੈਤਿਕ ਜ਼ਿੰਮੇਵਾਰੀ ਤੱਕ ਲੈ ਜਾਂਦੇ ਹਨ।',
  },
  'learn.module': {
    en: 'Module',
    hi: 'मॉड्यूल',
    pa: 'ਮੋਡੀਊਲ',
  },
  'learn.objectives': {
    en: 'Learning Objectives',
    hi: 'सीखने के मुख्य उद्देश्य',
    pa: 'ਸਿੱਖਣ ਦੇ ਮੁੱਖ ਉਦੇਸ਼',
  },
  'learn.lessonContent': {
    en: 'Core Lesson & Intuitive Explanation',
    hi: 'मुख्य पाठ और स्पष्ट व्याख्या',
    pa: 'ਮੁੱਖ ਸਬਕ ਅਤੇ ਸਪੱਸ਼ਟ ਵਿਆਖਿਆ',
  },
  'learn.workedExample': {
    en: 'Interactive Worked Example',
    hi: 'व्यावहारिक उदाहरण',
    pa: 'ਵਿਹਾਰਕ ਉਦਾਹਰਣ',
  },
  'learn.takeaways': {
    en: 'Key Takeaways',
    hi: 'महत्वपूर्ण निष्कर्ष',
    pa: 'ਮੁੱਖ ਸਿੱਟੇ',
  },
  'learn.interactiveActivity': {
    en: 'Hands-on Mini Activity',
    hi: 'व्यावहारिक मिनी गतिविधि',
    pa: 'ਵਿਹਾਰਕ ਮਿੰਨੀ ਸਰਗਰਮੀ',
  },
  'learn.markComplete': {
    en: 'Mark Module as Completed',
    hi: 'मॉड्यूल को पूर्ण चिह्नित करें',
    pa: 'ਮੋਡੀਊਲ ਨੂੰ ਮੁਕੰਮਲ ਚਿੰਨ੍ਹਿਤ ਕਰੋ',
  },
  'learn.completedBadge': {
    en: 'Lesson Completed',
    hi: 'पाठ पूरा हुआ',
    pa: 'ਸਬਕ ਮੁਕੰਮਲ ਹੋਇਆ',
  },
  'learn.takeQuiz': {
    en: 'Take Knowledge Check Quiz',
    hi: 'ज्ञान जांच क्विज दें',
    pa: 'ਗਿਆਨ ਪਰਖ ਕੁਇਜ਼ ਦਿਓ',
  },

  // Nova AI Chat
  'chat.title': {
    en: 'Chat with Nova',
    hi: 'नोवा से बातचीत करें',
    pa: 'ਨੋਵਾ ਨਾਲ ਗੱਲਬਾਤ ਕਰੋ',
  },
  'chat.subtitle': {
    en: 'Your personalized AI literacy mentor. Ask any AI question, brainstorm projects, or refine prompts.',
    hi: 'आपकी व्यक्तिगत AI मेंटर। कोई भी AI प्रश्न पूछें, प्रोजेक्ट्स पर विचार करें या प्रॉम्प्ट सुधारें।',
    pa: 'ਤੁਹਾਡੀ ਨਿੱਜੀ AI ਮੈਂਟਰ। ਕੋਈ ਵੀ AI ਸਵਾਲ ਪੁੱਛੋ, ਪ੍ਰੋਜੈਕਟਾਂ \'ਤੇ ਵਿਚਾਰ ਕਰੋ ਜਾਂ ਪ੍ਰੋਂਪਟ ਸੁਧਾਰੋ।',
  },
  'chat.demoNotice': {
    en: 'Simulated Demo Mode active. Live API responses or high-fidelity simulated guidance ready.',
    hi: 'डेमो मोड सक्रिय है। लाइव API या उच्च-गुणवत्ता वाली सिमुलेटेड मेंटरशिप उपलब्ध है।',
    pa: 'ਡੈਮੋ ਮੋਡ ਸਰਗਰਮ ਹੈ। ਲਾਈਵ API ਜਾਂ ਉੱਚ-ਗੁਣਵੱਤਾ ਵਾਲੀ ਸਿਮੂਲੇਟਿਡ ਮੈਂਟਰਸ਼ਿਪ ਉਪਲਬਧ ਹੈ।',
  },
  'chat.inputPlaceholder': {
    en: 'Ask Nova anything about AI, prompting, bias, or projects...',
    hi: 'नोवा से AI, प्रॉम्प्ट, पूर्वाग्रह या प्रोजेक्ट्स के बारे में कुछ भी पूछें...',
    pa: 'ਨੋਵਾ ਤੋਂ AI, ਪ੍ਰੋਂਪਟ, ਪੱਖਪਾਤ ਜਾਂ ਪ੍ਰੋਜੈਕਟਾਂ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ...',
  },
  'chat.send': {
    en: 'Send',
    hi: 'भेजें',
    pa: 'ਭੇਜੋ',
  },
  'chat.voiceOn': {
    en: 'Voice Narration ON',
    hi: 'आवाज वाचन चालू',
    pa: 'ਆਵਾਜ਼ ਸੁਣਨਾ ਚਾਲੂ',
  },
  'chat.voiceOff': {
    en: 'Voice Narration OFF',
    hi: 'आवाज वाचन बंद',
    pa: 'ਆਵਾਜ਼ ਸੁਣਨਾ ਬੰਦ',
  },
  'chat.quickPromptsTitle': {
    en: 'Try asking Nova:',
    hi: 'नोवा से ये पूछकर देखें:',
    pa: 'ਨੋਵਾ ਤੋਂ ਇਹ ਪੁੱਛ ਕੇ ਦੇਖੋ:',
  },
  'chat.prompt1': {
    en: 'Why do AI models hallucinate facts?',
    hi: 'AI मॉडल्स गलत तथ्य (Hallucinations) क्यों गढ़ते हैं?',
    pa: 'AI ਮਾਡਲ ਗਲਤ ਤੱਥ (Hallucinations) ਕਿਉਂ ਘੜਦੇ ਹਨ?',
  },
  'chat.prompt2': {
    en: 'How do I use the CLEAR prompt framework?',
    hi: 'CLEAR प्रॉम्प्ट फ्रेमवर्क का उपयोग कैसे करें?',
    pa: 'CLEAR ਪ੍ਰੋਂਪਟ ਫਰੇਮਵਰਕ ਦੀ ਵਰਤੋਂ ਕਿਵੇਂ ਕਰੀਏ?',
  },
  'chat.prompt3': {
    en: 'How does an LLM predict the next token?',
    hi: 'LLM अगले टोकन का अनुमान कैसे लगाता है?',
    pa: 'LLM ਅਗਲੇ ਟੋਕਨ ਦਾ ਅੰਦਾਜ਼ਾ ਕਿਵੇਂ ਲਗਾਉਂਦਾ ਹੈ?',
  },
  'chat.prompt4': {
    en: 'What practical AI project should I build?',
    hi: 'मुझे कौन सा व्यावहारिक AI प्रोजेक्ट बनाना चाहिए?',
    pa: 'ਮੈਨੂੰ ਕਿਹੜਾ ਵਿਹਾਰਕ AI ਪ੍ਰੋਜੈਕਟ ਬਣਾਉਣਾ ਚਾਹੀਦਾ ਹੈ?',
  },

  // Quizzes
  'quiz.title': {
    en: 'Knowledge Check Quiz',
    hi: 'ज्ञान जांच क्विज',
    pa: 'ਗਿਆਨ ਪਰਖ ਕੁਇਜ਼',
  },
  'quiz.selectModule': {
    en: 'Select Module Quiz',
    hi: 'मॉड्यूल क्विज चुनें',
    pa: 'ਮੋਡੀਊਲ ਕੁਇਜ਼ ਚੁਣੋ',
  },
  'quiz.question': {
    en: 'Question',
    hi: 'प्रश्न',
    pa: 'ਸਵਾਲ',
  },
  'quiz.of': {
    en: 'of',
    hi: 'का',
    pa: 'ਵਿੱਚੋਂ',
  },
  'quiz.submitAnswers': {
    en: 'Submit Quiz Answers',
    hi: 'क्विज उत्तर जमा करें',
    pa: 'ਕੁਇਜ਼ ਜਵਾਬ ਜਮ੍ਹਾਂ ਕਰੋ',
  },
  'quiz.passedTitle': {
    en: 'Congratulations! You Passed!',
    hi: 'बधाई हो! आप उत्तीर्ण हुए!',
    pa: 'ਵਧਾਈਆਂ! ਤੁਸੀਂ ਪਾਸ ਹੋ ਗਏ!',
  },
  'quiz.retryTitle': {
    en: 'Review Recommended',
    hi: 'समीक्षा अनुशंसित है',
    pa: 'ਸਮੀਖਿਆ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਹੈ',
  },
  'quiz.yourScore': {
    en: 'Your Score:',
    hi: 'आपका स्कोर:',
    pa: 'ਤੁਹਾਡਾ ਸਕੋਰ:',
  },
  'quiz.retryBtn': {
    en: 'Retry Quiz',
    hi: 'पुनः प्रयास करें',
    pa: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
  },
  'quiz.nextModuleBtn': {
    en: 'Continue to Next Lesson',
    hi: 'अगले पाठ पर आगे बढ़ें',
    pa: 'ਅਗਲੇ ਸਬਕ \'ਤੇ ਅੱਗੇ ਵਧੋ',
  },
  'quiz.explanation': {
    en: 'Explanation:',
    hi: 'स्पष्टीकरण:',
    pa: 'ਵਿਆਖਿਆ:',
  },

  // Project Lab
  'project.headerTitle': {
    en: 'AI Project Lab',
    hi: 'AI प्रोजेक्ट लैब',
    pa: 'AI ਪ੍ਰੋਜੈਕਟ ਲੈਬ',
  },
  'project.headerSubtitle': {
    en: 'Transform theoretical knowledge into practical tools. Build prompt templates, fact-checkers, and classifiers.',
    hi: 'सैद्धांतिक ज्ञान को व्यावहारिक टूल्स में बदलें। प्रॉम्प्ट टेम्प्लेट, तथ्य-जांचकर्ता और क्लासिफायर बनाएं।',
    pa: 'ਸਿਧਾਂਤਕ ਗਿਆਨ ਨੂੰ ਵਿਹਾਰਕ ਸੰਦਾਂ ਵਿੱਚ ਬਦਲੋ। ਪ੍ਰੋਂਪਟ ਟੈਂਪਲੇਟ, ਤੱਥ-ਪੜਤਾਲੀ ਅਤੇ ਕਲਾਸੀਫਾਇਰ ਬਣਾਓ।',
  },
  'project.filterAll': {
    en: 'All Projects',
    hi: 'सभी प्रोजेक्ट्स',
    pa: 'ਸਾਰੇ ਪ੍ਰੋਜੈਕਟ',
  },
  'project.problemStatement': {
    en: 'The Problem Statement',
    hi: 'समस्या का विवरण',
    pa: 'ਸਮੱਸਿਆ ਦਾ ਵੇਰਵਾ',
  },
  'project.steps': {
    en: 'Step-by-Step Blueprint',
    hi: 'चरण-दर-चरण योजना',
    pa: 'ਕਦਮ-ਦਰ-ਕਦਮ ਯੋਜਨਾ',
  },
  'project.deliverable': {
    en: 'Deliverable:',
    hi: 'अपेक्षित आउटपुट:',
    pa: 'ਲੋੜੀਂਦਾ ਆਉਟਪੁੱਟ:',
  },
  'project.exampleIO': {
    en: 'Example Input & Output',
    hi: 'उदाहरण इनपुट और आउटपुट',
    pa: 'ਉਦਾਹਰਣ ਇਨਪੁੱਟ ਅਤੇ ਆਉਟਪੁੱਟ',
  },
  'project.testingChecklist': {
    en: 'Verification Checklist',
    hi: 'सत्यापन चेकलिस्ट',
    pa: 'ਪੁਸ਼ਟੀ ਚੈੱਕਲਿਸਟ',
  },
  'project.completeBtn': {
    en: 'Mark Project as Completed',
    hi: 'प्रोजेक्ट को पूर्ण चिह्नित करें',
    pa: 'ਪ੍ਰੋਜੈਕਟ ਨੂੰ ਮੁਕੰਮਲ ਚਿੰਨ੍ਹਿਤ ਕਰੋ',
  },
  'project.completedNotice': {
    en: 'Project Completed! Badge Unlocked.',
    hi: 'प्रोजेक्ट पूरा हुआ! बैज अनलॉक हुआ।',
    pa: 'ਪ੍ਰੋਜੈਕਟ ਮੁਕੰਮਲ ਹੋਇਆ! ਬੈਜ ਅਨਲੌਕ ਹੋਇਆ।',
  },

  // Responsible AI Page
  'responsible.headerTitle': {
    en: 'Responsible & Ethical AI',
    hi: 'जिम्मेदार और नैतिक AI',
    pa: 'ਜ਼ਿੰਮੇਵਾਰ ਅਤੇ ਨੈਤਿਕ AI',
  },
  'responsible.headerSubtitle': {
    en: 'Explore realistic ethical dilemmas: hallucinations, privacy, bias, deepfakes, and human accountability.',
    hi: 'वास्तविक नैतिक दुविधाओं का अन्वेषण करें: AI भ्रम, गोपनीयता, पूर्वाग्रह, डीपफेक और मानवीय जिम्मेदारी।',
    pa: 'ਅਸਲ ਨੈਤਿਕ ਦੁਵਿਧਾਵਾਂ ਦੀ ਪੜਚੋਲ ਕਰੋ: AI ਭਰਮ, ਨਿੱਜਤਾ, ਪੱਖਪਾਤ, ਡੀਪਫੇਕ ਅਤੇ ਮਨੁੱਖੀ ਜ਼ਿੰਮੇਵਾਰੀ।',
  },
  'responsible.corePrinciples': {
    en: 'Core Principles',
    hi: 'मूल सिद्धांत',
    pa: 'ਮੁੱਖ ਸਿਧਾਂਤ',
  },
  'responsible.dilemmaScenario': {
    en: 'Interactive Ethical Dilemma',
    hi: 'संवादात्मक नैतिक दुविधा',
    pa: 'ਇੰਟਰਐਕਟਿਵ ਨੈਤਿਕ ਦੁਵਿਧਾ',
  },
  'responsible.makeChoice': {
    en: 'What would you do?',
    hi: 'आप क्या करेंगे?',
    pa: 'ਤੁਸੀਂ ਕੀ ਕਰੋਗੇ?',
  },

  // Progress Page
  'progress.headerTitle': {
    en: 'Your Learning Journey & Achievements',
    hi: 'आपकी सीखने की यात्रा और उपलब्धियां',
    pa: 'ਤੁਹਾਡਾ ਸਿੱਖਣ ਦਾ ਸਫ਼ਰ ਅਤੇ ਪ੍ਰਾਪਤੀਆਂ',
  },
  'progress.headerSubtitle': {
    en: 'Track your milestones, quiz performance, and earned credentials on your path from AI user to AI creator.',
    hi: 'AI उपभोक्ता से AI निर्माता बनने के अपने सफर पर मील के पत्थर, क्विज प्रदर्शन और अर्जित बैज देखें।',
    pa: 'AI ਖਪਤਕਾਰ ਤੋਂ AI ਸਿਰਜਣਹਾਰ ਬਣਨ ਦੇ ਆਪਣੇ ਰਸਤੇ \'ਤੇ ਮੀਲ ਪੱਥਰ, ਕੁਇਜ਼ ਪ੍ਰਦਰਸ਼ਨ ਅਤੇ ਪ੍ਰਾਪਤ ਬੈਜ ਦੇਖੋ।',
  },
  'progress.badgesUnlocked': {
    en: 'Badges Earned',
    hi: 'अर्जित बैज',
    pa: 'ਪ੍ਰਾਪਤ ਕੀਤੇ ਬੈਜ',
  },

  // Settings Modal
  'settings.title': {
    en: 'Learning Preferences & Settings',
    hi: 'सीखने की प्राथमिकताएं और सेटिंग्स',
    pa: 'ਸਿੱਖਣ ਦੀਆਂ ਤਰਜੀਹਾਂ ਅਤੇ ਸੈਟਿੰਗਾਂ',
  },
  'settings.switchLanguage': {
    en: 'Switch Learning Language',
    hi: 'सीखने की भाषा बदलें',
    pa: 'ਸਿੱਖਣ ਦੀ ਭਾਸ਼ਾ ਬਦਲੋ',
  },
  'settings.ttsVoice': {
    en: 'Nova Voice Narration (TTS)',
    hi: 'नोवा आवाज वाचन (TTS)',
    pa: 'ਨੋਵਾ ਆਵਾਜ਼ ਸੁਣਨਾ (TTS)',
  },
  'settings.resetProfile': {
    en: 'Reset Progress & Data',
    hi: 'प्रगति और डेटा रीसेट करें',
    pa: 'ਤਰੱਕੀ ਅਤੇ ਡੇਟਾ ਰੀਸੈੱਟ ਕਰੋ',
  },
  'settings.resetWarning': {
    en: 'This will clear all completed modules, quiz scores, and streak data.',
    hi: 'यह सभी पूर्ण किए गए मॉड्यूल, क्विज स्कोर और स्ट्रीक डेटा को मिटा देगा।',
    pa: 'ਇਹ ਸਾਰੇ ਮੁਕੰਮਲ ਕੀਤੇ ਮੋਡੀਊਲ, ਕੁਇਜ਼ ਸਕੋਰ ਅਤੇ ਸਟ੍ਰੀਕ ਡੇਟਾ ਨੂੰ ਮਿਟਾ ਦੇਵੇਗਾ।',
  },
  'settings.resetBtn': {
    en: 'Reset All Data',
    hi: 'सभी डेटा रीसेट करें',
    pa: 'ਸਾਰਾ ਡੇਟਾ ਰੀਸੈੱਟ ਕਰੋ',
  },
  'settings.saveClose': {
    en: 'Save & Close',
    hi: 'सहेजें और बंद करें',
    pa: 'ਸੰਭਾਲੋ ਅਤੇ ਬੰਦ ਕਰੋ',
  },
};

export function getTranslation(key: string, lang: Language = 'en'): string {
  const item = (translations as any)[key];
  if (!item) return key;
  return item[lang] || item['en'] || key;
}
