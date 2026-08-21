// Sensory-friendly audio utility with Web Speech API and calm Web Audio chimes + Emergency Siren
import { AppLanguage } from '../types';

let audioCtx: AudioContext | null = null;
let sirenOscillator: OscillatorNode | null = null;
let sirenGainNode: GainNode | null = null;
let sirenLfoOscillator: OscillatorNode | null = null;
let isSirenActive = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Play a calm, soothing chime using gentle sine wave harmonics.
 * ASD friendly: soft envelope, no sudden bursts or sharp attack.
 */
export function playGentleChime(type: 'success' | 'click' | 'hint' | 'encourage') {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (type === 'success') {
      // Calming ascending pentatonic chord: C5 (523.25Hz), E5 (659.25Hz), G5 (783.99Hz)
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + index * 0.12);
        
        // Gentle smooth envelope
        gain.gain.setValueAtTime(0, now + index * 0.12);
        gain.gain.linearRampToValueAtTime(0.08, now + index * 0.12 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.12 + 0.6);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now + index * 0.12);
        osc.stop(now + index * 0.12 + 0.65);
      });
    } else if (type === 'hint') {
      // Soft gentle chime: G4 (392Hz) -> C5 (523Hz)
      const notes = [392.00, 523.25];
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + index * 0.15);
        gain.gain.setValueAtTime(0, now + index * 0.15);
        gain.gain.linearRampToValueAtTime(0.06, now + index * 0.15 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.15 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + index * 0.15);
        osc.stop(now + index * 0.15 + 0.55);
      });
    } else if (type === 'encourage') {
      // Soft warm reassuring tone (warm D4 to F#4)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(293.66, now);
      osc.frequency.exponentialRampToValueAtTime(369.99, now + 0.3);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.5);
    } else {
      // Soft tactile click
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    }
  } catch (e) {
    console.warn('Audio playback not supported or blocked by browser', e);
  }
}

/**
 * Child Game Mode tactile sounds (synthesized using calm sine/triangle waves)
 */
export function playGameSound(type: 'pop' | 'sparkle' | 'water' | 'scrub' | 'zip' | 'win' | 'wobble' | 'snap') {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (type === 'pop') {
      // Pleasant bubble / soap pop sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'sparkle') {
      // High bright gentle sparkle
      [880, 1108.73, 1318.51, 1760].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        gain.gain.setValueAtTime(0, now + idx * 0.06);
        gain.gain.linearRampToValueAtTime(0.06, now + idx * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.35);
      });
    } else if (type === 'water') {
      // Gentle water trickle/spray
      [300, 380, 440, 520].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq + (Math.random() * 40 - 20), now + idx * 0.05);
        gain.gain.setValueAtTime(0.04, now + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.25);
      });
    } else if (type === 'scrub') {
      // Soft rhythmic scrub sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.linearRampToValueAtTime(460, now + 0.06);
      osc.frequency.linearRampToValueAtTime(280, now + 0.12);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'zip' || type === 'snap') {
      // Crisp satisfying snap/zip sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08); // A5
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    } else if (type === 'wobble') {
      // Gentle non-punitive wobble
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.linearRampToValueAtTime(220, now + 0.15);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === 'win') {
      // Celebratory cheerful ascending chime: C5, E5, G5, C6
      const winNotes = [523.25, 659.25, 783.99, 1046.50];
      winNotes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);
        gain.gain.setValueAtTime(0, now + idx * 0.1);
        gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.1 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.55);
      });
    }
  } catch (e) {
    console.warn('Game audio error', e);
  }
}

/**
 * Emergency Siren Sound Generator
 * Creates an audible safety siren alerting nearby people immediately
 */
export function startEmergencySiren() {
  if (isSirenActive) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    isSirenActive = true;
    const now = ctx.currentTime;

    // Main carrier oscillator
    sirenOscillator = ctx.createOscillator();
    sirenOscillator.type = 'triangle';
    sirenOscillator.frequency.setValueAtTime(750, now);

    // Modulation LFO oscillator (wailing effect between 600Hz and 950Hz)
    sirenLfoOscillator = ctx.createOscillator();
    sirenLfoOscillator.type = 'sine';
    sirenLfoOscillator.frequency.setValueAtTime(1.8, now); // 1.8 Hz sweep

    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(200, now); // frequency modulation depth

    sirenLfoOscillator.connect(lfoGain);
    lfoGain.connect(sirenOscillator.frequency);

    // Main volume gain
    sirenGainNode = ctx.createGain();
    sirenGainNode.gain.setValueAtTime(0.01, now);
    sirenGainNode.gain.linearRampToValueAtTime(0.25, now + 0.2); // safe audible volume

    sirenOscillator.connect(sirenGainNode);
    sirenGainNode.connect(ctx.destination);

    sirenLfoOscillator.start(now);
    sirenOscillator.start(now);
  } catch (e) {
    console.warn('Emergency siren could not start', e);
  }
}

