import { AvatarProvider, AvatarConfig, AvatarStateCallback } from './avatarProvider';
import { AvatarState } from '../../types';

export class PlaceholderAvatarProvider implements AvatarProvider {
  private currentState: AvatarState = 'idle';
  private listeners: Set<AvatarStateCallback> = new Set();
  private config: AvatarConfig = {
    voiceEnabled: false,
    speechRate: 1.0,
    pitch: 1.0,
    volume: 1.0,
    languageLocale: 'en-US',
  };
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  async initialize(config?: AvatarConfig): Promise<boolean> {
    if (config) {
      this.config = { ...this.config, ...config };
    }
    this.setState('idle');
    return true;
  }

  async speak(text: string, audioUrl?: string, languageLocale?: string): Promise<void> {
    this.stopSpeaking();

    // Strip demo prefix or markdown stars for cleaner speech if reading aloud
    const cleanedText = text
      .replace(/\[DEMO MODE:[^\]]+\]/g, '')
      .replace(/\[डेमो मोड:[^\]]+\]/g, '')
      .replace(/\[ਡੈਮੋ ਮੋਡ:[^\]]+\]/g, '')
      .replace(/[*_#`]/g, '')
      .replace(/https?:\/\/\S+/g, 'link')
      .trim();

    if (!cleanedText) return;

    this.setState('speaking');

    const targetLocale = languageLocale || this.config.languageLocale || 'en-US';

    if (this.config.voiceEnabled && this.synth) {
      return new Promise<void>((resolve) => {
        try {
          const utterance = new SpeechSynthesisUtterance(cleanedText);
          utterance.rate = this.config.speechRate || 1.0;
          utterance.pitch = this.config.pitch || 1.0;
          utterance.volume = this.config.volume || 1.0;
          utterance.lang = targetLocale;

          // Attempt to find voice matching language locale (e.g. 'hi-IN', 'pa-IN', 'en-US')
          const voices = this.synth?.getVoices() || [];
          const prefix = targetLocale.slice(0, 2).toLowerCase();
          const matchedVoice = voices.find(v => v.lang.toLowerCase().startsWith(prefix))
            || voices.find(v => v.lang.startsWith('en'));

          if (matchedVoice) {
            utterance.voice = matchedVoice;
          }

          utterance.onend = () => {
            this.setState('idle');
            this.currentUtterance = null;
            resolve();
          };

          utterance.onerror = (e) => {
            console.warn('SpeechSynthesis error:', e);
            this.setState('idle');
            this.currentUtterance = null;
            resolve();
          };

          this.currentUtterance = utterance;
          this.synth?.speak(utterance);
        } catch (err) {
          console.warn('Speech synthesis failed:', err);
          this.setState('idle');
          resolve();
        }
      });
    } else {
      // If voice is muted or disabled, simulate visual speaking animation for 3 seconds then return to idle
      return new Promise<void>((resolve) => {
        const timeout = setTimeout(() => {
          if (this.currentState === 'speaking') {
            this.setState('idle');
          }
          resolve();
        }, 3000);
      });
    }
  }

  stopSpeaking(): void {
    if (this.synth) {
      this.synth.cancel();
    }
    this.currentUtterance = null;
    if (this.currentState === 'speaking') {
      this.setState('idle');
    }
  }

  setState(state: AvatarState, metadata?: Record<string, any>): void {
    this.currentState = state;
    this.listeners.forEach(cb => cb(state, metadata));
  }

  getState(): AvatarState {
    return this.currentState;
  }

  onStateChange(callback: AvatarStateCallback): () => void {
    this.listeners.add(callback);
    // Notify immediately with current state
    callback(this.currentState);
    return () => {
      this.listeners.delete(callback);
    };
  }

  destroy(): void {
    this.stopSpeaking();
    this.listeners.clear();
  }
}

// Singleton avatar provider instance for the application
export const defaultAvatarProvider = new PlaceholderAvatarProvider();
