import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Sparkles, Mic, Brain, AlertCircle } from 'lucide-react';
import { AvatarState } from '../../types';
import { defaultAvatarProvider } from '../../services/avatar/placeholderProvider';

interface NovaAvatarProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  state?: AvatarState;
  showControls?: boolean;
  className?: string;
}

export const NovaAvatar: React.FC<NovaAvatarProps> = ({
  size = 'md',
  state: externalState,
  showControls = true,
  className = '',
}) => {
  const [internalState, setInternalState] = useState<AvatarState>(defaultAvatarProvider.getState());
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);

  const activeState = externalState || internalState;

  useEffect(() => {
    const unsubscribe = defaultAvatarProvider.onStateChange((newState) => {
      setInternalState(newState);
    });
    return () => unsubscribe();
  }, []);

  const toggleVoice = () => {
    const nextVoice = !voiceEnabled;
    setVoiceEnabled(nextVoice);
    defaultAvatarProvider.initialize({ voiceEnabled: nextVoice });
    if (!nextVoice) {
      defaultAvatarProvider.stopSpeaking();
    }
  };

  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-36 h-36',
  };

  const getStatusBadge = () => {
    switch (activeState) {
      case 'listening':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm animate-pulse">
            <Mic className="w-3 h-3 text-emerald-600" />
            Listening
          </span>
        );
      case 'thinking':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200 shadow-sm animate-pulse">
            <Brain className="w-3 h-3 text-purple-600 animate-spin" />
            Thinking...
          </span>
        );
      case 'speaking':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm">
            <span className="flex gap-0.5 items-end h-3">
              <span className="w-0.5 h-2 bg-indigo-600 animate-pulse"></span>
              <span className="w-0.5 h-3 bg-indigo-600 animate-pulse delay-75"></span>
              <span className="w-0.5 h-1.5 bg-indigo-600 animate-pulse delay-150"></span>
            </span>
            Speaking
          </span>
        );
      case 'error':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 shadow-sm">
            <AlertCircle className="w-3 h-3 text-amber-600" />
            Status Alert
          </span>
        );
      case 'idle':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-lavender-50 text-lavender-700 border border-lavender-200 shadow-sm">
            <Sparkles className="w-3 h-3 text-lavender-600" />
            Nova • Online
          </span>
        );
    }
  };

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div className="relative group">
        {/* Glow & Aura based on state */}
        <div
          className={`absolute -inset-1 rounded-full blur-md opacity-70 transition-all duration-500 ${
            activeState === 'speaking'
              ? 'bg-gradient-to-r from-purple-500 to-indigo-500 scale-110 opacity-90'
              : activeState === 'thinking'
              ? 'bg-gradient-to-r from-lavender-400 to-purple-400 animate-spin'
              : 'bg-lavender-200'
          }`}
        />

        {/* Avatar Container */}
        <div
          className={`relative ${sizeClasses[size]} rounded-full bg-gradient-to-b from-lavender-100 via-white to-lavender-200 border-2 border-lavender-300 flex items-center justify-center shadow-soft overflow-hidden transition-transform duration-300 ${
            activeState === 'speaking' ? 'scale-105' : 'hover:scale-105'
          }`}
        >
          {/* Nova Stylized Avatar SVG */}
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full p-1"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background geometric accents */}
            <circle cx="50" cy="50" r="42" fill="#F7F5FF" stroke="#E0DAF5" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="34" stroke="#D2C2FD" strokeWidth="1" strokeDasharray="3 3" />
            
            {/* Nova Core Figure */}
            <path
              d="M50 22C38 22 30 31 30 43C30 54 39 63 50 63C61 63 70 54 70 43C70 31 62 22 50 22Z"
              fill="url(#nova-grad)"
            />
            {/* Eyes */}
            <ellipse cx="44" cy="42" rx="3" ry="4" fill="#1F2421" />
            <circle cx="45" cy="40.5" r="1.2" fill="#FFFFFF" />
            <ellipse cx="56" cy="42" rx="3" ry="4" fill="#1F2421" />
            <circle cx="57" cy="40.5" r="1.2" fill="#FFFFFF" />
            
            {/* Friendly mouth depending on speaking state */}
            {activeState === 'speaking' ? (
              <path d="M46 51C47.5 53 52.5 53 54 51C53 55 47 55 46 51Z" fill="#1F2421" />
            ) : (
              <path d="M46 50C48 52.5 52 52.5 54 50" stroke="#1F2421" strokeWidth="2" strokeLinecap="round" />
            )}

            {/* Sparkle antenna */}
            <path d="M50 22V14" stroke="#7C5CFC" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="50" cy="12" r="3" fill="#7C5CFC" className={activeState === 'thinking' ? 'animate-ping' : ''} />

            {/* Shoulders */}
            <path
              d="M26 84C26 71 36 67 50 67C64 67 74 71 74 84"
              fill="#EDE9FE"
              stroke="#D2C2FD"
              strokeWidth="2"
            />

            <defs>
              <linearGradient id="nova-grad" x1="30" y1="22" x2="70" y2="63" gradientUnits="userSpaceOnUse">
                <stop stopColor="#EDE9FE" />
                <stop offset="1" stopColor="#D2C2FD" />
              </linearGradient>
            </defs>
          </svg>

          {/* Voice soundwaves overlay when speaking */}
          {activeState === 'speaking' && (
            <div className="absolute inset-0 bg-lavender-600/10 backdrop-blur-[0.5px] flex items-center justify-center">
              <div className="flex gap-1 items-center h-4">
                <span className="w-1 bg-lavender-600 rounded-full animate-bounce h-2"></span>
                <span className="w-1 bg-lavender-600 rounded-full animate-bounce h-4 delay-100"></span>
                <span className="w-1 bg-lavender-600 rounded-full animate-bounce h-3 delay-200"></span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Status Label and Audio Toggle */}
      {showControls && (
        <div className="flex items-center gap-2">
          {getStatusBadge()}
          <button
            onClick={toggleVoice}
            title={voiceEnabled ? 'Mute Nova Voice' : 'Enable Nova Voice (Browser TTS demo)'}
            className={`p-1.5 rounded-full border transition-colors ${
              voiceEnabled
                ? 'bg-lavender-600 text-white border-lavender-600 hover:bg-lavender-700'
                : 'bg-white text-charcoal-500 border-charcoal-200 hover:bg-lavender-50 hover:text-lavender-700'
            }`}
          >
            {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>
        </div>
      )}
    </div>
  );
};
