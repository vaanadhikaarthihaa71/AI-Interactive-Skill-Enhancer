import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Send, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Heart, 
  Wind, 
  Compass, 
  Map, 
  Smile, 
  BookOpen, 
  ArrowRight,
  RotateCcw,
  Bot,
  User,
  ShieldCheck
} from 'lucide-react';
import { CartoonBuddy, AppLanguage, ChildCategory } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { speakText, stopSpeaking, playGentleChime } from '../utils/audio';

interface ChatMessage {
  id: string;
  sender: 'buddy' | 'child';
  text: string;
  suggestedCategory?: ChildCategory;
  calmExercise?: boolean;
  timestamp: string;
}

interface ChildAIBuddyChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  buddy: CartoonBuddy;
  currentCategory: ChildCategory;
  onNavigateCategory: (category: ChildCategory) => void;
  language: AppLanguage;
  speechRate?: number;
  childName?: string;
}

export const ChildAIBuddyChatModal: React.FC<ChildAIBuddyChatModalProps> = ({
  isOpen,
  onClose,
  buddy,
  currentCategory,
  onNavigateCategory,
  language,
  speechRate = 0.85,
  childName = 'Champion',
}) => {
  const t = TRANSLATIONS[language];
  const chatUI = t.aiBuddyChatUI;

  const [inputMessage, setInputMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeCalmExercise, setActiveCalmExercise] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'breathe_in' | 'hold' | 'breathe_out'>('breathe_in');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial welcome greeting from AI Character
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    let initialText = `Hello ${childName}! I am your AI buddy ${buddy.name}! Just like a loving parent, I am here to guide you, listen to you, and help you practice happily! What would you like to ask or explore?`;
    if (language === 'ta') {
      initialText = `வணக்கம் ${childName}! நான் உங்கள் AI நண்பன் ${buddy.name}! ஒரு பாசமான பெற்றோரைப் போல உங்களுக்கு வழிகாட்டவும், கேட்கவும் நான் எப்போதும் உங்களுடன் இருக்கிறேன். நாம் என்ன செய்யலாம்?`;
    } else if (language === 'hi') {
      initialText = `नमस्ते ${childName}! मैं आपका AI साथी ${buddy.name} हूँ! एक स्नेही माता-पिता की तरह, मैं आपका मार्गदर्शन करने और साथ सीखने के लिए यहाँ हूँ। आज हम क्या सीखना चाहते हैं?`;
    }

    return [
      {
        id: 'msg_initial',
        sender: 'buddy',
        text: initialText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
  });

  // Auto-speak initial message when opened
  useEffect(() => {
    if (isOpen && messages.length === 1) {
      speakAudio(messages[0].text);
    }
  }, [isOpen]);

  // Scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending, activeCalmExercise]);

  // Breathing exercise cycle timer
  useEffect(() => {
    if (!activeCalmExercise) return;

    let cycle = 0;
    const interval = setInterval(() => {
      cycle = (cycle + 1) % 3;
      if (cycle === 0) setBreathPhase('breathe_in');
      else if (cycle === 1) setBreathPhase('hold');
      else setBreathPhase('breathe_out');
    }, 4000);

    return () => clearInterval(interval);
  }, [activeCalmExercise]);

  if (!isOpen) return null;

  const speakAudio = (text: string) => {
    setIsSpeaking(true);
    speakText(text, {
      lang: language,
      rate: speechRate,
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  const handleSendMessage = async (customText?: string) => {
    const textToSend = (customText || inputMessage).trim();
    if (!textToSend || isSending) return;

    playGentleChime('click');

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'child',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsSending(true);

    try {
      const response = await fetch('/api/buddy-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buddyId: buddy.id,
          buddyName: buddy.name,
          userMessage: textToSend,
          language,
          currentCategory,
          childName,
        }),
      });

      if (!response.ok) {
        throw new Error('Chat API network failure');
      }

      const data = await response.json();
      const buddyReply: ChatMessage = {
        id: `buddy_${Date.now()}`,
        sender: 'buddy',
        text: data.reply || `${buddy.praisePhrase} ${buddy.encouragePhrase}`,
        suggestedCategory: data.suggestedCategory && data.suggestedCategory !== 'none' ? data.suggestedCategory : undefined,
        calmExercise: !!data.calmExercise,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, buddyReply]);
      playGentleChime('success');
      speakAudio(buddyReply.text);

      if (data.calmExercise) {
        setActiveCalmExercise(true);
      }
    } catch (err) {
      console.warn('Fallback local response:', err);
      let fallbackText = `I hear you, ${childName}! You are doing so well. Let's take a gentle breath together and keep practicing!`;
      if (language === 'ta') {
        fallbackText = `நான் கேட்கிறேன் ${childName}! நீங்கள் மிகச் சிறப்பாக செய்கிறீர்கள். நாம் ஒன்றாக அமைதியான மூச்சு எடுத்து தொடர்ந்து பயிற்சி செய்யலாம்!`;
      } else if (language === 'hi') {
        fallbackText = `मैं समझ रहा हूँ ${childName}! आप बहुत अच्छा कर रहे हैं। आइए गहरी साँस लें और साथ मिलकर सीखें!`;
      }

      const fallbackMsg: ChatMessage = {
        id: `buddy_fallback_${Date.now()}`,
        sender: 'buddy',
        text: fallbackText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, fallbackMsg]);
      speakAudio(fallbackMsg.text);
    } finally {
      setIsSending(false);
    }
  };

  const handleQuickPrompt = (promptText: string) => {
    handleSendMessage(promptText);
  };

  const handleJumpToSubtopic = (cat: ChildCategory) => {
    playGentleChime('success');
    onNavigateCategory(cat);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 font-sans">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="w-full max-w-2xl bg-white rounded-[32px] sm:rounded-[36px] shadow-2xl border-3 border-amber-300 flex flex-col h-[90vh] max-h-[780px] overflow-hidden"
      >
        {/* Top Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-3xl shadow-inner">
              {buddy.emoji}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-lg sm:text-xl font-black">{buddy.name} AI Guide</h3>
                <span className="px-2 py-0.5 rounded-full bg-white/30 text-xs font-bold">
                  {buddy.personality}
                </span>
              </div>
              <p className="text-xs text-white/90 font-medium">
                {chatUI.subtitle}
              </p>
            </div>
          </div>

          {/* Action Buttons: Audio Mute + Close */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (isSpeaking) {
                  stopSpeaking();
                  setIsSpeaking(false);
                } else {
                  const lastBuddyMsg = [...messages].reverse().find((m) => m.sender === 'buddy');
                  if (lastBuddyMsg) speakAudio(lastBuddyMsg.text);
                }
              }}
              className={`p-2.5 rounded-2xl border transition-all ${
                isSpeaking
                  ? 'bg-white text-amber-600 border-white animate-pulse'
                  : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
              }`}
              title="Speak last response aloud"
            >
              {isSpeaking ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>

            <button
              onClick={() => {
                stopSpeaking();
                playGentleChime('click');
                onClose();
              }}
              className="p-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white border border-white/30 transition-colors"
              title="Close AI Chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Safety Note Banner for Autism Care */}
        <div className="bg-amber-50 px-4 py-2 border-b border-amber-200 flex items-center gap-2 text-xs text-amber-900 font-semibold shrink-0">
          <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
          <span className="truncate">{chatUI.parentNote}</span>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 bg-slate-50/60">
          {messages.map((msg) => {
            const isBuddy = msg.sender === 'buddy';
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${isBuddy ? 'items-start' : 'items-end justify-end'}`}
              >
                {isBuddy && (
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-100 to-orange-200 border border-amber-300 flex items-center justify-center text-2xl shrink-0 shadow-sm">
                    {buddy.emoji}
                  </div>
                )}

                <div className={`max-w-[82%] sm:max-w-[75%] flex flex-col ${isBuddy ? 'items-start' : 'items-end'}`}>
                  <div
                    className={`p-4 rounded-3xl text-sm sm:text-base leading-relaxed shadow-sm ${
                      isBuddy
                        ? 'bg-white text-slate-800 border border-amber-200 rounded-tl-sm'
                        : 'bg-teal-600 text-white rounded-tr-sm'
                    }`}
                  >
                    <p className="font-medium whitespace-pre-wrap">{msg.text}</p>

                    {/* If Buddy recommended a Subtopic / Category */}
                    {msg.suggestedCategory && (
                      <div className="mt-3 pt-3 border-t border-amber-100">
                        <p className="text-xs font-bold text-amber-800 mb-2">
                          🎯 {buddy.name} recommends this activity:
                        </p>
                        <button
                          onClick={() => handleJumpToSubtopic(msg.suggestedCategory!)}
                          className="w-full py-2.5 px-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-102"
                        >
                          <span>{t.categories[msg.suggestedCategory as keyof typeof t.categories] || msg.suggestedCategory}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <span className="text-[10px] text-slate-400 mt-1 px-1 font-semibold">
                    {msg.timestamp}
                  </span>
                </div>

                {!isBuddy && (
                  <div className="w-9 h-9 rounded-2xl bg-teal-100 border border-teal-300 text-teal-800 flex items-center justify-center font-bold text-sm shrink-0">
                    ⭐
                  </div>
                )}
              </motion.div>
            );
          })}

          {/* AI Thinking Animation */}
          {isSending && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-xl animate-spin">
                ⏳
              </div>
              <div className="p-3 rounded-2xl bg-white border border-amber-200 text-xs font-bold text-slate-500 flex items-center gap-2 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                <span>{buddy.name} is thinking gently...</span>
              </div>
            </div>
          )}

          {/* Sensory Balloon Breathing Exercise Widget */}
          {activeCalmExercise && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-teal-50 to-blue-50 border-2 border-teal-300 p-5 rounded-3xl text-center shadow-md my-2"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-900 font-bold text-xs mb-3">
                <Wind className="w-4 h-4 text-teal-600" />
                <span>{chatUI.breatheWithMe}</span>
              </div>

              {/* Animated Sensory Breathing Circle */}
              <div className="flex justify-center my-3">
                <motion.div
                  animate={{
                    scale: breathPhase === 'breathe_in' ? 1.35 : breathPhase === 'hold' ? 1.35 : 0.85,
                  }}
                  transition={{ duration: 3.8, ease: 'easeInOut' }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 border-4 border-white shadow-xl flex items-center justify-center text-white text-3xl"
                >
                  🎈
                </motion.div>
              </div>

              <h4 className="text-lg font-black text-slate-800 mb-1">
                {breathPhase === 'breathe_in'
                  ? 'Breathe In Slowly... 🫁'
                  : breathPhase === 'hold'
                  ? 'Hold Peacefully... ✨'
                  : 'Breathe Out Gently... 🌬️'}
              </h4>
              <p className="text-xs text-slate-600 font-medium mb-3">
                Follow the balloon size. Feel your body becoming relaxed and happy.
              </p>

              <button
                onClick={() => setActiveCalmExercise(false)}
                className="px-4 py-1.5 rounded-xl bg-white border border-teal-300 text-teal-800 font-bold text-xs shadow-xs hover:bg-teal-50"
              >
                I feel calm now (Finish)
              </button>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Question / Sensory Prompt Chips */}
        <div className="p-3 bg-white border-t border-slate-200 shrink-0 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max pb-1">
            <button
              onClick={() => handleQuickPrompt(chatUI.calmPrompt)}
              className="px-3 py-2 rounded-2xl bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
            >
              <Wind className="w-3.5 h-3.5 text-blue-600" />
              <span>{chatUI.calmPrompt}</span>
            </button>

            <button
              onClick={() => handleQuickPrompt(chatUI.guidePrompt)}
              className="px-3 py-2 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
            >
              <Compass className="w-3.5 h-3.5 text-emerald-600" />
              <span>{chatUI.guidePrompt}</span>
            </button>

            <button
              onClick={() => handleQuickPrompt(chatUI.menuPrompt)}
              className="px-3 py-2 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
            >
              <Map className="w-3.5 h-3.5 text-amber-600" />
              <span>{chatUI.menuPrompt}</span>
            </button>

            <button
              onClick={() => handleQuickPrompt(chatUI.jokePrompt)}
              className="px-3 py-2 rounded-2xl bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
            >
              <Smile className="w-3.5 h-3.5 text-purple-600" />
              <span>{chatUI.jokePrompt}</span>
            </button>

            <button
              onClick={() => handleQuickPrompt(chatUI.storyPrompt)}
              className="px-3 py-2 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
            >
              <BookOpen className="w-3.5 h-3.5 text-rose-600" />
              <span>{chatUI.storyPrompt}</span>
            </button>
          </div>
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 sm:p-4 bg-slate-100 border-t border-slate-200 flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={chatUI.askPlaceholder}
            className="flex-1 py-3 px-4 rounded-2xl bg-white border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium text-slate-800 text-sm shadow-inner"
          />

          <button
            type="submit"
            disabled={!inputMessage.trim() || isSending}
            className={`p-3 rounded-2xl font-bold text-sm shadow-md flex items-center justify-center gap-1.5 transition-all ${
              inputMessage.trim() && !isSending
                ? 'bg-amber-500 hover:bg-amber-600 text-white cursor-pointer hover:scale-105'
                : 'bg-slate-300 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{chatUI.send}</span>
          </button>
        </form>
      </motion.div>
    </div>
  );
};
