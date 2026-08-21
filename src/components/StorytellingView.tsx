import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Star, 
  Trophy, 
  Menu,
  RotateCcw,
  Check,
  ChevronRight,
  Smile
} from 'lucide-react';
import { StoryItem, AppLanguage, CartoonBuddy } from '../types';
import { STORIES } from '../data/stories';
import { TRANSLATIONS } from '../data/translations';
import { speakText, stopSpeaking, playGentleChime } from '../utils/audio';

interface StorytellingViewProps {
  language: AppLanguage;
  buddy: CartoonBuddy;
  onRewardStar: () => void;
  onOpenBuddyPicker: () => void;
  speechRate?: number;
  onToggleMenu?: () => void;
}

export const StorytellingView: React.FC<StorytellingViewProps> = ({
  language,
  buddy,
  onRewardStar,
  onOpenBuddyPicker,
  speechRate = 0.85,
  onToggleMenu,
}) => {
  const [selectedStoryId, setSelectedStoryId] = useState<string>(STORIES[0].id);
  const [currentSceneIdx, setCurrentSceneIdx] = useState<number>(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [hasCompletedCurrentStory, setHasCompletedCurrentStory] = useState<boolean>(false);
  const [completedStoryIds, setCompletedStoryIds] = useState<string[]>([]);
  const [isSpeakingScene, setIsSpeakingScene] = useState<boolean>(false);

  const t = TRANSLATIONS[language];

  const currentStory: StoryItem = STORIES.find(s => s.id === selectedStoryId) || STORIES[0];
  const currentScene = currentStory.scenes[currentSceneIdx] || currentStory.scenes[0];
  const isLastScene = currentSceneIdx === currentStory.scenes.length - 1;

  // Handle Speech Narration + Character Speech
  const handleReadSceneAloud = () => {
    stopSpeaking();
    setIsSpeakingScene(true);
    
    const narrationText = currentScene.narration[language] || currentScene.narration.en;
    const characterSpeech = currentScene.characterSpeech[language] || currentScene.characterSpeech.en;
    const combined = `${narrationText}. ${buddy.name} says: ${characterSpeech}`;

    speakText(combined, {
      lang: language,
      rate: speechRate,
      pitch: 1.0,
      onEnd: () => setIsSpeakingScene(false),
      onError: () => setIsSpeakingScene(false),
    });
  };

  const handleNextScene = () => {
    stopSpeaking();
    if (currentSceneIdx < currentStory.scenes.length - 1) {
      setCurrentSceneIdx(prev => prev + 1);
      playGentleChime('click');
    }
  };

  const handlePrevScene = () => {
    stopSpeaking();
    if (currentSceneIdx > 0) {
      setCurrentSceneIdx(prev => prev - 1);
      playGentleChime('click');
    }
  };

  const handleSelectChoice = (choiceId: string, isCorrect: boolean) => {
    setSelectedChoiceId(choiceId);
    stopSpeaking();

    if (isCorrect) {
      playGentleChime('success');
      if (!completedStoryIds.includes(currentStory.id)) {
        setCompletedStoryIds(prev => [...prev, currentStory.id]);
        onRewardStar();
        onRewardStar(); // 2 stars for completing a full story
      }
      setHasCompletedCurrentStory(true);
      
      const feedback = currentStory.interactiveQuestion.choices.find(c => c.id === choiceId)?.feedback[language] || '';
      speakText(feedback, { lang: language, rate: speechRate });
    } else {
      playGentleChime('click');
      const feedback = currentStory.interactiveQuestion.choices.find(c => c.id === choiceId)?.feedback[language] || '';
      speakText(feedback, { lang: language, rate: speechRate });
    }
  };

  const handleSwitchStory = (storyId: string) => {
    stopSpeaking();
    setSelectedStoryId(storyId);
    setCurrentSceneIdx(0);
    setSelectedChoiceId(null);
    setHasCompletedCurrentStory(completedStoryIds.includes(storyId));
    playGentleChime('click');
  };

  return (
    <div className="space-y-6">
      {/* Top Header Row with Category Title & Menu Button */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {onToggleMenu && (
            <button
              type="button"
              onClick={onToggleMenu}
              className="p-2.5 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 shadow-2xs text-slate-700 font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all shrink-0"
              title="Open Categories Menu"
            >
              <Menu className="w-4 h-4 text-pink-600" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-widest font-bold text-pink-600">
                {t.categories.storytelling}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-pink-100 text-pink-700 font-black text-[10px] uppercase tracking-wider">
                Duolingo Style • {completedStoryIds.length}/{STORIES.length} Done
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {t.storytellingUI.title} 📖
            </h1>
          </div>
        </div>

        {/* Companion Buddy Pill */}
        <button
          type="button"
          onClick={onOpenBuddyPicker}
          className="flex items-center gap-2 py-1.5 px-3 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-pink-300 transition-all cursor-pointer"
        >
          <span className="text-xl">{buddy.emoji}</span>
          <div className="text-left hidden sm:block">
            <div className="text-[10px] uppercase font-bold text-slate-400">Story Narrator</div>
            <div className="text-xs font-black text-slate-800">{buddy.name}</div>
          </div>
        </button>
      </div>

      {/* Duolingo-Style Story Roadmap / Selector Cards */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2 text-xs font-black text-slate-700 uppercase tracking-wider">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span>{t.storytellingUI.duolingoTree}</span>
          </div>
          <span className="text-xs font-bold text-slate-500">
            {STORIES.length} Interactive Stories
          </span>
        </div>

        {/* Story Horizontal Scroll Grid */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-1 scrollbar-none">
          {STORIES.map((story, idx) => {
            const isSelected = story.id === selectedStoryId;
            const isCompleted = completedStoryIds.includes(story.id);

            return (
              <button
                key={story.id}
                type="button"
                onClick={() => handleSwitchStory(story.id)}
                className={`group relative shrink-0 p-3 sm:p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between w-48 sm:w-56 h-32 ${
                  isSelected
                    ? 'border-pink-500 bg-pink-50/70 shadow-md shadow-pink-500/10 scale-102'
                    : isCompleted
                    ? 'border-emerald-300 bg-emerald-50/40 hover:border-emerald-400'
                    : 'border-slate-200 bg-white hover:border-pink-200 hover:bg-slate-50'
                }`}
              >
                {/* Top Badge Row */}
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-1.5">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-2xl">{story.coverEmoji}</span>
                  </div>

                  {isCompleted ? (
                    <span className="p-1 rounded-full bg-emerald-500 text-white shadow-2xs">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  ) : (
                    <span className="text-[10px] font-black text-slate-400 uppercase">
                      {story.scenes.length} Scenes
                    </span>
                  )}
                </div>

                {/* Story Title */}
                <div>
                  <h4 className="text-xs sm:text-sm font-black text-slate-900 line-clamp-2 leading-tight">
                    {story.title[language] || story.title.en}
                  </h4>
                </div>

                {/* Bottom Status */}
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                  <span className={isSelected ? 'text-pink-600 font-black' : ''}>
                    {isSelected ? 'Reading Now' : isCompleted ? '⭐ Completed' : 'Tap to Read'}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Storybook Stage */}
      <div className="bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 border border-slate-200 shadow-lg space-y-6">
        {/* Story Title & Scene Progress Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-pink-100 text-pink-700 font-bold text-xs uppercase tracking-wider">
                Story #{currentStory.storyNumber}
              </span>
              <span className="text-xs text-slate-500 font-bold">
                {t.storytellingUI.sceneLabel} {currentSceneIdx + 1} of {currentStory.scenes.length}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              {currentStory.title[language] || currentStory.title.en}
            </h2>
          </div>

          {/* Speak Scene Audio Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReadSceneAloud}
              className={`py-2.5 px-4 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all shadow-xs cursor-pointer ${
                isSpeakingScene
                  ? 'bg-amber-500 text-white animate-pulse'
                  : 'bg-pink-600 hover:bg-pink-700 text-white shadow-pink-600/20'
              }`}
            >
              <Volume2 className="w-4 h-4" />
              <span>{isSpeakingScene ? 'Speaking...' : t.actions.listen}</span>
            </button>
          </div>
        </div>

        {/* Scene Progress Dots */}
        <div className="flex items-center gap-2 w-full">
          {currentStory.scenes.map((_, sIdx) => (
            <button
              key={sIdx}
              type="button"
              onClick={() => {
                stopSpeaking();
                setCurrentSceneIdx(sIdx);
              }}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                sIdx === currentSceneIdx
                  ? 'w-10 bg-pink-600'
                  : sIdx < currentSceneIdx
                  ? 'w-6 bg-emerald-500'
                  : 'w-4 bg-slate-200 hover:bg-slate-300'
              }`}
              title={`Go to scene ${sIdx + 1}`}
            />
          ))}
        </div>

        {/* Main Scene Display Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentStory.id}_${currentSceneIdx}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className={`rounded-3xl p-6 sm:p-8 border-2 transition-all ${currentScene.sceneBgColor}`}
          >
            {/* Visual Staging Center */}
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
              {/* Large Visual Picture Frame */}
              <div className="w-full md:w-5/12 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center space-y-3">
                <div className="text-6xl sm:text-7xl py-2 drop-shadow-sm transform hover:scale-105 transition-transform select-none">
                  {currentScene.visualEmoji}
                </div>
                
                {/* Visual Tags */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
                  {currentScene.visualTags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-bold"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-slate-500 font-medium italic">
                  {currentScene.actionPrompt[language] || currentScene.actionPrompt.en}
                </p>
              </div>

              {/* Story Scene Dialogue & Narration */}
              <div className="w-full md:w-7/12 space-y-4">
                {/* Scene Headline */}
                <div>
                  <span className="text-[11px] uppercase font-black tracking-wider text-pink-700 bg-pink-100/80 px-2.5 py-1 rounded-lg">
                    {currentScene.title[language] || currentScene.title.en}
                  </span>
                </div>

                {/* Narration Paragraph */}
                <div className="bg-white/80 backdrop-blur-xs p-4 rounded-2xl border border-white/60 shadow-2xs">
                  <p className="text-base sm:text-lg font-bold text-slate-800 leading-relaxed">
                    {currentScene.narration[language] || currentScene.narration.en}
                  </p>
                </div>

                {/* Character Dialogue Balloon */}
                <div className="relative bg-white p-4 sm:p-5 rounded-2xl border-2 border-pink-300 shadow-xs flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-xl shrink-0">
                    {buddy.emoji}
                  </div>
                  <div>
                    <div className="text-[11px] font-black text-pink-700 uppercase tracking-wider">
                      {buddy.name} {t.storytellingUI.characterSpeaking}
                    </div>
                    <p className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
                      "{currentScene.characterSpeech[language] || currentScene.characterSpeech.en}"
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Scene Navigation Buttons */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handlePrevScene}
            disabled={currentSceneIdx === 0}
            className={`py-2.5 px-4 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer ${
              currentSceneIdx === 0
                ? 'opacity-40 cursor-not-allowed bg-slate-100 text-slate-400'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.storytellingUI.previousScene}</span>
          </button>

          {!isLastScene ? (
            <button
              type="button"
              onClick={handleNextScene}
              className="py-3 px-6 rounded-2xl bg-pink-600 hover:bg-pink-700 text-white font-black text-sm flex items-center gap-2 shadow-md shadow-pink-600/20 cursor-pointer transition-all"
            >
              <span>{t.storytellingUI.nextScene}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs font-black text-emerald-700 bg-emerald-100 px-3 py-2 rounded-2xl">
              <CheckCircle2 className="w-4 h-4" />
              <span>Final Scene Reached! Answer Below 👇</span>
            </div>
          )}
        </div>

        {/* Real-Life Moral Lesson Box */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
          <span className="text-2xl">💡</span>
          <div>
            <div className="text-xs font-black text-amber-900 uppercase tracking-wider">
              {t.storytellingUI.moralLesson}
            </div>
            <p className="text-sm font-bold text-amber-950 mt-0.5">
              {currentStory.moralLesson[language] || currentStory.moralLesson.en}
            </p>
          </div>
        </div>

        {/* Interactive Comprehension Question (Duolingo-Style) */}
        <div className="border-t border-slate-100 pt-6 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-pink-600 text-white text-xs font-black flex items-center justify-center">
              ?
            </span>
            <h3 className="text-base sm:text-lg font-black text-slate-900">
              {t.storytellingUI.reflectionQuestion}
            </h3>
          </div>

          <p className="text-sm sm:text-base font-bold text-slate-700">
            {currentStory.interactiveQuestion.question[language] || currentStory.interactiveQuestion.question.en}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            {currentStory.interactiveQuestion.choices.map((choice) => {
              const isSelected = selectedChoiceId === choice.id;
              const isCorrect = choice.isCorrect;

              return (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => handleSelectChoice(choice.id, isCorrect)}
                  className={`p-4 rounded-2xl border-2 text-left font-bold transition-all flex items-center gap-3.5 cursor-pointer ${
                    isSelected
                      ? isCorrect
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-md'
                        : 'border-red-400 bg-red-50 text-red-900'
                      : 'border-slate-200 bg-white hover:border-pink-300 hover:bg-pink-50/50 text-slate-800'
                  }`}
                >
                  <span className="text-3xl shrink-0">{choice.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs sm:text-sm font-black leading-snug">
                      {choice.text[language] || choice.text.en}
                    </div>
                    {isSelected && (
                      <div className={`text-[11px] font-bold mt-1 ${isCorrect ? 'text-emerald-700' : 'text-red-700'}`}>
                        {choice.feedback[language] || choice.feedback.en}
                      </div>
                    )}
                  </div>

                  {isSelected && (
                    <div className="shrink-0">
                      {isCorrect ? (
                        <span className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
                          <Check className="w-4 h-4" />
                        </span>
                      ) : (
                        <span className="w-7 h-7 rounded-full bg-red-400 text-white flex items-center justify-center shadow-xs">
                          ✕
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Story Completion Celebration Toast */}
          {hasCompletedCurrentStory && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-r from-pink-500 to-amber-500 text-white p-4 sm:p-5 rounded-2xl shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">🎉</span>
                <div>
                  <div className="font-black text-sm sm:text-base">
                    {t.storytellingUI.storyComplete}
                  </div>
                  <div className="text-xs text-pink-100 font-medium">
                    You have mastered real-life skills through {currentStory.title[language] || currentStory.title.en}!
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (STORIES.findIndex(s => s.id === currentStory.id) + 1) % STORIES.length;
                    handleSwitchStory(STORIES[nextIdx].id);
                  }}
                  className="py-2 px-4 rounded-xl bg-white text-slate-900 font-black text-xs hover:bg-pink-50 transition-all shadow-xs cursor-pointer"
                >
                  Next Story ➡️
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
