import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  Menu, 
  Sparkles, 
  Heart, 
  MessageCircle, 
  Volume1,
  Sparkle,
  Smile,
  HelpCircle,
  Play
} from 'lucide-react';
import { AppLanguage, CartoonBuddy } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { 
  speakMentorFeminineVoice, 
  stopSpeaking, 
  playGentleChime 
} from '../utils/audio';

// Character image assets
import mentorNeutralImg from '../assets/images/ai_buddy_mentor_neutral_1787289187167.jpg';
import mentorListenImg from '../assets/images/ai_buddy_mentor_listening_1787289225386.jpg';
import mentorSpeakImg from '../assets/images/ai_buddy_mentor_speak_1787289210933.jpg';

interface ConversationTurn {
  id: string;
  role: 'ai' | 'child';
  text: string;
  expression?: 'smiling' | 'happy' | 'thinking' | 'curious';
  timestamp: string;
}

interface AIBuddyViewProps {
  language: AppLanguage;
  onToggleMenu: () => void;
  childName?: string;
  speechRate?: number;
}

export const AIBuddyView: React.FC<AIBuddyViewProps> = ({
  language,
  onToggleMenu,
  childName = 'Friend',
  speechRate = 0.88,
}) => {
  const t = TRANSLATIONS[language];
  const ui = t.aiBuddyVoiceUI;

  // Conversational State
  const [conversation, setConversation] = useState<ConversationTurn[]>([]);
  const [currentAiSpeech, setCurrentAiSpeech] = useState<string>('');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState<boolean>(false);
  const [isThinking, setIsThinking] = useState<boolean>(false);
  const [mentorExpression, setMentorExpression] = useState<'smiling' | 'happy' | 'thinking' | 'curious'>('smiling');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [micSupported, setMicSupported] = useState<boolean>(true);
  const [micError, setMicError] = useState<string | null>(null);

  // Animated visual states
  const [isBlinking, setIsBlinking] = useState<boolean>(false);
  const [mouthOpen, setMouthOpen] = useState<boolean>(false);
  const [audioLevel, setAudioLevel] = useState<number>(0);

  // Speech Recognition Ref
  const recognitionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const isSpeakingRef = useRef<boolean>(false);

  // Default initial greeting based on language
  const getInitialGreeting = useCallback((): string => {
    if (language === 'ta') {
      return `வணக்கம்! நான் மாயா. இன்று உங்கள் நாள் எப்படி இருக்கிறது? 😊`;
    } else if (language === 'hi') {
      return `नमस्ते! मैं माया हूँ। आज आपका दिन कैसा जा रहा है? 😊`;
    }
    return `Hi! I'm Maya. How are you today? 😊`;
  }, [language]);

  // Start fresh conversation with Maya speaking the initial greeting
  const startFreshConversation = useCallback(() => {
    stopSpeaking();
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    setIsListening(false);
    setIsAiSpeaking(false);
    setIsThinking(false);
    setInterimTranscript('');
    setMentorExpression('smiling');

    const greetingText = getInitialGreeting();
    const initialTurn: ConversationTurn = {
      id: `ai_${Date.now()}`,
      role: 'ai',
      text: greetingText,
      expression: 'smiling',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setConversation([initialTurn]);
    setCurrentAiSpeech(greetingText);

    // Speak aloud with Maya's warm feminine voice
    if (!isMuted) {
      speakAloud(greetingText, 'smiling');
    }
  }, [getInitialGreeting, isMuted, isListening]);

  // Initialize conversation on mount or language change
  useEffect(() => {
    startFreshConversation();
    return () => {
      stopSpeaking();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [language]);

  // Natural randomized eye blinking effect (every 2.8 - 4.5 seconds)
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const triggerBlink = () => {
      setIsBlinking(true);
      setTimeout(() => {
        setIsBlinking(false);
        // Double blink occasionally
        if (Math.random() > 0.65) {
          setTimeout(() => {
            setIsBlinking(true);
            setTimeout(() => setIsBlinking(false), 140);
          }, 180);
        }
      }, 150);

      const nextDelay = 2800 + Math.random() * 2200;
      timeoutId = setTimeout(triggerBlink, nextDelay);
    };

    timeoutId = setTimeout(triggerBlink, 3000);
    return () => clearTimeout(timeoutId);
  }, []);

  // Sync isSpeaking ref
  useEffect(() => {
    isSpeakingRef.current = isAiSpeaking;
  }, [isAiSpeaking]);

  // Function to speak aloud using warm feminine mentor voice with accurate lip-syncing
  const speakAloud = (text: string, expression: 'smiling' | 'happy' | 'thinking' | 'curious' = 'smiling') => {
    if (isMuted) return;

    setIsAiSpeaking(true);
    setMentorExpression(expression);

    // Dynamic lip-sync cycle during speech
    let lipSyncInterval = setInterval(() => {
      if (isSpeakingRef.current) {
        setMouthOpen((prev) => !prev);
      }
    }, 130);

    speakMentorFeminineVoice(text, {
      lang: language,
      rate: speechRate,
      pitch: 1.08,
      onStart: () => {
        setIsAiSpeaking(true);
      },
      onBoundary: () => {
        // Pulse mouth state on word boundary
        setMouthOpen(true);
        setTimeout(() => setMouthOpen(false), 80);
      },
      onEnd: () => {
        clearInterval(lipSyncInterval);
        setIsAiSpeaking(false);
        setMouthOpen(false);
      },
      onError: () => {
        clearInterval(lipSyncInterval);
        setIsAiSpeaking(false);
        setMouthOpen(false);
      },
    });
  };

  // Replay current speech
  const handleReplaySpeech = () => {
    if (!currentAiSpeech) return;
    playGentleChime('click');
    speakAloud(currentAiSpeech, mentorExpression);
  };

  // Submit child's speech to backend open-ended conversation API
  const handleProcessChildSpeech = async (spokenText: string) => {
    const cleanSpeech = spokenText.trim();
    if (!cleanSpeech) {
      setIsListening(false);
      return;
    }

    setIsListening(false);
    setInterimTranscript('');
    setIsThinking(true);
    setMentorExpression('thinking');

    // Add child turn to local state
    const childTurn: ConversationTurn = {
      id: `child_${Date.now()}`,
      role: 'child',
      text: cleanSpeech,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedHistory = [...conversation, childTurn];
    setConversation(updatedHistory);

    try {
      const response = await fetch('/api/ai-buddy-conversation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationHistory: updatedHistory.map((t) => ({ role: t.role, text: t.text })),
          childSpeech: cleanSpeech,
          language,
          childName,
        }),
      });

      if (!response.ok) {
        throw new Error('Server response was not ok');
      }

      const data = await response.json();
      const replyText = data.reply || getInitialGreeting();
      const newExpression = (data.expression as any) || 'smiling';

      const aiTurn: ConversationTurn = {
        id: `ai_${Date.now()}`,
        role: 'ai',
        text: replyText,
        expression: newExpression,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setConversation((prev) => [...prev, aiTurn]);
      setCurrentAiSpeech(replyText);
      setMentorExpression(newExpression);
      setIsThinking(false);

      playGentleChime('success');
      speakAloud(replyText, newExpression);
    } catch (err) {
      console.warn('AI Buddy conversation fallback:', err);
      setIsThinking(false);

      // Warm fallback response
      let fallbackText = `That is so wonderful to hear! Can you tell me a little more? ✨`;
      if (language === 'ta') {
        fallbackText = `கேட்க மிகவும் மகிழ்ச்சியாக உள்ளது! இன்னும் கொஞ்சம் சொல்ல முடியுமா? ✨`;
      } else if (language === 'hi') {
        fallbackText = `यह सुनकर बहुत अच्छा लगा! क्या आप मुझे इसके बारे में थोड़ा और बताएंगे? ✨`;
      }

      const fallbackTurn: ConversationTurn = {
        id: `ai_fallback_${Date.now()}`,
        role: 'ai',
        text: fallbackText,
        expression: 'curious',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setConversation((prev) => [...prev, fallbackTurn]);
      setCurrentAiSpeech(fallbackText);
      setMentorExpression('curious');
      speakAloud(fallbackText, 'curious');
    }
  };

  // Start Speech Recognition (STT)
  const startListening = () => {
    // If AI is currently speaking, stop it so child can talk
    stopSpeaking();
    setIsAiSpeaking(false);
    setMouthOpen(false);
    setMicError(null);

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMicSupported(false);
      setMicError(ui.speechNotSupportedTip);
      return;
    }

    try {
      playGentleChime('click');

      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;

      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      // Language code for recognition
      recognition.lang = language === 'ta' ? 'ta-IN' : language === 'hi' ? 'hi-IN' : 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setMentorExpression('curious');
        startAudioVisualizer();
      };

      let finalRecognizedText = '';

      recognition.onresult = (event: any) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalRecognizedText += event.results[i][0].transcript;
          } else {
            interim += event.results[i][0].transcript;
          }
        }
        setInterimTranscript(finalRecognizedText || interim);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech Recognition error:', event.error);
        setIsListening(false);
        stopAudioVisualizer();
        if (event.error === 'not-allowed') {
          setMicError(ui.micPermissionTip);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        stopAudioVisualizer();
        if (finalRecognizedText.trim()) {
          handleProcessChildSpeech(finalRecognizedText);
        }
      };

      recognition.start();
    } catch (e: any) {
      console.warn('Recognition start failed:', e);
      setIsListening(false);
      stopAudioVisualizer();
    }
  };

  // Stop listening manually if user taps mic again
  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    setIsListening(false);
    stopAudioVisualizer();
  };

  // Audio Visualizer for live microphone volume feedback
  const startAudioVisualizer = async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia) return;
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyserRef.current = analyser;

      const source = ctx.createMediaStreamSource(stream);
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const checkVolume = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        setAudioLevel(Math.min(100, Math.round((avg / 128) * 100)));
        animFrameRef.current = requestAnimationFrame(checkVolume);
      };

      checkVolume();
    } catch (e) {
      console.warn('Microphone stream visualizer error:', e);
    }
  };

  const stopAudioVisualizer = () => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      try {
        audioContextRef.current.close();
      } catch {}
      audioContextRef.current = null;
    }
    setAudioLevel(0);
  };

  // Quick fallback suggestions for children to tap or practice speaking
  const examplePrompts = language === 'ta' 
    ? ['நான் பள்ளிக்குச் சென்றேன்', 'நான் பூங்காவில் விளையாடினேன்', 'எனக்கு படம் வரைய பிடிக்கும்', 'இன்று எனக்கு மகிழ்ச்சியாக உள்ளது']
    : language === 'hi'
    ? ['मैं स्कूल गया था', 'मैंने पार्क में खेला', 'मुझे ड्राइंग पसंद है', 'आज मैं बहुत खुश हूँ']
    : ['I went to school today', 'I played in the park', 'I like coloring and drawing', 'I had yummy food'];

  // Decide which avatar image to show
  const currentAvatarImage = isListening 
    ? mentorListenImg 
    : isAiSpeaking && mouthOpen 
    ? mentorSpeakImg 
    : mentorNeutralImg;

  return (
    <div className="w-full max-w-5xl mx-auto min-h-[85vh] flex flex-col justify-between p-3 sm:p-5 md:p-6 select-none font-sans">
      {/* 1. TOP MINIMAL CLEAN BAR */}
      <div className="w-full flex items-center justify-between bg-white/80 backdrop-blur-md px-4 sm:px-6 py-3 rounded-3xl border border-[#D9DCE5] shadow-xs shrink-0">
        {/* Left: Mobile Menu Toggle & Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              playGentleChime('click');
              onToggleMenu();
            }}
            className="lg:hidden p-2 rounded-2xl bg-amber-50 hover:bg-amber-100 text-[#29324D] border border-amber-200 transition-colors"
            title="Open Menu"
          >
            <Menu className="w-5 h-5 text-amber-700" />
          </button>

          <div className="flex items-center gap-2">
            <span className="text-2xl">🌸</span>
            <div>
              <h2 className="text-base sm:text-lg font-black text-[#29324D] leading-tight flex items-center gap-1.5">
                <span>{ui.mentorName}</span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800">
                  {ui.title}
                </span>
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium hidden sm:block">
                {ui.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Sound Control & Restart Conversation Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => {
              playGentleChime('click');
              if (!isMuted) {
                stopSpeaking();
              }
              setIsMuted((prev) => !prev);
            }}
            className={`p-2.5 sm:px-3 sm:py-2 rounded-2xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
              isMuted
                ? 'bg-slate-100 text-slate-500 border-slate-300 hover:bg-slate-200'
                : 'bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100'
            }`}
            title={isMuted ? ui.soundOff : ui.soundOn}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-teal-600" />}
            <span className="hidden md:inline">{isMuted ? ui.soundOff : ui.soundOn}</span>
          </button>

          <button
            onClick={() => {
              playGentleChime('click');
              startFreshConversation();
            }}
            className="p-2.5 sm:px-3 sm:py-2 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-all hover:scale-102"
            title={ui.startOver}
          >
            <RotateCcw className="w-4 h-4 text-amber-600" />
            <span className="hidden sm:inline">{ui.startOver}</span>
          </button>
        </div>
      </div>

      {/* 2. CENTER STAGE: BEAUTIFULLY ANIMATED 3D CHARACTER AVATAR */}
      <div className="flex-1 flex flex-col items-center justify-center my-4 sm:my-6 relative min-h-[380px]">
        {/* Glowing Sensory Aura Ring */}
        <div className="relative flex items-center justify-center">
          {/* Animated Listening Halo Wave Rings */}
          <AnimatePresence>
            {isListening && (
              <>
                <motion.div
                  initial={{ scale: 0.9, opacity: 0.8 }}
                  animate={{ scale: [1, 1.35, 1.45], opacity: [0.8, 0.4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full bg-teal-400/40 pointer-events-none blur-md -z-10"
                />
                <motion.div
                  initial={{ scale: 0.95, opacity: 0.7 }}
                  animate={{ scale: [1, 1.25, 1.3], opacity: [0.7, 0.3, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8, delay: 0.4, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full bg-amber-300/40 pointer-events-none blur-sm -z-10"
                />
              </>
            )}
          </AnimatePresence>

          {/* Speaking Soft Glow */}
          {isAiSpeaking && (
            <motion.div
              animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-full bg-teal-300/30 pointer-events-none blur-xl -z-10"
            />
          )}

          {/* 3D Mentor Character Avatar Frame */}
          <motion.div
            animate={{
              y: isListening ? [0, -4, 0] : isAiSpeaking ? [0, -6, 0] : [0, -3, 0],
              rotate: isListening ? [0, 1.5, 0] : [0, 0.5, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: isListening ? 2.2 : isAiSpeaking ? 1.6 : 3.5,
              ease: 'easeInOut',
            }}
            className={`relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full p-2.5 transition-all duration-300 ${
              isListening
                ? 'bg-gradient-to-tr from-teal-400 via-emerald-300 to-amber-300 shadow-2xl shadow-teal-500/25 ring-8 ring-teal-200/60'
                : isAiSpeaking
                ? 'bg-gradient-to-tr from-teal-400 to-amber-400 shadow-xl shadow-amber-500/20 ring-6 ring-amber-200/50'
                : 'bg-gradient-to-tr from-teal-300 via-amber-200 to-rose-200 shadow-lg ring-4 ring-slate-100'
            }`}
          >
            {/* Character Image Container */}
            <div className="w-full h-full rounded-full overflow-hidden bg-amber-50 relative border-4 border-white shadow-inner">
              <img
                src={currentAvatarImage}
                alt="Maya AI Buddy Mentor"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-all duration-300"
              />

              {/* Natural Blinking Eyelid Overlay */}
              {isBlinking && (
                <div className="absolute inset-x-0 top-[28%] h-[18%] bg-[#E8B89E] opacity-95 transition-opacity duration-75 pointer-events-none rounded-full blur-[0.5px]" />
              )}

              {/* Subtle Lip Sync Morph Overlay when speaking */}
              {isAiSpeaking && mouthOpen && (
                <motion.div
                  initial={{ scaleY: 0.8 }}
                  animate={{ scaleY: [1, 1.2, 0.9] }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-[30%] left-1/2 -translate-x-1/2 w-8 h-4.5 rounded-full bg-rose-900/20 pointer-events-none blur-[1px]"
                />
              )}
            </div>

            {/* Expression Indicator Badge on Avatar */}
            <div className="absolute bottom-1 right-2 p-1.5 rounded-2xl bg-white shadow-md border border-slate-100 text-lg sm:text-xl">
              {isListening ? '👂' : isThinking ? '🤔' : isAiSpeaking ? '🗣️' : mentorExpression === 'happy' ? '🌟' : '😊'}
            </div>
          </motion.div>
        </div>

        {/* 3. AI SPOKEN RESPONSE SPEECH BUBBLE & SUBTITLE */}
        <div className="w-full max-w-xl mt-5 px-2">
          <AnimatePresence mode="wait">
            {isThinking ? (
              <motion.div
                key="thinking"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white/95 rounded-3xl p-4 sm:p-5 shadow-md border border-amber-200 flex items-center justify-center gap-3 text-center"
              >
                <div className="w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center animate-spin text-sm">
                  ✨
                </div>
                <p className="text-sm sm:text-base font-bold text-amber-900">
                  {ui.processing}
                </p>
              </motion.div>
            ) : currentAiSpeech ? (
              <motion.div
                key={currentAiSpeech}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white rounded-3xl p-4 sm:p-5 md:p-6 shadow-md border-2 border-teal-100 relative group text-center"
              >
                {/* Speech Bubble Arrow pointing up to Maya */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-3 bg-white [clip-path:polygon(50%_0%,0%_100%,100%_100%)] border-t border-teal-100" />

                <p className="text-base sm:text-lg md:text-xl font-bold text-[#29324D] leading-relaxed">
                  "{currentAiSpeech}"
                </p>

                {/* Subtitle Replay Button */}
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-center gap-2">
                  <button
                    onClick={handleReplaySpeech}
                    className="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs hover:scale-102"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-teal-600" />
                    <span>{ui.replayAudio}</span>
                  </button>

                  {isAiSpeaking && (
                    <span className="text-xs font-semibold text-amber-600 animate-pulse flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
                      {ui.speaking}
                    </span>
                  )}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* 4. LISTENING LIVE TRANSCRIPT & VOLUME WAVE */}
        {isListening && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 w-full max-w-md bg-teal-50/90 border border-teal-200 rounded-2xl p-3 text-center shadow-xs"
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              <span className="text-xs sm:text-sm font-black text-teal-900">
                {ui.listening}
              </span>
            </div>

            {/* Visual Soundwave Bars */}
            <div className="flex items-center justify-center gap-1 my-1.5 h-6">
              {[40, 70, 90, 60, 80, 50, 75, 45].map((baseHeight, idx) => (
                <motion.div
                  key={idx}
                  animate={{
                    height: Math.max(6, (audioLevel > 5 ? (audioLevel / 100) * baseHeight : Math.sin(Date.now() / 200 + idx) * 10 + 12)),
                  }}
                  transition={{ duration: 0.1 }}
                  className="w-1.5 bg-teal-500 rounded-full"
                />
              ))}
            </div>

            <p className="text-xs font-medium text-teal-800 truncate">
              {interimTranscript ? `"${interimTranscript}"` : ui.encouragingNote}
            </p>
          </motion.div>
        )}

        {/* Mic Permission / Support Alert */}
        {micError && (
          <div className="mt-3 px-4 py-2 rounded-2xl bg-amber-50 border border-amber-300 text-xs font-semibold text-amber-900 max-w-md text-center">
            {micError}
          </div>
        )}
      </div>

      {/* 5. BOTTOM INTERACTION AREA: LARGE INTUITIVE MICROPHONE BUTTON */}
      <div className="w-full flex flex-col items-center justify-end shrink-0 pt-2 pb-1">
        {/* Practice Voice Suggestions (if child wants inspiration) */}
        <div className="mb-4 w-full max-w-lg overflow-x-auto no-scrollbar py-1">
          <div className="flex items-center justify-center gap-2 min-w-max px-2">
            <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              {ui.trySayingPrompt}
            </span>
            {examplePrompts.map((promptText, idx) => (
              <button
                key={idx}
                onClick={() => {
                  playGentleChime('click');
                  handleProcessChildSpeech(promptText);
                }}
                className="px-3 py-1.5 rounded-full bg-white hover:bg-teal-50 text-slate-700 hover:text-teal-900 border border-slate-200 hover:border-teal-300 text-xs font-medium transition-all shadow-2xs"
              >
                "{promptText}"
              </button>
            ))}
          </div>
        </div>

        {/* Big Central Tactile Microphone Button */}
        <div className="relative flex flex-col items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (isListening) {
                stopListening();
              } else {
                startListening();
              }
            }}
            className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center shadow-xl transition-all ${
              isListening
                ? 'bg-rose-500 text-white shadow-rose-500/40 ring-8 ring-rose-200'
                : 'bg-gradient-to-tr from-teal-500 to-teal-600 text-white shadow-teal-500/30 hover:from-teal-600 hover:to-teal-700 ring-6 ring-teal-100'
            }`}
            title={isListening ? 'Stop Speaking' : ui.tapToSpeak}
          >
            {isListening ? (
              <MicOff className="w-9 h-9 sm:w-11 sm:h-11 animate-pulse" />
            ) : (
              <Mic className="w-9 h-9 sm:w-11 sm:h-11" />
            )}
          </motion.button>

          {/* Button State Label */}
          <p className="mt-2 text-xs sm:text-sm font-bold text-slate-700">
            {isListening ? (
              <span className="text-rose-600 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                {ui.listening}
              </span>
            ) : (
              <span className="text-teal-800">
                {ui.tapToSpeak} 🎙️
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
