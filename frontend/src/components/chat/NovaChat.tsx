import React, { useState, useEffect, useRef } from 'react';
import { Send, Trash2, Sparkles, ShieldCheck, Copy, Check } from 'lucide-react';
import { ChatMessage, AvatarState, Language } from '../../types';
import { NovaAvatar } from '../avatar/NovaAvatar';
import { defaultAvatarProvider } from '../../services/avatar/placeholderProvider';
import { api } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';

interface NovaChatProps {
  studentId?: string;
  className?: string;
}

export const NovaChat: React.FC<NovaChatProps> = ({
  studentId = 'guest-student',
  className = '',
}) => {
  const { language, t } = useLanguage();

  const getWelcomeMessage = (lang: Language): string => {
    switch (lang) {
      case 'hi':
        return "नमस्ते! मैं नोवा (Nova) हूँ, आपकी AI मार्गदर्शक और मेंटर। मैं आपको केवल एक AI उपभोक्ता से एक सशक्त AI निर्माता बनाने में मदद करने के लिए यहाँ हूँ!\n\nचाहे आप यह समझना चाहें कि टोकन प्रेडिक्शन कैसे काम करता है, CLEAR प्रॉम्प्टिंग विधि सीखें, किसी AI दावे की तथ्य-जांच करें, या अपना पहला AI प्रोजेक्ट डिज़ाइन करें—मुझसे कुछ भी पूछें!";
      case 'pa':
        return "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਨੋਵਾ (Nova) ਹਾਂ, ਤੁਹਾਡੀ AI ਗਾਈਡ ਅਤੇ ਮੈਂਟਰ। ਮੈਂ ਤੁਹਾਨੂੰ ਸਿਰਫ਼ ਇੱਕ AI ਖਪਤਕਾਰ ਤੋਂ ਇੱਕ ਸਮਰੱਥ AI ਸਿਰਜਣਹਾਰ ਬਣਨ ਵਿੱਚ ਮਦਦ ਕਰਨ ਲਈ ਇੱਥੇ ਹਾਂ!\n\nਭਾਵੇਂ ਤੁਸੀਂ ਇਹ ਸਮਝਣਾ ਚਾਹੋ ਕਿ ਟੋਕਨ ਭਵਿੱਖਬਾਣੀ ਕਿਵੇਂ ਕੰਮ ਕਰਦੀ ਹੈ, CLEAR ਪ੍ਰੋਂਪਟਿੰਗ ਤਰੀਕਾ ਸਿੱਖਣਾ ਹੋਵੇ, ਕਿਸੇ AI ਦਾਅਵੇ ਦੀ ਤੱਥ-ਪੜਤਾਲ ਕਰਨੀ ਹੋਵੇ, ਜਾਂ ਆਪਣਾ ਪਹਿਲਾ AI ਪ੍ਰੋਜੈਕਟ ਤਿਆਰ ਕਰਨਾ ਹੋਵੇ—ਮੈਨੂੰ ਕੁਝ ਵੀ ਪੁੱਛੋ!";
      default:
        return "Hello! I'm Nova, your AI guide and mentor. I'm here to help you move from being just an everyday AI user into becoming an empowered AI creator!\n\nWhether you want to understand how next-token prediction works, learn the CLEAR prompting method, verify an AI claim, or design your first AI project—ask me anything!";
    }
  };

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content: getWelcomeMessage(language),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      is_demo: false,
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [avatarState, setAvatarState] = useState<AvatarState>('idle');
  const [chatStatus, setChatStatus] = useState<{ provider: string; is_demo_mode: boolean; message: string }>({
    provider: 'checking',
    is_demo_mode: false,
    message: 'Checking AI provider',
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    t('chat.prompt1', 'Why do AI models hallucinate facts?'),
    t('chat.prompt2', 'How do I use the CLEAR prompt framework?'),
    t('chat.prompt3', 'How does an LLM predict the next token?'),
    t('chat.prompt4', 'What practical AI project should I build?'),
  ];

  // If language changes and only welcome message exists, update it to the selected language
  useEffect(() => {
    setMessages(prev => {
      if (prev.length === 1 && prev[0].role === 'assistant') {
        return [
          {
            ...prev[0],
            content: getWelcomeMessage(language),
          }
        ];
      }
      return prev;
    });
  }, [language]);

  useEffect(() => {
    api.getChatStatus()
      .then(res => setChatStatus(res))
      .catch(err => console.warn('Could not fetch chat status:', err));
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Update avatar to thinking state
    setAvatarState('thinking');
    defaultAvatarProvider.setState('thinking');

    const localeMap: Record<Language, string> = {
      en: 'en-US',
      hi: 'hi-IN',
      pa: 'pa-IN',
    };
    const targetLocale = localeMap[language] || 'en-US';

    try {
      // Build conversation history for context
      const chatHistory = [...messages, userMsg].map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await api.sendChatMessage(chatHistory, studentId, language);

      const novaReply = res.response?.trim();
      if (!novaReply) {
        throw new Error('The AI provider returned an empty response. Please try again.');
      }
      
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: novaReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        is_demo: res.is_demo,
        flagged: res.flagged,
        provider: res.provider,
      };

      setMessages(prev => [...prev, assistantMsg]);

      // Trigger avatar speaking state & speech synthesis with localized voice
      setAvatarState('speaking');
      defaultAvatarProvider.speak(novaReply, undefined, targetLocale).finally(() => {
        setAvatarState('idle');
      });

    } catch (err: unknown) {
      setAvatarState('error');
      defaultAvatarProvider.setState('error');
      const errorMessage = err instanceof Error && !(err instanceof TypeError)
        ? err.message
        : language === 'hi'
        ? "कनेक्शन में समस्या आई। कृपया बैकएंड और नेटवर्क जांचें, फिर पुनः प्रयास करें।"
        : language === 'pa'
        ? "ਕਨੈਕਸ਼ਨ ਵਿੱਚ ਸਮੱਸਿਆ ਆਈ। ਕਿਰਪਾ ਕਰਕੇ ਬੈਕਐਂਡ ਅਤੇ ਨੈੱਟਵਰਕ ਦੀ ਜਾਂਚ ਕਰੋ, ਫਿਰ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।"
        : "Could not reach the AI service. Check that the backend is running and try again.";
      const errorMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: errorMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        flagged: true,
      };
      setMessages(prev => [...prev, errorMsg]);
      setTimeout(() => {
        setAvatarState('idle');
        defaultAvatarProvider.setState('idle');
      }, 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    defaultAvatarProvider.stopSpeaking();
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        content: language === 'hi'
          ? "बातचीत साफ़ कर दी गई है। आप किस रोमांचक AI विषय के बारे में पूछना चाहते हैं?"
          : language === 'pa'
          ? "ਗੱਲਬਾਤ ਸਾਫ਼ ਕਰ ਦਿੱਤੀ ਗਈ ਹੈ। ਤੁਸੀਂ ਕਿਸ ਦਿਲਚਸਪ AI ਵਿਸ਼ੇ ਬਾਰੇ ਪੁੱਛਣਾ ਚਾਹੁੰਦੇ ਹੋ?"
          : "Conversation cleared. What exciting AI topic would you like to explore next?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
    ]);
  };

  const copyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className={`flex flex-col h-[700px] bg-white rounded-3xl border border-charcoal-200/80 shadow-soft overflow-hidden ${className}`}>
      {/* Mentor Header & Avatar Space */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-cream-50 via-lavender-50/50 to-white border-b border-charcoal-200/60 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <NovaAvatar size="md" state={avatarState} showControls={false} />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-charcoal-900 text-base">Nova</h3>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-lavender-100 text-lavender-700">
                {language === 'hi' ? 'AI मेंटर' : language === 'pa' ? 'AI ਮੈਂਟਰ' : 'AI Mentor'}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-lavender-50 text-lavender-800 border border-lavender-200 uppercase">
                {language === 'hi' ? 'हिन्दी' : language === 'pa' ? 'ਪੰਜਾਬੀ' : 'English'}
              </span>
              {chatStatus.is_demo_mode && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200" title="Simulated AI Mentor responses active without external API keys">
                  {language === 'hi' ? 'डेमो मोड' : language === 'pa' ? 'ਡੈਮੋ ਮੋਡ' : 'Demo Mode'}
                </span>
              )}
            </div>
            <p className="text-xs text-charcoal-500">
              {language === 'hi'
                ? 'जिज्ञासु युवा मस्तिष्कों के लिए व्यक्तिगत मार्गदर्शन (आयु 13–18)'
                : language === 'pa'
                ? 'ਉਤਸੁਕ ਨੌਜਵਾਨ ਦਿਮਾਗ਼ਾਂ ਲਈ ਨਿੱਜੀ ਮਾਰਗਦਰਸ਼ਨ (ਉਮਰ 13–18)'
                : 'Personalized guidance for curious minds (Ages 13–18)'}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-charcoal-200 text-xs text-charcoal-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>
              {language === 'hi' ? 'अवतार सक्रिय' : language === 'pa' ? 'ਅਵਤਾਰ ਸਰਗਰਮ' : 'Avatar Ready'}
            </span>
          </div>

          <button
            onClick={handleClear}
            title={language === 'hi' ? 'चैट इतिहास मिटाएं' : language === 'pa' ? 'ਚੈਟ ਇਤਿਹਾਸ ਸਾਫ਼ ਕਰੋ' : 'Clear Chat History'}
            className="p-2 rounded-xl text-charcoal-500 hover:text-charcoal-800 hover:bg-cream-100 border border-charcoal-200 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-cream-50/30">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-full bg-lavender-100 border border-lavender-200 flex items-center justify-center text-lavender-700 font-bold text-xs flex-shrink-0 mt-0.5">
                  N
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-sm leading-relaxed shadow-xs relative group ${
                  isUser
                    ? 'bg-lavender-600 text-white rounded-br-xs'
                    : msg.flagged
                    ? 'bg-amber-50 text-amber-900 border border-amber-200 rounded-bl-xs'
                    : 'bg-white text-charcoal-800 border border-charcoal-200/80 rounded-bl-xs'
                }`}
              >
                {/* Demo Label badge */}
                {msg.is_demo && (
                  <div className="mb-1.5 text-[10px] font-bold tracking-wide uppercase text-amber-700 bg-amber-100/70 inline-block px-1.5 py-0.5 rounded">
                    {language === 'hi' ? 'सिमुलेटेड डेमो उत्तर' : language === 'pa' ? 'ਸਿਮੂਲੇਟਿਡ ਡੈਮੋ ਜਵਾਬ' : 'Simulated Demo Response'}
                  </div>
                )}

                <div className="whitespace-pre-line break-words font-sans">
                  {msg.content}
                </div>

                <div className="flex items-center justify-between gap-2 mt-2 pt-1 text-[10px] opacity-70 border-t border-black/5">
                  <span>{msg.timestamp}</span>
                  {!isUser && (
                    <button
                      onClick={() => copyMessage(msg.id, msg.content)}
                      className="hover:opacity-100 transition-opacity p-0.5 cursor-pointer"
                      title="Copy text"
                    >
                      {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-lavender-100 border border-lavender-200 flex items-center justify-center text-lavender-700 font-bold text-xs animate-pulse">
              N
            </div>
            <div className="p-4 rounded-2xl bg-white border border-charcoal-200/80 rounded-bl-xs flex items-center gap-1.5 text-xs text-charcoal-500">
              <span className="w-2 h-2 rounded-full bg-lavender-500 animate-bounce"></span>
              <span className="w-2 h-2 rounded-full bg-lavender-500 animate-bounce delay-100"></span>
              <span className="w-2 h-2 rounded-full bg-lavender-500 animate-bounce delay-200"></span>
              <span className="ml-1">
                {language === 'hi' ? 'नोवा सोच रही है...' : language === 'pa' ? 'ਨੋਵਾ ਸੋਚ ਰਹੀ ਹੈ...' : 'Nova is thinking...'}
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Starter Prompts */}
      <div className="px-4 py-2 bg-white border-t border-charcoal-200/40 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        <span className="text-[11px] font-semibold text-charcoal-400 whitespace-nowrap flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-lavender-500" /> {t('chat.quickPromptsTitle', 'Try asking Nova:')}
        </span>
        {suggestedQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="text-xs px-2.5 py-1 rounded-full bg-cream-100 hover:bg-lavender-50 text-charcoal-700 hover:text-lavender-700 border border-charcoal-200/80 whitespace-nowrap transition-colors flex-shrink-0 cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <div className="p-3 sm:p-4 bg-white border-t border-charcoal-200/60">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('chat.inputPlaceholder', 'Ask Nova about AI concepts, prompting, ethics, or project ideas...')}
            className="flex-1 px-4 py-3 rounded-2xl border border-charcoal-200 focus:outline-none focus:ring-2 focus:ring-lavender-500 text-sm text-charcoal-800 placeholder-charcoal-400"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className={`p-3 rounded-2xl transition-all shadow-sm flex items-center justify-center ${
              input.trim() && !loading
                ? 'bg-lavender-600 text-white hover:bg-lavender-700 cursor-pointer'
                : 'bg-charcoal-200 text-charcoal-400 cursor-not-allowed'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <div className="flex items-center justify-between text-[11px] text-charcoal-400 mt-2 px-1">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-600" />
            {language === 'hi'
              ? 'सुरक्षा नियम सक्रिय • व्यक्तिगत डेटा या पासवर्ड कभी साझा न करें'
              : language === 'pa'
              ? 'ਸੁਰੱਖਿਆ ਨਿਯਮ ਸਰਗਰਮ • ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਜਾਂ ਪਾਸਵਰਡ ਕਦੇ ਸਾਂਝਾ ਨਾ ਕਰੋ'
              : 'Student safety guardrails active • Never share passwords or home address'}
          </span>
          <span className="hidden sm:inline">
            {language === 'hi' ? 'भेजने के लिए Enter दबाएं' : language === 'pa' ? 'ਭੇਜਣ ਲਈ Enter ਦਬਾਓ' : 'Press Enter to send'}
          </span>
        </div>
      </div>
    </div>
  );
};
