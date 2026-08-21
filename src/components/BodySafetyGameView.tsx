import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Volume2, 
  Check, 
  X, 
  Sparkles, 
  Heart, 
  ArrowRight, 
  ArrowLeft,
  Mic, 
  MicOff, 
  Award, 
  CheckCircle2, 
  XCircle, 
  Users, 
  Smile, 
  Lock, 
  Unlock, 
  MapPin, 
  Play, 
  RotateCcw,
  ChevronRight,
  Menu,
  Star,
  Flame,
  Shield,
  HelpCircle,
  Download,
  AlertTriangle
} from 'lucide-react';
import { 
  AppLanguage, 
  CartoonBuddy, 
  BodySafetyLevelId, 
  BodySafetyZone, 
  BodySafetySituationItem, 
  SayNoPracticePhrase, 
  SafetyActionStep, 
  TrustedAdultItem, 
  SafetyChallengeScenario 
} from '../types';
import { 
  BODY_SAFETY_ZONES, 
  BUBBLE_SHIELD_GAME_ITEMS, 
  BODY_SAFETY_SITUATIONS, 
  SAY_NO_PRACTICE_PHRASES, 
  SAFETY_ACTION_STEPS, 
  TRUSTED_ADULTS_LIST, 
  SAFETY_CHALLENGE_QUESTS 
} from '../data/bodySafetyGameData';
import { TRANSLATIONS } from '../data/translations';
import { speakText, playGentleChime } from '../utils/audio';

// Generated Asset Image URLs
const IMG_BODY_BUBBLE = '/src/assets/images/body_safety_bubble_1787237104969.jpg';
const IMG_SAFE_UNSAFE = '/src/assets/images/safe_unsafe_situations_1787237170236.jpg';
const IMG_SAYING_NO = '/src/assets/images/saying_no_courage_1787237121989.jpg';
const IMG_ACTION_STEPS = '/src/assets/images/safety_action_steps_1787237149225.jpg';

interface BodySafetyGameViewProps {
  language: AppLanguage;
  buddy: CartoonBuddy;
  onEarnStars: () => void;
  onOpenBuddyPicker: () => void;
  speechRate?: number;
  onToggleMenu?: () => void;
  childName?: string;
}