export function stopEmergencySiren() {
  if (!isSirenActive) return;
  try {
    if (sirenGainNode && audioCtx) {
      const now = audioCtx.currentTime;
      sirenGainNode.gain.linearRampToValueAtTime(0.001, now + 0.1);
    }
    setTimeout(() => {
      try {
        sirenOscillator?.stop();
        sirenLfoOscillator?.stop();
        sirenOscillator?.disconnect();
        sirenLfoOscillator?.disconnect();
        sirenGainNode?.disconnect();
      } catch {}
      sirenOscillator = null;
      sirenLfoOscillator = null;
      sirenGainNode = null;
      isSirenActive = false;
    }, 150);
  } catch {
    isSirenActive = false;
  }
}

export function isEmergencySirenRunning(): boolean {
  return isSirenActive;
}

/**
 * Text-to-Speech reader using Web Speech API with multilingual support (English, Tamil, Hindi)
 */
export function speakText(
  text: string, 
  options?: { 
    rate?: number; 
    pitch?: number; 
    lang?: AppLanguage;
    onStart?: () => void; 
    onEnd?: () => void; 
    onError?: () => void; 
  }
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis not available');
    options?.onEnd?.();
    return;
  }

  try {
    window.speechSynthesis.cancel(); // Stop any pending speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options?.rate ?? 0.85; // slightly slower, clear pace
    utterance.pitch = options?.pitch ?? 1.0;

    const targetLang = options?.lang || 'en';
    const langCode = targetLang === 'ta' ? 'ta-IN' : targetLang === 'hi' ? 'hi-IN' : 'en-US';
    utterance.lang = langCode;

    // Pick appropriate voice for the selected language
    const voices = window.speechSynthesis.getVoices();
    let preferredVoice: SpeechSynthesisVoice | undefined;

    if (targetLang === 'ta') {
      preferredVoice = voices.find(v => v.lang.startsWith('ta') || v.name.toLowerCase().includes('tamil')) ||
                       voices.find(v => v.lang.startsWith('hi'));
    } else if (targetLang === 'hi') {
      preferredVoice = voices.find(v => v.lang.startsWith('hi') || v.name.toLowerCase().includes('hindi'));
    } else {
      preferredVoice = voices.find(v => 
        v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Google') || v.name.includes('Alex'))
      ) || voices.find(v => v.lang.startsWith('en'));
    }

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => {
      options?.onStart?.();
    };

    utterance.onend = () => {
      options?.onEnd?.();
    };

    utterance.onerror = (e) => {
      console.warn('Speech error:', e);
      options?.onError?.();
    };

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn('Speech synthesis failed', err);
    options?.onEnd?.();
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Dedicated warm feminine voice synthesizer for the AI Buddy mentor ("Maya").
 * Supports boundary events for smooth, accurate real-time lip sync and head gestures.
 */
export function speakMentorFeminineVoice(
  text: string,
  options?: {
    lang?: AppLanguage;
    rate?: number;
    pitch?: number;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
    onBoundary?: (charIndex: number, charLength: number) => void;
  }
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis not available');
    options?.onEnd?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options?.rate ?? 0.88;
    utterance.pitch = options?.pitch ?? 1.08;

    const targetLang = options?.lang || 'en';
    const langCode = targetLang === 'ta' ? 'ta-IN' : targetLang === 'hi' ? 'hi-IN' : 'en-US';
    utterance.lang = langCode;

    const voices = window.speechSynthesis.getVoices();

    let femaleVoice: SpeechSynthesisVoice | undefined;

    if (targetLang === 'ta') {
      femaleVoice = voices.find(v => (v.lang.startsWith('ta') || v.name.toLowerCase().includes('tamil')) && (v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('woman') || v.name.toLowerCase().includes('google') || v.name.toLowerCase().includes('valluvar'))) ||
                    voices.find(v => v.lang.startsWith('ta'));
    } else if (targetLang === 'hi') {
      femaleVoice = voices.find(v => (v.lang.startsWith('hi') || v.name.toLowerCase().includes('hindi')) && (v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('swara') || v.name.toLowerCase().includes('google') || v.name.toLowerCase().includes('madhur'))) ||
                    voices.find(v => v.lang.startsWith('hi'));
    } else {
      // English female voices preference list
      const femaleKeywords = ['female', 'samantha', 'victoria', 'karen', 'moira', 'tessa', 'fiona', 'zira', 'jenny', 'aria', 'natural', 'google uk english female', 'google us english'];
      for (const kw of femaleKeywords) {
        const found = voices.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes(kw));
        if (found) {
          femaleVoice = found;
          break;
        }
      }
      if (!femaleVoice) {
        femaleVoice = voices.find(v => v.lang.startsWith('en'));
      }
    }

    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }

    utterance.onstart = () => {
      options?.onStart?.();
    };

    utterance.onboundary = (event) => {
      options?.onBoundary?.(event.charIndex, (event as any).charLength || 1);
    };

    utterance.onend = () => {
      options?.onEnd?.();
    };

    utterance.onerror = (e) => {
      console.warn('Feminine voice speech error:', e);
      options?.onError?.();
    };

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn('speakMentorFeminineVoice failed:', err);
    options?.onEnd?.();
  }
}

