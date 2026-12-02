import { AvatarState } from '../../types';

export interface AvatarConfig {
  voiceEnabled?: boolean;
  speechRate?: number;
  pitch?: number;
  volume?: number;
  avatarId?: string;
  streamingUrl?: string;
  languageLocale?: string; // 'en-US' | 'hi-IN' | 'pa-IN'
}

export type AvatarStateCallback = (state: AvatarState, metadata?: Record<string, any>) => void;

/**
 * Extensible, provider-agnostic interface for Nova's talking avatar.
 * Decouples speech synthesis, video streaming, and facial animation from UI components.
 * 
 * Future providers (e.g. D-ID, HeyGen, WebRTC Avatar Stream) can implement this
 * exact contract without requiring changes to chat or educational components.
 */
export interface AvatarProvider {
  /**
   * Initializes the avatar service with configuration.
   */
  initialize(config?: AvatarConfig): Promise<boolean>;

  /**
   * Commands the avatar to speak the given text response.
   * If the provider supports synchronized video/audio, it renders here.
   */
  speak(text: string, audioUrl?: string, languageLocale?: string): Promise<void>;

  /**
   * Stops any ongoing speech or facial animation immediately.
   */
  stopSpeaking(): void;

  /**
   * Updates the current state of the avatar (e.g. listening when mic is on,
   * thinking when LLM is generating, speaking when streaming audio).
   */
  setState(state: AvatarState, metadata?: Record<string, any>): void;

  /**
   * Returns the current state of the avatar.
   */
  getState(): AvatarState;

  /**
   * Subscribes to avatar state transitions (idle, listening, thinking, speaking, error).
   */
  onStateChange(callback: AvatarStateCallback): () => void;

  /**
   * Starts a live session or WebRTC stream if supported.
   */
  startSession?(): Promise<void>;

  /**
   * Ends the live session or releases media streams.
   */
  endSession?(): Promise<void>;

  /**
   * Cleans up resources, timers, and audio contexts upon unmount.
   */
  destroy(): void;
}
