import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, 
  CheckCircle, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Star, 
  Award,
  Menu,
  Layers,
  LayoutGrid,
  RotateCcw,
  Lightbulb,
  Check
} from 'lucide-react';
import { DailyTaskItem, AppLanguage, CartoonBuddy } from '../types';
import { DAILY_TASKS } from '../data/dailyTasks';
import { TRANSLATIONS } from '../data/translations';
import { speakText, playGentleChime } from '../utils/audio';
import { DailyTaskStepIllustration } from './DailyTaskStepIllustration';

interface DailyTasksViewProps {
  language: AppLanguage;
  buddy: CartoonBuddy;
  onRewardStar: () => void;
  onOpenBuddyPicker: () => void;
  speechRate?: number;
  onToggleMenu?: () => void;
}

export const DailyTasksView: React.FC<DailyTasksViewProps> = ({
  language,
  buddy,
  onRewardStar,
  onOpenBuddyPicker,
  speechRate = 0.85,
  onToggleMenu,
}) => {
  const [selectedTaskId, setSelectedTaskId] = useState<string>(DAILY_TASKS[0].id);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'slides' | 'overview'>('slides');
  const [slideDirection, setSlideDirection] = useState<'up' | 'down' | 'next' | 'prev'>('next');
  const [completedSteps, setCompletedSteps] = useState<Record<string, number[]>>({});
  
  // Interactive quiz state
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Touch swipe detection for vertical & horizontal swiping
  const [touchStartY, setTouchStartY] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const t = TRANSLATIONS[language];
  const currentTask: DailyTaskItem = DAILY_TASKS.find(item => item.id === selectedTaskId) || DAILY_TASKS[0];
  const totalSteps = currentTask.steps.length;
  const currentStep = currentTask.steps[currentSlideIndex] || currentTask.steps[0];

  // Reset slide index when task changes
  useEffect(() => {
    setCurrentSlideIndex(0);
    setShowQuiz(false);
    setSelectedChoiceId(null);
    setHasAnswered(false);
  }, [selectedTaskId]);

  const handleSpeakText = (text: string) => {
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
    setSlideDirection('up');
    
    // Mark current step as completed
    setCompletedSteps(prev => {
      const currentList = prev[currentTask.id] || [];
      if (!currentList.includes(currentSlideIndex)) {
        return { ...prev, [currentTask.id]: [...currentList, currentSlideIndex] };
      }
      return prev;
    });

    if (currentSlideIndex < totalSteps - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    } else {
      // Reached the end of slides -> show quiz
      setShowQuiz(true);
      playGentleChime('success');
      handleSpeakText(`${buddy.praisePhrase} ${t.dailyTasksUI.mastered}`);
    }
  };

  const handlePrevSlide = () => {
    if (currentSlideIndex > 0) {
      playGentleChime('click');
      setSlideDirection('down');
      setShowQuiz(false);
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  const handleSelectChoice = (choiceId: string, isCorrect: boolean, feedbackText: string) => {
    setSelectedChoiceId(choiceId);
    setHasAnswered(true);

    if (isCorrect) {
      playGentleChime('success');
      onRewardStar();
      handleSpeakText(`${buddy.praisePhrase} ${feedbackText}`);
    } else {
      playGentleChime('encourage');
      handleSpeakText(`${buddy.encouragePhrase} ${feedbackText}`);
    }
  };

  const handleNextTask = () => {
    playGentleChime('click');
    const idx = DAILY_TASKS.findIndex(item => item.id === selectedTaskId);
    const nextIdx = (idx + 1) % DAILY_TASKS.length;
    setSelectedTaskId(DAILY_TASKS[nextIdx].id);
    setCurrentSlideIndex(0);
    setShowQuiz(false);
    setSelectedChoiceId(null);
    setHasAnswered(false);
  };

  // Touch handlers for swipe gesture (Up/Down or Left/Right)
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartY(e.touches[0].clientY);
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY === null || touchStartX === null) return;
    const touchEndY = e.changedTouches[0].clientY;
    const touchEndX = e.changedTouches[0].clientX;
    const diffY = touchStartY - touchEndY;
    const diffX = touchStartX - touchEndX;

    // Prioritize swipe direction based on greatest distance (minimum 40px threshold)
    if (Math.abs(diffY) > Math.abs(diffX) && Math.abs(diffY) > 40) {
      if (diffY > 0) {
        // Swiped UP -> Next slide
        handleNextSlide();
      } else {
        // Swiped DOWN -> Previous slide
        handlePrevSlide();
      }
    } else if (Math.abs(diffX) > 40) {
      if (diffX > 0) {
        // Swiped LEFT -> Next slide
        handleNextSlide();
      } else {
        // Swiped RIGHT -> Previous slide
        handlePrevSlide();
      }
    }

    setTouchStartY(null);
    setTouchStartX(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Header Row with Category Title & Menu Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {onToggleMenu && (
            <button
              type="button"
              onClick={onToggleMenu}
              className="p-2.5 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 shadow-2xs text-slate-700 font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all shrink-0"
              title="Open Categories Menu"
            >
              <Menu className="w-4 h-4 text-teal-600" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          )}
          <div>
            <span className="text-xs uppercase tracking-widest font-bold text-teal-600">
              {t.categories.dailyTasks}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>{t.categories.dailyTasks}</span>
              <span className="text-2xl">🧼</span>
            </h1>
          </div>
        </div>

        {/* View Mode Toggle: Slide Mode vs Overview Grid */}
        <div className="flex items-center gap-2 self-start sm:self-auto bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          <button
            type="button"
            onClick={() => {
              playGentleChime('click');
              setViewMode('slides');
            }}
            className={`px-3 py-1.5 rounded-xl font-black text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'slides'
                ? 'bg-white text-teal-800 shadow-xs ring-1 ring-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-teal-600" />
            <span>{t.dailyTasksUI.slideDeckMode}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playGentleChime('click');
              setViewMode('overview');
            }}
            className={`px-3 py-1.5 rounded-xl font-black text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'overview'
                ? 'bg-white text-teal-800 shadow-xs ring-1 ring-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5 text-teal-600" />
            <span>{t.dailyTasksUI.overviewMode}</span>
          </button>
        </div>
      </div>

      {/* Task Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {DAILY_TASKS.map((task) => {
          const isSelected = task.id === selectedTaskId;
          return (
            <button
              key={task.id}
              onClick={() => {
                playGentleChime('click');
                setSelectedTaskId(task.id);
              }}
              type="button"
              className={`py-2.5 px-4 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
                isSelected
                  ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20 scale-102 ring-2 ring-teal-300'
                  : 'bg-white text-slate-700 hover:bg-teal-50 border border-slate-200'
              }`}
            >
              <span className="text-base">{task.iconEmoji}</span>
              <span>{task.title[language] || task.title.en}</span>
            </button>
          );
        })}
      </div>

      {/* MAIN CONTAINER */}
      <div className="bg-white rounded-[32px] sm:rounded-[40px] p-5 sm:p-8 shadow-xl border border-[#D1E1E6] space-y-6">
        {/* Task Header & Buddy Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-teal-50 border-2 border-teal-200 flex items-center justify-center text-3xl shrink-0 shadow-inner">
              {currentTask.iconEmoji}
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                {currentTask.title[language] || currentTask.title.en}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                {currentTask.description[language] || currentTask.description.en}
              </p>
            </div>
          </div>

          {/* Guide Buddy Pill */}
          <button
            onClick={onOpenBuddyPicker}
            className="flex items-center gap-2.5 bg-amber-50 hover:bg-amber-100 p-2.5 rounded-2xl border border-amber-200 transition-all cursor-pointer self-start sm:self-auto"
            title="Click to change your buddy"
          >
            <span className="text-2xl">{buddy.emoji}</span>
            <div className="text-left">
              <div className="text-[10px] uppercase font-bold text-amber-700">Guide Buddy</div>
              <div className="text-xs font-black text-slate-800">{buddy.name}</div>
            </div>
          </button>
        </div>

        {/* ══════════════════════════════════════════════════════════════════════
            MODE A: SLIDE DECK (ONE-BY-ONE SLIDE VIEW WITH SWIPE & IMAGERY)
            ══════════════════════════════════════════════════════════════════════ */}
        {viewMode === 'slides' && !showQuiz && (
          <div 
            className="space-y-6 select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Step Progress Indicators & Slide Counter */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase text-teal-800 bg-teal-100 px-3 py-1 rounded-xl">
                  {t.dailyTasksUI.stepOfTotal
                    .replace('{current}', String(currentSlideIndex + 1))
                    .replace('{total}', String(totalSteps))}
                </span>
                <span className="text-xs font-bold text-slate-500 hidden md:inline">
                  • {t.dailyTasksUI.swipeUpForNext}
                </span>
              </div>

              {/* Clickable Step Indicator Dots */}
              <div className="flex items-center gap-2">
                {currentTask.steps.map((step, idx) => {
                  const isCurrent = idx === currentSlideIndex;
                  const isDone = (completedSteps[currentTask.id] || []).includes(idx);
                  return (
                    <button
                      key={step.stepNumber}
                      type="button"
                      onClick={() => {
                        playGentleChime('click');
                        setSlideDirection(idx > currentSlideIndex ? 'up' : 'down');
                        setCurrentSlideIndex(idx);
                      }}
                      className={`h-9 px-3 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                        isCurrent
                          ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30 scale-105 ring-2 ring-teal-300'
                          : isDone
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                      }`}
                      title={`Go to Step ${idx + 1}`}
                    >
                      {isDone ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : null}
                      <span>Step {idx + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* THE ACTIVE SLIDE CARD WITH ANIMATION */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedTaskId}-${currentSlideIndex}`}
                initial={{ 
                  opacity: 0, 
                  y: slideDirection === 'up' ? 40 : -40 
                }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ 
                  opacity: 0, 
                  y: slideDirection === 'up' ? -40 : 40 
                }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="bg-white rounded-3xl border-2 border-teal-200/80 p-5 sm:p-7 shadow-lg space-y-6 relative overflow-hidden"
              >
                {/* Visual Action Scene Illustration */}
                <div className="relative">
                  <DailyTaskStepIllustration 
                    taskId={currentTask.id}
                    stepNumber={currentStep.stepNumber}
                  />

                  {/* Audio Listen Button on Top Right */}
                  <button
                    type="button"
                    onClick={() => handleSpeakText(`${currentStep.title[language] || currentStep.title.en}. ${currentStep.instruction[language] || currentStep.instruction.en}`)}
                    className="absolute top-3 right-3 py-2 px-3.5 rounded-2xl bg-white/95 hover:bg-teal-50 text-teal-800 border-2 border-teal-300 shadow-md font-black text-xs flex items-center gap-1.5 transition-all cursor-pointer z-20 hover:scale-105 active:scale-95"
                    title="Listen to this step"
                  >
                    <Volume2 className="w-4 h-4 text-teal-600 animate-pulse" />
                    <span>{t.dailyTasksUI.listenStep}</span>
                  </button>
                </div>

                {/* Step Text & Instruction */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-teal-600 text-white font-black text-lg flex items-center justify-center shadow-md">
                      {currentStep.stepNumber}
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                        {currentStep.title[language] || currentStep.title.en}
                      </h3>
                      <span className="text-xs font-bold text-teal-700">
                        {currentTask.title[language] || currentTask.title.en} • {t.dailyTasksUI.stepByStep}
                      </span>
                    </div>
                  </div>

                  <p className="text-base sm:text-lg font-bold text-slate-700 bg-teal-50/50 p-4 rounded-2xl border border-teal-100 leading-relaxed">
                    {currentStep.instruction[language] || currentStep.instruction.en}
                  </p>

                  {/* Calming Tip Card */}
                  <div className="flex items-start gap-3 bg-amber-50/80 p-3.5 rounded-2xl border border-amber-200 text-amber-950">
                    <div className="p-1.5 rounded-xl bg-amber-200 text-amber-900 shrink-0">
                      <Lightbulb className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-black uppercase tracking-wider text-amber-800">
                        {t.dailyTasksUI.calmTip}
                      </div>
                      <p className="text-xs sm:text-sm font-semibold mt-0.5">
                        {currentStep.tip[language] || currentStep.tip.en}
                      </p>
                    </div>
                  </div>
                </div>

                {/* SLIDE NAVIGATION CONTROLS (BIG, ACCESSIBLE BUTTONS) */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    disabled={currentSlideIndex === 0}
                    className={`w-full sm:w-auto py-3.5 px-6 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      currentSlideIndex === 0
                        ? 'opacity-40 bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 active:scale-98 shadow-xs'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{t.dailyTasksUI.previousSlide}</span>
                  </button>

                  <div className="text-xs font-bold text-slate-400 text-center">
                    💡 Swipe Up / Down or click Next
                  </div>

                  <button
                    type="button"
                    onClick={handleNextSlide}
                    className="w-full sm:w-auto py-3.5 px-8 rounded-2xl font-black text-sm bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-lg shadow-teal-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-98"
                  >
                    <span>
                      {currentSlideIndex === totalSteps - 1
                        ? t.dailyTasksUI.takeStarQuiz
                        : t.dailyTasksUI.nextSlide}
                    </span>
                    {currentSlideIndex === totalSteps - 1 ? (
                      <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════════
            MODE B: OVERVIEW GRID (SHOWING ALL STEPS AT ONCE FOR CAREGIVERS/KIDS)
            ══════════════════════════════════════════════════════════════════════ */}
        {viewMode === 'overview' && !showQuiz && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs sm:text-sm uppercase tracking-wider font-extrabold text-teal-800 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-teal-600" />
                <span>{t.dailyTasksUI.stepByStep}</span>
              </h3>
              <span className="text-xs font-bold text-slate-400">
                {currentTask.steps.length} Steps
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentTask.steps.map((step, idx) => (
                <div
                  key={step.stepNumber}
                  className="bg-slate-50 hover:bg-teal-50/50 p-4 rounded-3xl border border-slate-200 transition-all space-y-3 relative group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-teal-600 text-white font-black text-sm flex items-center justify-center shadow-xs">
                        {step.stepNumber}
                      </div>
                      <span className="text-sm font-black text-slate-800">
                        {step.title[language] || step.title.en}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSpeakText(`${step.title[language] || step.title.en}. ${step.instruction[language] || step.instruction.en}`)}
                      className="p-1.5 rounded-lg bg-white hover:bg-teal-100 text-slate-600 hover:text-teal-700 transition-all cursor-pointer shadow-2xs"
                      title="Read step aloud"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    {step.instruction[language] || step.instruction.en}
                  </p>

                  <div className="text-[11px] text-teal-700 font-semibold bg-teal-100/60 px-2.5 py-1 rounded-xl inline-block">
                    💡 {step.tip[language] || step.tip.en}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      playGentleChime('click');
                      setCurrentSlideIndex(idx);
                      setViewMode('slides');
                    }}
                    className="w-full py-2 rounded-xl bg-white hover:bg-teal-600 hover:text-white text-teal-700 font-black text-xs border border-teal-200 transition-all cursor-pointer"
                  >
                    Open in Slide View ➡️
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => {
                  playGentleChime('click');
                  setShowQuiz(true);
                }}
                className="py-3 px-6 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-black text-sm inline-flex items-center gap-2 shadow-md cursor-pointer"
              >
                <span>{t.dailyTasksUI.takeStarQuiz}</span>
                <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
              </button>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════════
            STAR QUIZ / INTERACTIVE QUESTION (AFTER COMPLETING SLIDES)
            ══════════════════════════════════════════════════════════════════════ */}
        {showQuiz && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-teal-500/10 via-emerald-500/5 to-teal-500/10 p-5 sm:p-7 rounded-3xl border-2 border-teal-300 space-y-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-teal-900 font-black text-sm sm:text-base">
                <Award className="w-5 h-5 text-teal-600" />
                <span>{t.dailyTasksUI.practiceQuestion}:</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  playGentleChime('click');
                  setShowQuiz(false);
                  setCurrentSlideIndex(0);
                }}
                className="text-xs font-bold text-teal-700 hover:text-teal-900 bg-white/80 px-3 py-1 rounded-xl border border-teal-200 cursor-pointer flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.dailyTasksUI.firstSlide}</span>
              </button>
            </div>

            <p className="text-base sm:text-lg font-bold text-slate-800">
              {currentTask.interactivePractice.question[language] || currentTask.interactivePractice.question.en}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentTask.interactivePractice.choices.map((choice) => {
                const isSelected = selectedChoiceId === choice.id;
                let choiceStyle = 'bg-white hover:bg-slate-50 border-2 border-slate-200 text-slate-800';

                if (hasAnswered) {
                  if (choice.isCorrect) {
                    choiceStyle = 'bg-emerald-50 border-2 border-emerald-500 text-emerald-950 ring-2 ring-emerald-300';
                  } else if (isSelected && !choice.isCorrect) {
                    choiceStyle = 'bg-rose-50 border-2 border-rose-400 text-rose-950';
                  }
                }

                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => handleSelectChoice(choice.id, choice.isCorrect, choice.feedback[language] || choice.feedback.en)}
                    className={`p-4 rounded-2xl font-bold text-xs sm:text-sm text-left transition-all flex items-center gap-3 cursor-pointer ${choiceStyle}`}
                  >
                    <span className="text-2xl shrink-0">{choice.emoji}</span>
                    <span className="flex-1">{choice.text[language] || choice.text.en}</span>
                    {hasAnswered && choice.isCorrect && (
                      <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback & Buddy Encouragement */}
            {hasAnswered && (
              <div className="p-4 rounded-2xl bg-white border border-teal-200 flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{buddy.emoji}</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-800">
                    {selectedChoiceId && currentTask.interactivePractice.choices.find(c => c.id === selectedChoiceId)?.isCorrect
                      ? `${buddy.praisePhrase} ${currentTask.interactivePractice.choices.find(c => c.id === selectedChoiceId)?.feedback[language] || ''}`
                      : `${buddy.encouragePhrase} ${currentTask.interactivePractice.choices.find(c => c.id === selectedChoiceId)?.feedback[language] || ''}`}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playGentleChime('click');
                      setShowQuiz(false);
                      setCurrentSlideIndex(0);
                    }}
                    className="py-2 px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs cursor-pointer"
                  >
                    Review Slides
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTask}
                    className="py-2 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-black text-xs flex items-center gap-1.5 shadow-xs cursor-pointer shrink-0"
                  >
                    <span>{t.actions.next}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};
