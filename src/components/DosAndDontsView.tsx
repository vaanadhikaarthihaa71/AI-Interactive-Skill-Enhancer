import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, 
  Check, 
  X, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Star, 
  Award,
  Menu,
  RotateCcw,
  CheckCircle2,
  Lock,
  Compass
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { DoDontItem, AppLanguage, CartoonBuddy } from '../types';
import { DOS_AND_DONTS } from '../data/dosAndDonts';
import { TRANSLATIONS } from '../data/translations';
import { speakText, playGentleChime } from '../utils/audio';
import { DoDontSlideIllustration } from './DoDontSlideIllustration';

interface DosAndDontsViewProps {
  language: AppLanguage;
  buddy: CartoonBuddy;
  onRewardStar: () => void;
  onOpenBuddyPicker: () => void;
  speechRate?: number;
  onToggleMenu?: () => void;
}

export const DosAndDontsView: React.FC<DosAndDontsViewProps> = ({
  language,
  buddy,
  onRewardStar,
  onOpenBuddyPicker,
  speechRate = 0.85,
  onToggleMenu,
}) => {
  const [selectedLevelId, setSelectedLevelId] = useState<string>(DOS_AND_DONTS[0].id);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  
  // Track completed levels in state & persist in localStorage
  const [completedLevels, setCompletedLevels] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('autism_dodonts_completed_levels');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Level Quiz & Completion state
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [hasAnsweredQuiz, setHasAnsweredQuiz] = useState<boolean>(false);
  const [isLevelCompleted, setIsLevelCompleted] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Touch swipe support (Up/Down & Left/Right)
  const [touchStartY, setTouchStartY] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const t = TRANSLATIONS[language];
  const currentRule: DoDontItem = DOS_AND_DONTS.find(r => r.id === selectedLevelId) || DOS_AND_DONTS[0];
  const currentSlide = currentRule.slides[currentSlideIndex] || currentRule.slides[0];
  const totalSlides = currentRule.slides.length;
  const currentLevelIndex = DOS_AND_DONTS.findIndex(r => r.id === selectedLevelId);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('autism_dodonts_completed_levels', JSON.stringify(completedLevels));
    } catch (e) {
      console.warn('Storage sync failed:', e);
    }
  }, [completedLevels]);

  // Reset slide position when level changes
  useEffect(() => {
    setCurrentSlideIndex(0);
    setShowQuiz(false);
    setSelectedChoiceId(null);
    setHasAnsweredQuiz(false);
    setIsLevelCompleted(false);
  }, [selectedLevelId]);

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

  const handleNextSlide = () => {
    playGentleChime('click');
    setSlideDirection('next');

    if (currentSlideIndex < totalSlides - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    } else {
      // Reached the end of slides -> Show interactive practice quiz
      setShowQuiz(true);
      playGentleChime('success');
      handleSpeak(`${buddy.praisePhrase} ${t.dosAndDontsUI.practiceSafety}`);
    }
  };

  const handlePrevSlide = () => {
    if (showQuiz) {
      playGentleChime('click');
      setShowQuiz(false);
      return;
    }
    if (currentSlideIndex > 0) {
      playGentleChime('click');
      setSlideDirection('prev');
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  const handleSelectChoice = (choiceId: string, isCorrect: boolean, feedbackText: string) => {
    setSelectedChoiceId(choiceId);
    setHasAnsweredQuiz(true);

    if (isCorrect) {
      playGentleChime('success');
      onRewardStar();
      setIsLevelCompleted(true);

      // Add to completed levels
      if (!completedLevels.includes(currentRule.id)) {
        setCompletedLevels(prev => [...prev, currentRule.id]);
      }

      // Celebrate with confetti
      confetti({
        particleCount: 75,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6'],
      });

      handleSpeak(`${buddy.praisePhrase} ${feedbackText}`);
    } else {
      playGentleChime('encourage');
      handleSpeak(`${buddy.encouragePhrase} ${feedbackText}`);
    }
  };

  const handleProceedToNextLevel = () => {
    playGentleChime('success');
    const nextIdx = (currentLevelIndex + 1) % DOS_AND_DONTS.length;
    setSelectedLevelId(DOS_AND_DONTS[nextIdx].id);
    setCurrentSlideIndex(0);
    setShowQuiz(false);
    setSelectedChoiceId(null);
    setHasAnsweredQuiz(false);
    setIsLevelCompleted(false);

    // Speak welcome for next level
    const nextLevel = DOS_AND_DONTS[nextIdx];
    setTimeout(() => {
      handleSpeak(`${buddy.greetingPhrase} ${nextLevel.title[language] || nextLevel.title.en}`);
    }, 300);
  };

  const handleRestartLevel = () => {
    playGentleChime('click');
    setCurrentSlideIndex(0);
    setShowQuiz(false);
    setSelectedChoiceId(null);
    setHasAnsweredQuiz(false);
    setIsLevelCompleted(false);
  };

  // Touch Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartY(e.touches[0].clientY);
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY === null || touchStartX === null) return;
    const diffY = touchStartY - e.changedTouches[0].clientY;
    const diffX = touchStartX - e.changedTouches[0].clientX;

    // Detect significant swipe
    if (Math.abs(diffY) > 50 || Math.abs(diffX) > 50) {
      if (diffY > 50 || diffX > 50) {
        // Swipe Up or Left -> Next
        if (!showQuiz) handleNextSlide();
      } else if (diffY < -50 || diffX < -50) {
        // Swipe Down or Right -> Prev
        handlePrevSlide();
      }
    }
    setTouchStartY(null);
    setTouchStartX(null);
  };

  return (
    <div 
      className="space-y-5 select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. TOP HEADER & PROGRESS ROADMAP */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/90 backdrop-blur-xs p-4 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          {onToggleMenu && (
            <button
              type="button"
              onClick={onToggleMenu}
              className="p-2.5 rounded-2xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-800 font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all shrink-0"
              title="Open Categories Menu"
            >
              <Menu className="w-4 h-4 text-purple-600" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] uppercase tracking-widest font-extrabold text-purple-600">
                {t.categories.dosAndDonts}
              </span>
              <span className="text-xs bg-purple-100 text-purple-800 font-black px-2 py-0.5 rounded-full">
                Level {currentRule.levelNumber} of {DOS_AND_DONTS.length}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>{currentRule.title[language] || currentRule.title.en}</span>
              <span>{currentRule.iconEmoji}</span>
            </h1>
          </div>
        </div>

        {/* Companion Buddy Picker Capsule */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenBuddyPicker}
            className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 hover:border-purple-300 shadow-2xs transition-all cursor-pointer"
            title="Change Learning Companion"
          >
            <span className="text-xl">{buddy.emoji}</span>
            <div className="text-left hidden xs:block">
              <div className="text-[10px] font-bold text-slate-500">Companion</div>
              <div className="text-xs font-black text-purple-900 leading-none">{buddy.name}</div>
            </div>
          </button>
        </div>
      </div>

      {/* 2. LEVEL PROGRESSION SELECTOR (LEVEL 1 TO 6) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {DOS_AND_DONTS.map((rule, idx) => {
          const isSelected = rule.id === selectedLevelId;
          const isCompleted = completedLevels.includes(rule.id);
          const isLocked = idx > 0 && !completedLevels.includes(DOS_AND_DONTS[idx - 1].id) && !isCompleted && !isSelected;

          return (
            <button
              key={rule.id}
              onClick={() => {
                playGentleChime('click');
                setSelectedLevelId(rule.id);
              }}
              type="button"
              className={`py-2.5 px-3.5 rounded-2xl text-xs font-black whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer shrink-0 border ${
                isSelected
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/25 border-purple-500 ring-2 ring-purple-300'
                  : isCompleted
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-300 hover:bg-emerald-100'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span className="text-base">{rule.iconEmoji}</span>
              <span>Level {rule.levelNumber}</span>
              {isCompleted && (
                <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 3. MAIN INTERACTIVE SLIDE DECK / QUIZ */}
      <div className="bg-white rounded-[32px] sm:rounded-[40px] p-5 sm:p-8 shadow-xl border border-[#D1E1E6] relative overflow-hidden">
        {/* Subtle Background Level Indicator watermark */}
        <div className="absolute -right-6 -bottom-6 text-9xl font-black text-slate-50 opacity-40 select-none pointer-events-none">
          L{currentRule.levelNumber}
        </div>

        <AnimatePresence mode="wait">
          {!showQuiz ? (
            /* SLIDE MODE (DO / DON'T / COMPARE) */
            <motion.div
              key={`${currentRule.id}_slide_${currentSlideIndex}`}
              initial={{ opacity: 0, y: slideDirection === 'next' ? 20 : -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: slideDirection === 'next' ? -20 : 20 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Slide Counter & Audio Read-Aloud */}
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-black px-3 py-1 rounded-full ${currentSlide.badgeColor} shadow-2xs`}>
                    {currentSlide.badgeText[language] || currentSlide.badgeText.en}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    Slide {currentSlide.slideNumber} of {totalSlides}
                  </span>
                </div>

                {/* Listen to Slide Audio Button */}
                <button
                  type="button"
                  onClick={() => handleSpeak(`${currentSlide.title[language] || currentSlide.title.en}. ${currentSlide.shortRule[language] || currentSlide.shortRule.en}`)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer ${
                    isSpeaking 
                      ? 'bg-amber-400 text-amber-950 animate-pulse' 
                      : 'bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-200'
                  }`}
                  title="Read aloud rule"
                >
                  <Volume2 className="w-4 h-4 text-purple-600" />
                  <span>{t.dosAndDontsUI.listenSlide}</span>
                </button>
              </div>

              {/* Rich Visual Scene Illustration */}
              <div className="relative">
                <DoDontSlideIllustration
                  levelId={currentRule.id}
                  slideType={currentSlide.type}
                  illustrationKey={currentSlide.illustrationKey}
                />
              </div>

              {/* Clear, Concise Rule Card (Images > Text) */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-black text-purple-700 uppercase tracking-wider">
                    {currentSlide.visualCue}
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900">
                    {currentSlide.title[language] || currentSlide.title.en}
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                    {currentSlide.shortRule[language] || currentSlide.shortRule.en}
                  </p>
                </div>

                {/* Audio quick speak button */}
                <button
                  type="button"
                  onClick={() => handleSpeak(currentSlide.audioText[language] || currentSlide.audioText.en)}
                  className="p-3 rounded-2xl bg-white hover:bg-purple-50 border border-slate-200 text-purple-700 shadow-2xs transition-all cursor-pointer shrink-0 self-end sm:self-center"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Slide Navigation Controls */}
              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  disabled={currentSlideIndex === 0}
                  className={`py-3 px-5 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all ${
                    currentSlideIndex === 0
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed opacity-50'
                      : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 shadow-xs cursor-pointer'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.dosAndDontsUI.prevSlideBtn}</span>
                </button>

                {/* Slide dots */}
                <div className="flex items-center gap-1.5">
                  {currentRule.slides.map((s, idx) => (
                    <button
                      key={s.slideNumber}
                      onClick={() => {
                        playGentleChime('click');
                        setCurrentSlideIndex(idx);
                      }}
                      className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                        idx === currentSlideIndex 
                          ? 'w-7 bg-purple-600' 
                          : 'bg-slate-200 hover:bg-slate-300'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="py-3 px-6 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-purple-600/30 transition-all cursor-pointer active:scale-95"
                >
                  <span>
                    {currentSlideIndex < totalSlides - 1
                      ? t.dosAndDontsUI.nextSlideBtn
                      : `${t.dosAndDontsUI.practiceQuizBadge} ⭐`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ) : (
            /* INTERACTIVE PRACTICE CHALLENGE & LEVEL COMPLETION */
            <motion.div
              key={`${currentRule.id}_quiz`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Top Practice Banner */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black bg-amber-100 text-amber-900 px-3 py-1 rounded-full border border-amber-300 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>LEVEL {currentRule.levelNumber} PRACTICE CHALLENGE</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleRestartLevel}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Review Slides</span>
                </button>
              </div>

              {/* Scenario Question Box */}
              <div className="bg-gradient-to-r from-purple-50 via-indigo-50 to-purple-50 rounded-3xl p-5 sm:p-6 border border-purple-200 text-center space-y-2">
                <span className="text-3xl sm:text-4xl block">🤔✨</span>
                <h3 className="text-base sm:text-lg font-black text-slate-900 max-w-xl mx-auto">
                  {currentRule.interactiveCheck.scenario[language] || currentRule.interactiveCheck.scenario.en}
                </h3>
                <button
                  type="button"
                  onClick={() => handleSpeak(currentRule.interactiveCheck.scenario[language] || currentRule.interactiveCheck.scenario.en)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-purple-700 font-bold text-xs border border-purple-200 hover:bg-purple-100 cursor-pointer shadow-2xs"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Listen to Question</span>
                </button>
              </div>

              {/* 2 Pictorial Choices */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentRule.interactiveCheck.choices.map((choice) => {
                  const isSelected = selectedChoiceId === choice.id;
                  const isAnswered = hasAnsweredQuiz;

                  let cardStyle = 'bg-white border-slate-200 hover:border-purple-400 hover:bg-purple-50/50';
                  if (isAnswered) {
                    if (choice.isCorrect) {
                      cardStyle = 'bg-emerald-50 border-emerald-400 text-emerald-950 ring-2 ring-emerald-300 shadow-md';
                    } else if (isSelected && !choice.isCorrect) {
                      cardStyle = 'bg-rose-50 border-rose-400 text-rose-950 ring-2 ring-rose-300';
                    } else {
                      cardStyle = 'bg-slate-50 border-slate-200 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={choice.id}
                      onClick={() => handleSelectChoice(choice.id, choice.isCorrect, choice.feedback[language] || choice.feedback.en)}
                      type="button"
                      className={`p-5 rounded-3xl border-2 transition-all flex flex-col items-center text-center gap-3 cursor-pointer ${cardStyle}`}
                    >
                      <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-3xl shadow-sm">
                        {choice.emoji}
                      </div>
                      <div className="text-sm font-black leading-snug">
                        {choice.text[language] || choice.text.en}
                      </div>

                      {isAnswered && choice.isCorrect && (
                        <div className="bg-emerald-600 text-white font-black text-xs px-3 py-1 rounded-full flex items-center gap-1 shadow-xs mt-1">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>SAFE HERO CHOICE! ⭐</span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* LEVEL COMPLETION BANNER & NEXT LEVEL AUTO-PROGRESSION */}
              {isLevelCompleted && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-600 text-white p-6 rounded-3xl shadow-lg space-y-4 text-center"
                >
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-3xl">🌟</span>
                    <h4 className="text-xl sm:text-2xl font-black">
                      {t.dosAndDontsUI.levelCompleteTitle.replace('{level}', String(currentRule.levelNumber))}
                    </h4>
                    <span className="text-3xl">🌟</span>
                  </div>
                  <p className="text-sm font-bold text-emerald-100 max-w-md mx-auto">
                    {t.dosAndDontsUI.levelCompleteDesc}
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleRestartLevel}
                      className="w-full sm:w-auto py-3 px-5 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{t.dosAndDontsUI.reviewLevelAction}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleProceedToNextLevel}
                      className="w-full sm:w-auto py-3.5 px-8 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-amber-950/20 transition-all cursor-pointer active:scale-95"
                    >
                      <span>
                        {currentLevelIndex < DOS_AND_DONTS.length - 1
                          ? t.dosAndDontsUI.nextLevelAction
                          : t.dosAndDontsUI.allLevelsMastered}
                      </span>
                      <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4. CAREGIVER & PARENT ALERT FOOTER */}
      <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-4 sm:p-5 flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-2xl bg-amber-400 text-amber-950 flex items-center justify-center text-xl shrink-0 font-bold">
          👨‍👩‍👧
        </div>
        <div className="space-y-0.5 text-xs sm:text-sm">
          <span className="font-black text-amber-950 block">
            {t.dosAndDontsUI.parentAlert}
          </span>
          <p className="text-amber-900 font-medium leading-relaxed">
            {currentRule.parentAlertTip[language] || currentRule.parentAlertTip.en}
          </p>
        </div>
      </div>
    </div>
  );
};