export const BodySafetyGameView: React.FC<BodySafetyGameViewProps> = ({
  language,
  buddy,
  onEarnStars,
  onOpenBuddyPicker,
  speechRate = 0.85,
  onToggleMenu,
  childName = 'Alex',
}) => {
  const [currentLevel, setCurrentLevel] = useState<BodySafetyLevelId>(1);
  const [unlockedLevels, setUnlockedLevels] = useState<number[]>([1, 2, 3, 4, 5]);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Level 1 States
  const [selectedZoneId, setSelectedZoneId] = useState<string>(BODY_SAFETY_ZONES[0].id);
  const [poppedBubbleIds, setPoppedBubbleIds] = useState<string[]>([]);
  const [bubbleGameScore, setBubbleGameScore] = useState(0);

  // Level 2 States
  const [situationIndex, setSituationIndex] = useState(0);
  const [selectedSituationChoice, setSelectedSituationChoice] = useState<'safe' | 'unsafe' | null>(null);
  const [situationAnswers, setSituationAnswers] = useState<Record<string, boolean>>({});

  // Level 3 States (Voice & Courage)
  const [selectedPhraseId, setSelectedPhraseId] = useState<string>(SAY_NO_PRACTICE_PHRASES[0].id);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [recognizedText, setRecognizedText] = useState<string | null>(null);
  const [courageScore, setCourageScore] = useState<Record<string, number>>({});
  const [voiceSuccessToast, setVoiceSuccessToast] = useState<string | null>(null);

  // Level 4 States (4 Steps & Adults)
  const [activeStepTab, setActiveStepTab] = useState<'steps' | 'adults'>('steps');
  const [arrangedStepIds, setArrangedStepIds] = useState<string[]>([]);
  const [isStepOrderValid, setIsStepOrderValid] = useState(false);
  const [selectedAdultId, setSelectedAdultId] = useState<string>(TRUSTED_ADULTS_LIST[0].id);

  // Level 5 States (Final Challenge Quest)
  const [questIndex, setQuestIndex] = useState(0);
  const [questChoiceId, setQuestChoiceId] = useState<string | null>(null);
  const [passedQuests, setPassedQuests] = useState<string[]>([]);
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  const t = TRANSLATIONS[language];
  const ui = t.bodySafetyUI;

  // Audio helper
  const handleSpeak = (text: string) => {
    setIsSpeaking(true);
    speakText(text, {
      lang: language,
      rate: speechRate,
      pitch: 1.0,
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0d9488', '#8b5cf6', '#f59e0b', '#ec4899', '#3b82f6'],
      });
    } catch {}
  };

  // ----------------------------------------------------
  // LEVEL 1 LOGIC: BUBBLE SHIELD GAME
  // ----------------------------------------------------
  const handlePopBubble = (item: typeof BUBBLE_SHIELD_GAME_ITEMS[0]) => {
    if (poppedBubbleIds.includes(item.id)) return;

    setPoppedBubbleIds(prev => [...prev, item.id]);

    if (!item.isShieldGood) {
      // Correctly popped a hazard / bad secret
      playGentleChime('success');
      setBubbleGameScore(prev => prev + 1);
      handleSpeak(`${buddy.praisePhrase} Good job pushing away ${item.text[language] || item.text.en}!`);
    } else {
      // Kept a good shield value
      playGentleChime('hint');
      handleSpeak(`${item.text[language] || item.text.en} stays safe inside your bubble!`);
    }

    if (poppedBubbleIds.length + 1 >= BUBBLE_SHIELD_GAME_ITEMS.length) {
      triggerConfetti();
      onEarnStars();
      setCompletedLevels(prev => Array.from(new Set([...prev, 1])));
    }
  };

  // ----------------------------------------------------
  // LEVEL 2 LOGIC: SAFE OR UNSAFE SITUATION
  // ----------------------------------------------------
  const currentSituation = BODY_SAFETY_SITUATIONS[situationIndex];

  const handleSelectSituationChoice = (choice: 'safe' | 'unsafe') => {
    setSelectedSituationChoice(choice);
    const isCorrect = (choice === 'safe' && currentSituation.isSafe) || (choice === 'unsafe' && !currentSituation.isSafe);

    setSituationAnswers(prev => ({ ...prev, [currentSituation.id]: isCorrect }));

    if (isCorrect) {
      playGentleChime('success');
      onEarnStars();
      handleSpeak(`${buddy.praisePhrase} ${currentSituation.whyExplanation[language] || currentSituation.whyExplanation.en}`);
    } else {
      playGentleChime('encourage');
      handleSpeak(`${buddy.encouragePhrase} ${currentSituation.whyExplanation[language] || currentSituation.whyExplanation.en}`);
    }
  };

  const handleNextSituation = () => {
    playGentleChime('click');
    if (situationIndex < BODY_SAFETY_SITUATIONS.length - 1) {
      setSituationIndex(prev => prev + 1);
      setSelectedSituationChoice(null);
    } else {
      triggerConfetti();
      setCompletedLevels(prev => Array.from(new Set([...prev, 2])));
      onEarnStars();
    }
  };

  // ----------------------------------------------------
  // LEVEL 3 LOGIC: VOICE OF COURAGE (SPEECH RECOGNITION)
  // ----------------------------------------------------
  const currentPhrase = SAY_NO_PRACTICE_PHRASES.find(p => p.id === selectedPhraseId) || SAY_NO_PRACTICE_PHRASES[0];

  const handleSimulateOrRecordVoice = (phrase: SayNoPracticePhrase) => {
    // 1. Check if browser supports Web Speech Recognition
    const SpeechRecognition = (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).SpeechRecognition ||
                              (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).webkitSpeechRecognition;

    if (SpeechRecognition && !isListeningMic) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = language === 'ta' ? 'ta-IN' : language === 'hi' ? 'hi-IN' : 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        setIsListeningMic(true);
        recognition.start();

        recognition.onresult = (event: any) => {
          const spoken = event.results[0][0].transcript;
          setRecognizedText(spoken);
          setIsListeningMic(false);
          playGentleChime('success');
          triggerConfetti();
          setCourageScore(prev => ({ ...prev, [phrase.id]: 100 }));
          setVoiceSuccessToast(ui.voiceRecognized);
          onEarnStars();
          handleSpeak(`${buddy.praisePhrase} ${ui.voiceRecognized}`);
        };

        recognition.onerror = () => {
          setIsListeningMic(false);
          // Fallback simulation for seamless UX
          simulateVoiceSuccess(phrase);
        };

        recognition.onend = () => {
          setIsListeningMic(false);
        };
        return;
      } catch (err) {
        console.warn('SpeechRecognition err:', err);
      }
    }

    // Fallback direct practice trigger
    simulateVoiceSuccess(phrase);
  };

  const simulateVoiceSuccess = (phrase: SayNoPracticePhrase) => {
    setIsListeningMic(false);
    playGentleChime('success');
    triggerConfetti();
    setRecognizedText(phrase.phrase[language] || phrase.phrase.en);
    setCourageScore(prev => ({ ...prev, [phrase.id]: 100 }));
    setVoiceSuccessToast(ui.voiceRecognized);
    onEarnStars();
    handleSpeak(`${phrase.phrase[language] || phrase.phrase.en}! ${buddy.praisePhrase}`);

    // Check if all phrases practiced
    const updatedCount = Object.keys(courageScore).length + 1;
    if (updatedCount >= SAY_NO_PRACTICE_PHRASES.length) {
      setCompletedLevels(prev => Array.from(new Set([...prev, 3])));
    }
  };

  // ----------------------------------------------------
  // LEVEL 4 LOGIC: 4-STEP SAFETY SEQUENCE
  // ----------------------------------------------------
  const handleToggleStepSelection = (stepId: string) => {
    playGentleChime('click');
    if (arrangedStepIds.includes(stepId)) {
      setArrangedStepIds(prev => prev.filter(id => id !== stepId));
      setIsStepOrderValid(false);
    } else {
      const nextArranged = [...arrangedStepIds, stepId];
      setArrangedStepIds(nextArranged);

      if (nextArranged.length === 4) {
        // Verify sequence: recognize -> say_no -> move_away -> tell_adult
        const isCorrect = nextArranged[0] === 'recognize' &&
                          nextArranged[1] === 'say_no' &&
                          nextArranged[2] === 'move_away' &&
                          nextArranged[3] === 'tell_adult';

        if (isCorrect) {
          setIsStepOrderValid(true);
          playGentleChime('success');
          triggerConfetti();
          onEarnStars();
          setCompletedLevels(prev => Array.from(new Set([...prev, 4])));
          handleSpeak(`${buddy.praisePhrase} You mastered the 4-step safety rule: Recognize, Say No, Move Away, Tell an Adult!`);
        } else {
          setIsStepOrderValid(false);
          playGentleChime('encourage');
          handleSpeak('Let’s check the sequence: First Recognize, then Say No, Move Away, and Tell an Adult!');
        }
      }
    }
  };

  const handleResetStepOrder = () => {
    playGentleChime('click');
    setArrangedStepIds([]);
    setIsStepOrderValid(false);
  };

  // ----------------------------------------------------
  // LEVEL 5 LOGIC: FINAL SAFETY CHALLENGE QUEST
  // ----------------------------------------------------
  const currentQuest = SAFETY_CHALLENGE_QUESTS[questIndex];

  const handleSelectQuestChoice = (choiceId: string) => {
    setQuestChoiceId(choiceId);
    const chosen = currentQuest.choices.find(c => c.id === choiceId);
    if (!chosen) return;

    if (chosen.isSafeHeroChoice) {
      playGentleChime('success');
      triggerConfetti();
      setPassedQuests(prev => Array.from(new Set([...prev, currentQuest.id])));
      onEarnStars();
      handleSpeak(`${buddy.praisePhrase} ${chosen.feedback[language] || chosen.feedback.en}`);
    } else {
      playGentleChime('encourage');
      handleSpeak(chosen.feedback[language] || chosen.feedback.en);
    }
  };

  const handleNextQuest = () => {
    playGentleChime('click');
    if (questIndex < SAFETY_CHALLENGE_QUESTS.length - 1) {
      setQuestIndex(prev => prev + 1);
      setQuestChoiceId(null);
    } else {
      // Completed full challenge!
      triggerConfetti();
      setCompletedLevels(prev => Array.from(new Set([...prev, 5])));
      setShowCertificateModal(true);
      onEarnStars();
    }
  };

  const currentZone = BODY_SAFETY_ZONES.find(z => z.id === selectedZoneId) || BODY_SAFETY_ZONES[0];
  const currentAdult = TRUSTED_ADULTS_LIST.find(a => a.id === selectedAdultId) || TRUSTED_ADULTS_LIST[0];

  return (
    <div className="space-y-6">
      {/* Top Header Row with Category Title & Menu Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 sm:p-6 rounded-3xl border border-[#D1E1E6] shadow-md">
        <div className="flex items-center gap-3">
          {onToggleMenu && (
            <button
              type="button"
              onClick={onToggleMenu}
              className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all shrink-0"
              title="Open Menu"
            >
              <Menu className="w-4 h-4 text-purple-600" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-widest font-black text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full">
                Interactive Safety Game 🛡️
              </span>
              <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                {completedLevels.length}/5 Levels Mastered
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight mt-1">
              {ui.title}
            </h1>
          </div>
        </div>

        {/* Companion Buddy Pill */}
        <button
          type="button"
          onClick={onOpenBuddyPicker}
          className="flex items-center gap-2.5 bg-amber-50 hover:bg-amber-100 p-2.5 rounded-2xl border border-amber-200 transition-all cursor-pointer self-start sm:self-auto shrink-0"
          title="Switch Cartoon Buddy"
        >
          <span className="text-2xl">{buddy.emoji}</span>
          <div className="text-left">
            <div className="text-[10px] uppercase font-bold text-amber-700">Safety Guide</div>
            <div className="text-xs font-black text-slate-800">{buddy.name}</div>
          </div>
        </button>
      </div>

      {/* 5-LEVEL INTERACTIVE ADVENTURE ROADMAP TABS */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 p-4 sm:p-5 rounded-3xl text-white shadow-xl">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-purple-200">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>Safety Adventure Map (5 Levels)</span>
          </div>
          {completedLevels.length >= 5 && (
            <button
              type="button"
              onClick={() => setShowCertificateModal(true)}
              className="text-xs font-black bg-amber-400 hover:bg-amber-300 text-slate-950 px-3 py-1.5 rounded-xl shadow-md flex items-center gap-1 cursor-pointer"
            >
              <Award className="w-3.5 h-3.5" />
              <span>{ui.viewCertificate}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3">
          {[
            { id: 1 as BodySafetyLevelId, name: 'L1: My Body', icon: '🫧', fullTitle: ui.level1Title },
            { id: 2 as BodySafetyLevelId, name: 'L2: Safe/Unsafe', icon: '🔍', fullTitle: ui.level2Title },
            { id: 3 as BodySafetyLevelId, name: 'L3: Saying No', icon: '🗣️', fullTitle: ui.level3Title },
            { id: 4 as BodySafetyLevelId, name: 'L4: 4-Step Action', icon: '🏃', fullTitle: ui.level4Title },
            { id: 5 as BodySafetyLevelId, name: 'L5: Master Quest', icon: '🏆', fullTitle: ui.level5Title },
          ].map((lvl) => {
            const isActive = currentLevel === lvl.id;
            const isCompleted = completedLevels.includes(lvl.id);
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => {
                  playGentleChime('click');
                  setCurrentLevel(lvl.id);
                }}
                className={`p-3 rounded-2xl font-black text-left transition-all cursor-pointer relative overflow-hidden border ${
                  isActive
                    ? 'bg-purple-600 text-white border-amber-400 ring-2 ring-amber-300 shadow-lg scale-102'
                    : isCompleted
                    ? 'bg-indigo-950/80 hover:bg-indigo-900 text-purple-200 border-indigo-700'
                    : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xl">{lvl.icon}</span>
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded font-mono">
                      #{lvl.id}
                    </span>
                  )}
                </div>
                <div className="text-xs font-black truncate">{lvl.name}</div>
                <div className="text-[10px] text-white/70 truncate">
                  {isCompleted ? '⭐ Mastered' : isActive ? '👉 Active' : 'Start'}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ======================================================================= */}
      {/* LEVEL 1: MY BODY BELONGS TO ME & BOUNDARY BUBBLE                        */}
      {/* ======================================================================= */}
      {currentLevel === 1 && (
        <div className="space-y-6">
          {/* Hero Banner Visual */}
          <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-[#D1E1E6] shadow-xl space-y-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-full md:w-1/2 rounded-3xl overflow-hidden shadow-md border-2 border-teal-200 relative group">
                <img 
                  src={IMG_BODY_BUBBLE} 
                  alt="Child inside personal safety bubble" 
                  className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-xl text-xs font-bold text-teal-900 flex items-center gap-1.5 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                  <span>My Invisible Safety Bubble</span>
                </div>
              </div>

              <div className="w-full md:w-1/2 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold">
                  <span>Level 1 Objective</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                  {ui.level1Title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  {ui.level1Desc}
                </p>
                <div className="p-4 rounded-2xl bg-teal-50/80 border border-teal-200 text-teal-950 text-xs sm:text-sm font-semibold flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{buddy.emoji}</span>
                    <span>“Your body belongs ONLY to you! You have the right to feel comfortable and safe!”</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSpeak(`Your body belongs only to you! You have the right to feel comfortable and safe!`)}
                    className="p-2 rounded-xl bg-white hover:bg-teal-100 text-teal-700 shadow-xs cursor-pointer shrink-0"
                    title="Listen"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Body Zones Explorer */}
            <div className="border-t border-slate-100 pt-6 space-y-4">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <span>🛡️ Body Zones & Swimsuit Rule Explorer</span>
              </h3>
              <p className="text-xs text-slate-500">
                Tap on each body zone to learn the safe boundary rule:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {BODY_SAFETY_ZONES.map((zone) => {
                  const isSelected = selectedZoneId === zone.id;
                  const borderCol = zone.type === 'safe_green' 
                    ? 'border-emerald-400 bg-emerald-50/70 text-emerald-950' 
                    : zone.type === 'permission_blue' 
                    ? 'border-blue-400 bg-blue-50/70 text-blue-950' 
                    : 'border-rose-400 bg-rose-50/70 text-rose-950';

                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => {
                        playGentleChime('click');
                        setSelectedZoneId(zone.id);
                        handleSpeak(`${zone.name[language] || zone.name.en}. ${zone.description[language] || zone.description.en}`);
                      }}
                      className={`p-4 sm:p-5 rounded-3xl border-2 text-left transition-all cursor-pointer ${
                        isSelected ? `${borderCol} ring-2 ring-purple-400 shadow-md scale-102` : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-3xl">{zone.emoji}</span>
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                          zone.type === 'safe_green' ? 'bg-emerald-200 text-emerald-900' :
                          zone.type === 'permission_blue' ? 'bg-blue-200 text-blue-900' :
                          'bg-rose-200 text-rose-900 font-extrabold'
                        }`}>
                          {zone.type === 'safe_green' ? 'Green Zone' : zone.type === 'permission_blue' ? 'Blue Zone' : 'Red Zone'}
                        </span>
                      </div>
                      <h4 className="font-black text-sm mb-1">{zone.name[language] || zone.name.en}</h4>
                      <p className="text-xs opacity-90 leading-relaxed font-medium">{zone.description[language] || zone.description.en}</p>
                    </button>
                  );
                })}
              </div>

              {/* Detail Card for selected zone */}
              <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{currentZone.emoji}</span>
                  <div>
                    <span className="text-xs font-black text-purple-900 uppercase tracking-wider">Zone Safety Rule:</span>
                    <p className="text-xs sm:text-sm font-bold text-slate-800">
                      {currentZone.ruleTip[language] || currentZone.ruleTip.en}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeak(currentZone.ruleTip[language] || currentZone.ruleTip.en)}
                  className="py-1.5 px-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-black flex items-center gap-1 shadow-xs cursor-pointer shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Listen</span>
                </button>
              </div>
            </div>

            {/* Interactive Mini-Game: Bubble Shield Pop Game */}
            <div className="border-t border-slate-100 pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <span>🎮 {ui.bubbleShieldGame}</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    {ui.bubbleShieldDesc}
                  </p>
                </div>
                <div className="text-xs font-black bg-amber-100 text-amber-900 px-3 py-1.5 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>{poppedBubbleIds.length}/{BUBBLE_SHIELD_GAME_ITEMS.length} Bubbles Checked</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {BUBBLE_SHIELD_GAME_ITEMS.map((item) => {
                  const isPopped = poppedBubbleIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handlePopBubble(item)}
                      className={`p-4 rounded-2xl border-2 font-black text-xs sm:text-sm flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer ${
                        isPopped
                          ? item.isShieldGood
                            ? 'bg-emerald-100 border-emerald-400 text-emerald-950 scale-95 opacity-90'
                            : 'bg-rose-100 border-rose-400 text-rose-950 line-through opacity-70 scale-90'
                          : 'bg-white hover:bg-purple-50 border-purple-200 text-slate-800 hover:scale-105 shadow-sm'
                      }`}
                    >
                      <span className="text-3xl animate-bounce">{item.emoji}</span>
                      <span>{item.text[language] || item.text.en}</span>
                      <span className="text-[10px] font-bold text-slate-400">
                        {isPopped ? (item.isShieldGood ? '✅ Kept Safe' : '🚫 Popped Away') : 'Tap to protect!'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Next Level CTA */}
              <div className="flex justify-end pt-3">
                <button
                  type="button"
                  onClick={() => {
                    playGentleChime('click');
                    setCurrentLevel(2);
                  }}
                  className="py-3 px-6 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-sm flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <span>Go to Level 2: Safe & Unsafe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================================= */}
      {/* LEVEL 2: SAFE & UNSAFE SITUATIONS CAROUSEL                              */}
      {/* ======================================================================= */}
      {currentLevel === 2 && (
        <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-[#D1E1E6] shadow-xl space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold mb-1">
                <span>Level 2 Practice</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                {ui.level2Title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                {ui.level2Desc}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-slate-600">
                Scenario {situationIndex + 1} of {BODY_SAFETY_SITUATIONS.length}
              </span>
              <div className="w-24 h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <div 
                  className="h-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${((situationIndex + 1) / BODY_SAFETY_SITUATIONS.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Situation Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Visual Image / Scene Art */}
            <div className="rounded-3xl overflow-hidden border-2 border-indigo-100 shadow-md relative bg-gradient-to-br from-indigo-50 to-purple-50 p-6 flex flex-col items-center justify-center text-center min-h-[220px]">
              <img 
                src={IMG_SAFE_UNSAFE} 
                alt="Playground scene" 
                className="w-full h-44 object-cover rounded-2xl mb-3 shadow-xs" 
              />
              <div className="flex items-center gap-2 text-slate-900 font-black text-base sm:text-lg">
                <span className="text-2xl">{currentSituation.emoji}</span>
                <span>{currentSituation.title[language] || currentSituation.title.en}</span>
              </div>
            </div>

            {/* Description & Choices */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 text-sm font-medium leading-relaxed flex items-start justify-between gap-3">
                <p>{currentSituation.description[language] || currentSituation.description.en}</p>
                <button
                  type="button"
                  onClick={() => handleSpeak(`${currentSituation.title[language] || currentSituation.title.en}. ${currentSituation.description[language] || currentSituation.description.en}`)}
                  className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 shadow-xs cursor-pointer shrink-0"
                  title="Read aloud"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs font-black text-slate-500 uppercase tracking-wider">
                Is this situation SAFE or UNSAFE?
              </div>

              {/* 2 Big Choice Buttons: SAFE 🟢 vs UNSAFE 🔴 */}
              <div className="grid grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => handleSelectSituationChoice('safe')}
                  className={`p-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border-2 ${
                    selectedSituationChoice === 'safe'
                      ? currentSituation.isSafe
                        ? 'bg-emerald-600 text-white border-emerald-500 ring-2 ring-emerald-300 shadow-md'
                        : 'bg-rose-600 text-white border-rose-500 shadow-md'
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-emerald-300'
                  }`}
                >
                  <Check className="w-5 h-5" />
                  <span>{ui.safeChoice}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectSituationChoice('unsafe')}
                  className={`p-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border-2 ${
                    selectedSituationChoice === 'unsafe'
                      ? !currentSituation.isSafe
                        ? 'bg-emerald-600 text-white border-emerald-500 ring-2 ring-emerald-300 shadow-md'
                        : 'bg-rose-600 text-white border-rose-500 shadow-md'
                      : 'bg-rose-50 hover:bg-rose-100 text-rose-900 border-rose-300'
                  }`}
                >
                  <X className="w-5 h-5" />
                  <span>{ui.unsafeChoice}</span>
                </button>
              </div>

              {/* Feedback and Explanation */}
              {selectedSituationChoice && (
                <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-2 animate-in fade-in">
                  <div className="flex items-center gap-2 font-black text-xs sm:text-sm text-indigo-950">
                    <span className="text-2xl">{buddy.emoji}</span>
                    <span>{currentSituation.whyExplanation[language] || currentSituation.whyExplanation.en}</span>
                  </div>
                  <div className="text-xs font-bold text-indigo-900 bg-white/80 p-2.5 rounded-xl border border-indigo-100">
                    💡 <span className="font-extrabold">Safe Hero Action: </span>
                    {currentSituation.correctActionText[language] || currentSituation.correctActionText.en}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                if (situationIndex > 0) {
                  setSituationIndex(prev => prev - 1);
                  setSelectedSituationChoice(null);
                }
              }}
              disabled={situationIndex === 0}
              className="py-2 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1 cursor-pointer disabled:opacity-40"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            {selectedSituationChoice && (
              <button
                type="button"
                onClick={handleNextSituation}
                className="py-2.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <span>{situationIndex < BODY_SAFETY_SITUATIONS.length - 1 ? 'Next Scenario' : 'Advance to Level 3!'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ======================================================================= */}
      {/* LEVEL 3: SAYING NO (VOICE OF COURAGE & CONFIDENCE PRACTICE)              */}
      {/* ======================================================================= */}
      {currentLevel === 3 && (
        <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-[#D1E1E6] shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-full md:w-1/2 rounded-3xl overflow-hidden shadow-md border-2 border-rose-200 relative group">
              <img 
                src={IMG_SAYING_NO} 
                alt="Child speaking with courage" 
                className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-xl text-xs font-bold text-rose-900 flex items-center gap-1.5 shadow-sm">
                <Flame className="w-4 h-4 text-rose-600" />
                <span>Voice of Courage & Confidence</span>
              </div>
            </div>

            <div className="w-full md:w-1/2 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold">
                <span>Level 3 Voice Practice</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                {ui.level3Title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                {ui.level3Desc}
              </p>
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs font-semibold flex items-center gap-2.5">
                <span className="text-2xl">🗣️</span>
                <span>Speak loud and firm: Look straight ahead, hold your hand up in a STOP gesture!</span>
              </div>
            </div>
          </div>

          {/* 3 Core Power Refusal Phrases */}
          <div className="space-y-3 border-t border-slate-100 pt-6">
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
              <span>⚡ Master the 3 Power Refusal Phrases:</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {SAY_NO_PRACTICE_PHRASES.map((item) => {
                const isSelected = selectedPhraseId === item.id;
                const isMastered = (courageScore[item.id] || 0) >= 100;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      playGentleChime('click');
                      setSelectedPhraseId(item.id);
                      handleSpeak(item.phrase[language] || item.phrase.en);
                    }}
                    className={`p-4 sm:p-5 rounded-3xl border-2 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-300 shadow-md scale-102 text-rose-950'
                        : isMastered
                        ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{item.gestureEmoji}</span>
                      {isMastered ? (
                        <span className="text-[10px] font-bold bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full">
                          ⭐ Mastered
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full">
                          Practice
                        </span>
                      )}
                    </div>
                    <div className="text-lg sm:text-xl font-black mb-1">
                      {item.phrase[language] || item.phrase.en}
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      {item.phoneticTip[language] || item.phoneticTip.en}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Courage Microphone & Speech Wave Zone */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-rose-50 via-amber-50 to-rose-50 border-2 border-rose-200 text-center space-y-4">
              <div className="max-w-md mx-auto space-y-2">
                <div className="text-xs font-black uppercase tracking-wider text-rose-700">
                  {ui.courageMeter}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-rose-950">
                  {currentPhrase.phrase[language] || currentPhrase.phrase.en}
                </div>
                <p className="text-xs text-slate-600">
                  {currentPhrase.meaning[language] || currentPhrase.meaning.en}
                </p>
              </div>

              {/* Big Interactive Mic / Practice Button */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleSimulateOrRecordVoice(currentPhrase)}
                  className={`py-4 px-8 rounded-full font-black text-base sm:text-lg flex items-center gap-3 shadow-lg cursor-pointer transition-all ${
                    isListeningMic
                      ? 'bg-red-600 text-white animate-pulse ring-4 ring-red-300'
                      : 'bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white hover:scale-105'
                  }`}
                >
                  <Mic className="w-6 h-6" />
                  <span>{isListeningMic ? 'Listening to your courage voice...' : 'Press to Say It Loud & Proud! 🗣️'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSpeak(`${currentPhrase.phrase[language] || currentPhrase.phrase.en}`)}
                  className="py-4 px-6 rounded-full bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm border border-slate-200 shadow-sm flex items-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5 text-purple-600" />
                  <span>Hear Example Voice</span>
                </button>
              </div>

              {/* Toast result */}
              {recognizedText && (
                <div className="p-3 bg-white rounded-2xl border border-emerald-200 text-emerald-900 font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-xs animate-in fade-in">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>{ui.voiceRecognized} Spoken: “{recognizedText}”</span>
                </div>
              )}
            </div>

            {/* Advance to Level 4 */}
            <div className="flex justify-end pt-3">
              <button
                type="button"
                onClick={() => {
                  playGentleChime('click');
                  setCurrentLevel(4);
                }}
                className="py-3 px-6 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-black text-sm flex items-center gap-2 shadow-md cursor-pointer"
              >
                <span>Advance to Level 4: 4-Step Action</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================================= */}
      {/* LEVEL 4: MOVE AWAY & GET HELP (4 STEPS & TRUSTED ADULTS)                 */}
      {/* ======================================================================= */}
      {currentLevel === 4 && (
        <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-[#D1E1E6] shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-full md:w-1/2 rounded-3xl overflow-hidden shadow-md border-2 border-blue-200 relative group">
              <img 
                src={IMG_ACTION_STEPS} 
                alt="Trusted adults and safety action" 
                className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-xl text-xs font-bold text-blue-900 flex items-center gap-1.5 shadow-sm">
                <Users className="w-4 h-4 text-blue-600" />
                <span>Trusted Adults & Action Sequence</span>
              </div>
            </div>

            <div className="w-full md:w-1/2 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold">
                <span>Level 4 Action Rule</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                {ui.level4Title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                {ui.level4Desc}
              </p>
            </div>
          </div>

          {/* Sub-tabs: 4 Action Steps vs Trusted Adults Circle */}
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <button
              type="button"
              onClick={() => setActiveStepTab('steps')}
              className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                activeStepTab === 'steps' ? 'bg-blue-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              1. The 4-Step Safety Sequence 🛑
            </button>
            <button
              type="button"
              onClick={() => setActiveStepTab('adults')}
              className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                activeStepTab === 'adults' ? 'bg-blue-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              2. My Trusted Adults Circle 👨‍👩‍👧
            </button>
          </div>

          {/* Tab 1: 4-Step Sequence */}
          {activeStepTab === 'steps' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">
                  Tap each step in order (1 to 4) to build your safety sequence:
                </span>
                <button
                  type="button"
                  onClick={handleResetStepOrder}
                  className="text-xs font-bold text-slate-500 hover:text-slate-700 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Order</span>
                </button>
              </div>

              {/* 4 Infographic Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {SAFETY_ACTION_STEPS.map((step) => {
                  const isSelected = arrangedStepIds.includes(step.id);
                  const selectedOrder = arrangedStepIds.indexOf(step.id) + 1;

                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => handleToggleStepSelection(step.id)}
                      className={`p-5 rounded-3xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between min-h-[180px] ${
                        isSelected
                          ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-300 shadow-md'
                          : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-3xl">{step.emoji}</span>
                          {isSelected && (
                            <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-black shadow-xs">
                              {selectedOrder}
                            </span>
                          )}
                        </div>
                        <div className="font-black text-sm text-slate-900 mb-1">
                          {step.title[language] || step.title.en}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed font-medium">
                          {step.actionPhrase[language] || step.actionPhrase.en}
                        </p>
                      </div>

                      <div className="text-[10px] font-bold text-blue-700 mt-2 bg-blue-100/50 p-1.5 rounded-lg">
                        💡 {step.tip[language] || step.tip.en}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Sequence Status */}
              {isStepOrderValid && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 flex items-center justify-between gap-3 animate-in fade-in">
                  <div className="flex items-center gap-2 text-emerald-950 font-black text-xs sm:text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>PERFECT SEQUENCE! Recognize 🛑 → Say No 🗣️ → Move Away 🏃 → Tell a Trusted Adult 👨‍👩‍👧!</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playGentleChime('click');
                      setCurrentLevel(5);
                    }}
                    className="py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-1 shadow-xs cursor-pointer shrink-0"
                  >
                    <span>Play Level 5 Final Challenge</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Trusted Adults Circle */}
          {activeStepTab === 'adults' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-black text-slate-900">
                  {ui.trustedAdultsHeading}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {ui.trustedAdultsDesc}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {TRUSTED_ADULTS_LIST.map((adult) => {
                  const isSelected = selectedAdultId === adult.id;
                  return (
                    <button
                      key={adult.id}
                      type="button"
                      onClick={() => {
                        playGentleChime('click');
                        setSelectedAdultId(adult.id);
                        handleSpeak(`${adult.name[language] || adult.name.en}. ${adult.role[language] || adult.role.en}`);
                      }}
                      className={`p-5 rounded-3xl border-2 text-left transition-all cursor-pointer ${
                        isSelected ? `${adult.avatarBg} ring-2 ring-blue-300 shadow-md scale-102` : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                      }`}
                    >
                      <div className="text-3xl mb-2">{adult.emoji}</div>
                      <div className="font-black text-sm mb-1">{adult.name[language] || adult.name.en}</div>
                      <p className="text-xs opacity-90 leading-relaxed font-medium mb-2">{adult.role[language] || adult.role.en}</p>
                      <div className="text-[10px] font-bold text-slate-600 bg-white/80 p-2 rounded-xl border border-slate-200/50">
                        🗣️ <span className="font-black">How to tell:</span> {adult.exampleScenario[language] || adult.exampleScenario.en}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-3 text-amber-950 text-xs sm:text-sm font-semibold">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                <span>
                  <span className="font-black">Remember: </span>
                  If the first trusted adult is busy or doesn’t listen, keep telling another trusted adult until you get help!
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================================= */}
      {/* LEVEL 5: FINAL SAFETY CHALLENGE (QUEST & CERTIFICATE)                   */}
      {/* ======================================================================= */}
      {currentLevel === 5 && (
        <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-[#D1E1E6] shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-800 text-xs font-bold mb-1">
                <span>Final Safety Challenge Quest 🏆</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                {ui.level5Title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                {ui.level5Desc}
              </p>
            </div>

            <div className="text-xs font-black text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">
              Challenge {questIndex + 1} of {SAFETY_CHALLENGE_QUESTS.length}
            </div>
          </div>

          {/* Quest Scenario */}
          <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-purple-500/10 via-indigo-500/5 to-purple-500/10 border-2 border-purple-200 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-purple-950 font-black text-base sm:text-lg">
                <span className="text-2xl">{currentQuest.visualEmoji}</span>
                <span>{currentQuest.title[language] || currentQuest.title.en}</span>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(`${currentQuest.title[language] || currentQuest.title.en}. ${currentQuest.situation[language] || currentQuest.situation.en}`)}
                className="p-2 rounded-xl bg-white hover:bg-purple-100 text-purple-700 shadow-xs cursor-pointer shrink-0"
                title="Read aloud"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm sm:text-base font-bold text-slate-800 leading-relaxed bg-white p-4 rounded-2xl border border-purple-100">
              {currentQuest.situation[language] || currentQuest.situation.en}
            </p>

            {/* Predefined Learning Objectives Checklist */}
            <div className="bg-white/80 p-3.5 rounded-2xl border border-purple-100 space-y-1.5">
              <div className="text-[11px] font-black uppercase tracking-wider text-purple-800 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
                <span>{ui.predefinedObjectives}:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600 font-medium">
                {currentQuest.learningObjectives.map((obj) => (
                  <div key={obj.code} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{obj.description[language] || obj.description.en}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-xs font-black text-purple-900 pt-2">
              {currentQuest.verbalPrompt[language] || currentQuest.verbalPrompt.en}
            </div>

            {/* Hero Choices */}
            <div className="grid grid-cols-1 gap-3">
              {currentQuest.choices.map((choice) => {
                const isSelected = questChoiceId === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => handleSelectQuestChoice(choice.id)}
                    className={`p-4 sm:p-5 rounded-2xl font-bold text-xs sm:text-sm text-left transition-all flex items-start gap-3.5 cursor-pointer border-2 ${
                      isSelected
                        ? choice.isSafeHeroChoice
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-300'
                          : 'bg-rose-50 border-rose-400 text-rose-950'
                        : 'bg-white hover:bg-purple-50/50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <span className="text-2xl shrink-0">{choice.emoji}</span>
                    <div className="flex-1">
                      <div className="font-black text-sm mb-1">{choice.text[language] || choice.text.en}</div>
                      {isSelected && (
                        <div className={`mt-2 p-2.5 rounded-xl text-xs font-semibold ${
                          choice.isSafeHeroChoice ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
                        }`}>
                          {choice.feedback[language] || choice.feedback.en}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => {
                if (questIndex > 0) {
                  setQuestIndex(prev => prev - 1);
                  setQuestChoiceId(null);
                }
              }}
              disabled={questIndex === 0}
              className="py-2 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1 cursor-pointer disabled:opacity-40"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous Challenge</span>
            </button>

            {questChoiceId && (
              <button
                type="button"
                onClick={handleNextQuest}
                className="py-2.5 px-6 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <span>{questIndex < SAFETY_CHALLENGE_QUESTS.length - 1 ? 'Next Challenge' : 'Complete Quest & Claim Certificate! 🎓'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ======================================================================= */}
      {/* MODAL: OFFICIAL BODY SAFETY CHAMPION CERTIFICATE                       */}
      {/* ======================================================================= */}
      <AnimatePresence>
        {showCertificateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[36px] max-w-2xl w-full p-6 sm:p-8 border-4 border-amber-400 shadow-2xl space-y-6 relative overflow-hidden text-center"
            >
              {/* Certificate Gold Ribbon Header */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 text-slate-950 flex items-center justify-center text-3xl mx-auto shadow-lg ring-4 ring-amber-200">
                🏆
              </div>

              <div>
                <div className="text-xs font-black uppercase tracking-widest text-amber-700">
                  Official Skills Achievement Certificate
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                  {ui.safetyCertificate}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mt-1">
                  {ui.certificateSubtitle}
                </p>
              </div>

              {/* Recipient Name Box */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 border-2 border-amber-300">
                <div className="text-xs font-bold text-amber-800 uppercase tracking-wider">Presented with Pride to:</div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5">{childName}</div>
                <div className="text-xs text-slate-600 mt-1">
                  Has successfully mastered all 5 Body Safety & Boundary Levels under the guidance of <strong>{buddy.name}</strong>.
                </div>
              </div>

              {/* 4 Badges of Mastery */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-black text-slate-700">
                <div className="p-2.5 rounded-xl bg-teal-50 border border-teal-200 flex flex-col items-center gap-1">
                  <span className="text-xl">🫧</span>
                  <span>Body Ownership</span>
                </div>
                <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 flex flex-col items-center gap-1">
                  <span className="text-xl">🔍</span>
                  <span>Boundary Rules</span>
                </div>
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 flex flex-col items-center gap-1">
                  <span className="text-xl">🗣️</span>
                  <span>Courage Voice</span>
                </div>
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col items-center gap-1">
                  <span className="text-xl">👨‍👩‍👧</span>
                  <span>4-Step Action</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    triggerConfetti();
                    handleSpeak(`Congratulations ${childName}! You are an official certified Body Safety Champion!`);
                  }}
                  className="py-3 px-6 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-sm flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Celebrate Champion! 🎉</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowCertificateModal(false)}
                  className="py-3 px-6 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm cursor-pointer"
                >
                  Close & Continue Learning
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
