/**
 * Hardened Web Speech API helper for Japanese pronunciation.
 * Handles:
 *  - Chromium's cancel() + immediate speak() silent-drop race condition
 *  - Garbage collection of active SpeechSynthesisUtterance objects
 *  - Asynchronous getVoices() population with subscriber updates
 *  - Explicit detection when no ja-JP voice is installed (instead of silently
 *    reading Japanese text with an English voice or dropping speech)
 *  - User-selected preferred ja-JP voice persistence
 */

const PREFERRED_VOICE_KEY = 'kotopath_preferred_voice_uri';

let activeUtterance: SpeechSynthesisUtterance | null = null;
let pendingTimer: number | null = null;
let safetyTimer: number | null = null;
let cachedJaVoices: SpeechSynthesisVoice[] = [];
let allVoicesCount = 0;
let voicesLoaded = false;
const listeners = new Set<() => void>();

export interface VoiceDiagnostics {
  supported: boolean;
  voicesLoaded: boolean;
  totalVoices: number;
  jaVoices: { name: string; lang: string; uri: string; localService: boolean }[];
  activeVoice: { name: string; lang: string; uri: string } | null;
  hasJapanese: boolean;
}

function getPreferredVoiceURI(): string | null {
  try {
    return window.localStorage.getItem(PREFERRED_VOICE_KEY);
  } catch {
    return null;
  }
}

export function setPreferredVoiceURI(uri: string | null): void {
  try {
    if (uri) window.localStorage.setItem(PREFERRED_VOICE_KEY, uri);
    else window.localStorage.removeItem(PREFERRED_VOICE_KEY);
  } catch {
    // ignore storage restrictions
  }
  listeners.forEach((cb) => cb());
}

function refreshVoices(): SpeechSynthesisVoice[] {
  if (!isAudioSupported()) return [];
  const voices = window.speechSynthesis.getVoices();
  allVoicesCount = voices.length;
  if (voices.length > 0) voicesLoaded = true;
  cachedJaVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));
  // Sort natural/cloud voices to the top for crispest pronunciation
  cachedJaVoices.sort((a, b) => {
    const score = (v: SpeechSynthesisVoice) =>
      (/natural|online|nanami|keita|kyoko|haruka|ayumi|otoya|google/i.test(v.name) ? 10 : 0) +
      (v.lang.toLowerCase() === 'ja-jp' ? 2 : 0);
    return score(b) - score(a);
  });
  return cachedJaVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    refreshVoices();
    listeners.forEach((cb) => cb());
  });
}

export function subscribeVoicesChanged(cb: () => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function isAudioSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

function pickBestJapaneseVoice(): SpeechSynthesisVoice | null {
  const jaVoices = refreshVoices();
  if (!jaVoices.length) return null;
  const preferredURI = getPreferredVoiceURI();
  if (preferredURI) {
    const match = jaVoices.find((v) => v.voiceURI === preferredURI);
    if (match) return match;
  }
  return jaVoices[0];
}

export function hasJapaneseVoice(): boolean {
  return pickBestJapaneseVoice() !== null;
}

export function getVoiceDiagnostics(): VoiceDiagnostics {
  if (!isAudioSupported()) {
    return {
      supported: false,
      voicesLoaded: true,
      totalVoices: 0,
      jaVoices: [],
      activeVoice: null,
      hasJapanese: false,
    };
  }
  const active = pickBestJapaneseVoice();
  return {
    supported: true,
    voicesLoaded,
    totalVoices: allVoicesCount,
    jaVoices: cachedJaVoices.map((v) => ({
      name: v.name,
      lang: v.lang,
      uri: v.voiceURI,
      localService: v.localService,
    })),
    activeVoice: active ? { name: active.name, lang: active.lang, uri: active.voiceURI } : null,
    hasJapanese: active !== null,
  };
}

export interface SpeakOptions {
  rate?: number;
  allowMissingVoiceFallback?: boolean;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (msg: string, code?: 'unsupported' | 'no-ja-voice' | 'playback') => void;
}

function clearTimers(): void {
  if (pendingTimer !== null) {
    window.clearTimeout(pendingTimer);
    pendingTimer = null;
  }
  if (safetyTimer !== null) {
    window.clearTimeout(safetyTimer);
    safetyTimer = null;
  }
}

export function stopSpeaking(): void {
  clearTimers();
  activeUtterance = null;
  if (isAudioSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export function speakJapanese(text: string, options: SpeakOptions = {}): void {
  if (!isAudioSupported()) {
    options.onError?.('Speech playback is not supported in this browser.', 'unsupported');
    options.onEnd?.();
    return;
  }

  clearTimers();

  const startUtterance = () => {
    const voice = pickBestJapaneseVoice();
    // Refresh one extra time if browser has not finished loading voices yet
    if (!voice && voicesLoaded && !options.allowMissingVoiceFallback) {
      options.onError?.(
        'No Japanese (ja-JP) voice is installed on this browser/PC. Open Settings → Audio & Voice to fix this.',
        'no-ja-voice'
      );
      options.onEnd?.();
      return;
    }

    try {
      const synth = window.speechSynthesis;
      if (synth.paused) synth.resume();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = Math.max(0.5, Math.min(1.5, options.rate ?? 0.92));
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      if (voice) utterance.voice = voice;

      // Pin reference to avoid Chromium garbage collection cutting speech short
      activeUtterance = utterance;

      let ended = false;
      const finish = () => {
        if (ended) return;
        ended = true;
        if (safetyTimer !== null) {
          window.clearTimeout(safetyTimer);
          safetyTimer = null;
        }
        if (activeUtterance === utterance) activeUtterance = null;
        options.onEnd?.();
      };

      utterance.onstart = () => {
        options.onStart?.();
      };
      utterance.onend = () => {
        finish();
      };
      utterance.onerror = (ev) => {
        if (ev.error === 'interrupted' || ev.error === 'canceled') {
          finish();
          return;
        }
        options.onError?.(`Audio playback error (${ev.error || 'unknown'}). Open Settings → Audio & Voice to test.`, 'playback');
        finish();
      };

      // Safety fallback in case a browser silently drops onend
      safetyTimer = window.setTimeout(() => finish(), Math.max(6000, text.length * 700));

      options.onStart?.();
      synth.speak(utterance);
    } catch {
      activeUtterance = null;
      options.onError?.('Could not play Japanese audio on this device.', 'playback');
      options.onEnd?.();
    }
  };

  try {
    const synth = window.speechSynthesis;
    // Fix Chromium bug: calling speak() on the same tick as cancel() drops the utterance
    if (synth.speaking || synth.pending) {
      synth.cancel();
      pendingTimer = window.setTimeout(startUtterance, 55);
    } else if (!voicesLoaded) {
      // Give Chromium a tiny window to hydrate voices on very first click
      pendingTimer = window.setTimeout(() => {
        refreshVoices();
        startUtterance();
      }, 90);
    } else {
      startUtterance();
    }
  } catch {
    options.onError?.('Could not start Japanese speech synthesis.', 'playback');
    options.onEnd?.();
  }
}
