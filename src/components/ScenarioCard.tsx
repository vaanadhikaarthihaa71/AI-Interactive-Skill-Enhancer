import React, { useState, useEffect } from 'react';
import { 
  Volume2, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight,
  Info,
  Smile
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Scenario, SupportLevel, ChoiceOption, CartoonBuddy } from '../types';
import { CARTOON_BUDDIES } from '../data/cartoonBuddies';
import { playGentleChime, speakText, stopSpeaking } from '../utils/audio';
import { HintModal } from './HintModal';

interface ScenarioCardProps {
  scenario: Scenario;
  supportLevel: SupportLevel;
  buddy?: CartoonBuddy;
  onRecordAttempt: (isFirstTryCorrect: boolean, hintUsed: boolean, choiceId: string) => void;
  onNextScenario: () => void;
  onOpenBuddyPicker?: () => void;
  speechRate?: number;
  isAudioMuted?: boolean;
}

export const ScenarioCard: React.FC<ScenarioCardProps> = ({
  scenario,
  supportLevel,
  buddy = CARTOON_BUDDIES[0],
  onRecordAttempt,
  onNextScenario,
  onOpenBuddyPicker,
  speechRate = 0.85,
  isAudioMuted = false,
}) => {
  const [selectedChoice, setSelectedChoice] = useState<ChoiceOption | null>(null);
  const [hasAttempted, setHasAttempted] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [isHintModalOpen, setIsHintModalOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<{ type: 'success' | 'encourage'; text: string; buddyComment?: string } | null>(null);

  // Reset local state when scenario changes
  useEffect(() => {
    setSelectedChoice(null);
    setHasAttempted(false);
    setHintUsed(false);
    setIsHintModalOpen(false);
    setFeedbackMessage(null);
    stopSpeaking();
  }, [scenario.id, supportLevel]);

  // Read scenario prompt aloud with buddy voice
  const handleReadScenario = () => {
    if (isAudioMuted) return;
    setIsSpeaking(true);
    const speech = `${buddy.name} says: ${scenario.speechPrompt || scenario.situationDescription}`;
    speakText(speech, {
      rate: speechRate,
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  // Read single choice aloud
  const handleReadChoice = (choice: ChoiceOption, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAudioMuted) return;
    setIsSpeaking(true);
    speakText(choice.speechText, {
      rate: speechRate,
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  // Open Hint with Buddy
  const handleOpenHint = () => {
    setHintUsed(true);
    if (!isAudioMuted) {
      playGentleChime('hint');
      speakText(`${buddy.name}'s hint: ${scenario.level1Support.explicitGuidance || buddy.hintPhrase}`, { rate: speechRate });
    }
    setIsHintModalOpen(true);
  };

  // Select Choice
  const handleSelectChoice = (choice: ChoiceOption) => {
    setSelectedChoice(choice);

    if (choice.isCorrect) {
      if (!isAudioMuted) playGentleChime('success');
      setFeedbackMessage({
        type: 'success',
        text: choice.positiveFeedback,
        buddyComment: `${buddy.name} says: "${buddy.praisePhrase}"`
      });

      // Sensory-friendly gentle confetti
      try {
        confetti({
          particleCount: 30,
          spread: 65,
          origin: { y: 0.65 },
          colors: ['#38A169', '#4A90E2', '#ECC94B', '#9F7AEA'],
          disableForReducedMotion: true,
        });
      } catch (e) {
        // Safe fallback
      }

      onRecordAttempt(!hasAttempted, hintUsed, choice.id);

      if (!isAudioMuted) {
        speakText(`${buddy.praisePhrase} ${choice.positiveFeedback}`, { rate: speechRate });
      }
    } else {
      if (!isAudioMuted) playGentleChime('encourage');
      setHasAttempted(true);
      setFeedbackMessage({
        type: 'encourage',
        text: choice.gentleRedirection,
        buddyComment: `${buddy.name} says: "${buddy.encouragePhrase}"`
      });

      if (!isAudioMuted) {
        speakText(`${buddy.encouragePhrase} ${choice.gentleRedirection}`, { rate: speechRate });
      }
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Primary Sleek Card */}
      <div className="w-full bg-white rounded-[32px] sm:rounded-[40px] shadow-lg border border-[#D1E1E6] p-6 sm:p-10 flex flex-col items-center text-center relative overflow-hidden">
        {/* Top Left: Hint Pill / Guide */}
        {supportLevel === 1 && (
          <button
            onClick={handleOpenHint}
            className="self-start sm:absolute sm:top-6 sm:left-6 bg-[#FFF9EB] hover:bg-[#FEF3C7] text-[#B7791F] px-4 py-2 rounded-2xl border border-[#F6E05E] flex items-center gap-2 transition-all shadow-2xs mb-4 sm:mb-0 cursor-pointer"
          >
            <span className="text-xl">💡</span>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wide">
              {scenario.level1Support.explicitGuidance || 'Hint: Look for the calm choice'}
            </span>
          </button>
        )}

        {supportLevel === 2 && (
          <div className="self-start sm:absolute sm:top-6 sm:left-6 bg-[#EBF8FF] text-[#2B6CB0] px-4 py-2 rounded-2xl border border-[#BEE3F8] flex items-center gap-2 mb-4 sm:mb-0">
            <Info className="w-4 h-4 text-[#3182CE]" />
            <span className="text-xs sm:text-sm font-bold">
              {scenario.level2Support.subtleHint || 'Tip: Think of a calm, friendly step.'}
            </span>
          </div>
        )}

        {supportLevel === 3 && (
          <div className="self-start sm:absolute sm:top-6 sm:left-6 bg-[#FAF5FF] text-[#6B46C1] px-4 py-2 rounded-2xl border border-[#E9D8FD] flex items-center gap-2 mb-4 sm:mb-0">
            <span className="text-base">🌟</span>
            <span className="text-xs sm:text-sm font-bold">
              {scenario.level3Support.selfCheckPrompt || 'Independent Challenge: You can do it!'}
            </span>
          </div>
        )}

        {/* Top Right Controls: Switch Buddy & Listen Audio Button */}
        <div className="self-end sm:absolute sm:top-6 sm:right-6 flex items-center gap-2">
          {onOpenBuddyPicker && (
            <button
              onClick={onOpenBuddyPicker}
              className="py-1.5 px-3 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Change your cartoon buddy"
            >
              <span>{buddy.emoji}</span>
              <span className="hidden sm:inline">Buddy: {buddy.name}</span>
            </button>
          )}

          <button
            onClick={handleReadScenario}
            className={`cursor-pointer p-3 rounded-full transition-all border ${
              isSpeaking
                ? 'bg-[#4A90E2] text-white border-[#4A90E2] shadow-md animate-pulse'
                : 'text-[#4A90E2] hover:bg-[#F7FAFC] border-transparent hover:border-[#D1E1E6]'
            }`}
            title="Read scenario aloud"
            aria-label="Read scenario text aloud"
          >
            <Volume2 className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>
        </div>

        {/* Large Buddy Avatar & Speech Bubble Guidance Hero */}
        <div className="mt-4 sm:mt-8 mb-4 sm:mb-6 flex flex-col items-center">
          <div 
            onClick={onOpenBuddyPicker} 
            className="group relative cursor-pointer"
            title={`Your companion ${buddy.name} (${buddy.title}) - Click to switch buddy!`}
          >
            <div className="bg-gradient-to-br from-amber-50 to-orange-100 w-32 h-32 sm:w-40 sm:h-40 rounded-full flex items-center justify-center border-4 border-amber-300 shadow-md select-none transition-transform group-hover:scale-105 group-hover:rotate-3">
              <span className="text-[60px] sm:text-[75px] drop-shadow-sm">
                {buddy.emoji}
              </span>
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-[11px] font-black px-3 py-0.5 rounded-full shadow border-2 border-white flex items-center gap-1 whitespace-nowrap">
              <span>{buddy.name}</span>
              <Smile className="w-3 h-3" />
            </div>
          </div>

          {/* Buddy Speech Bubble */}
          <div className="mt-4 px-4 py-2 rounded-2xl bg-amber-50/90 border border-amber-200 text-amber-950 text-xs sm:text-sm font-semibold max-w-md flex items-center gap-2 text-center justify-center">
            <span>✨</span>
            <span>{buddy.name} is with you!</span>
          </div>
        </div>

        {/* Scenario Prompt Title & Description */}
        <p className="text-xl sm:text-2xl md:text-3xl font-medium text-[#2D3748] leading-snug mb-6 sm:mb-8 max-w-2xl px-2 sm:px-4">
          {scenario.speechPrompt || scenario.situationDescription}
        </p>

        {/* 2 Large High-Contrast Interactive Choice Buttons */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {scenario.choices.map((choice, index) => {
            const isSelected = selectedChoice?.id === choice.id;
            const isCorrect = choice.isCorrect;

            let buttonClass = "";
            if (isSelected) {
              if (isCorrect) {
                buttonClass = "bg-[#38A169] text-white ring-4 ring-[#38A169]/30 shadow-xl scale-[1.01]";
              } else {
                buttonClass = "bg-[#DD6B20] text-white shadow-xl scale-[1.01]";
              }
            } else {
              if (index === 0) {
                buttonClass = "bg-[#4A90E2] text-white shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]";
              } else {
                buttonClass = "bg-white text-[#4A90E2] border-4 border-[#4A90E2] shadow-md hover:bg-[#F0F7FF] hover:scale-[1.02] active:scale-[0.98]";
              }
            }

            return (
              <div
                key={choice.id}
                onClick={() => handleSelectChoice(choice)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectChoice(choice);
                  }
                }}
                className={`rounded-3xl py-6 sm:py-7 px-5 transition-all flex flex-col items-center justify-center gap-3 cursor-pointer text-center relative group select-none ${buttonClass}`}
              >
                {/* Audio listen mini trigger */}
                <button
                  onClick={(e) => handleReadChoice(choice, e)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-white/20 hover:bg-white/40 text-current transition-colors cursor-pointer"
                  title="Listen to option"
                  aria-label={`Listen to ${choice.text}`}
                >
                  <Volume2 className="w-4 h-4" />
                </button>

                <span className="text-4xl sm:text-5xl drop-shadow-xs">
                  {choice.visualEmoji}
                </span>
                <span className="text-base sm:text-lg md:text-xl font-bold leading-tight max-w-[280px]">
                  {choice.text}
                </span>

                {isSelected && isCorrect && (
                  <div className="absolute bottom-2 flex items-center gap-1 text-xs font-bold text-white/90">
                    <CheckCircle2 className="w-4 h-4" /> Correct Choice
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Positive / Encouraging Feedback with Cartoon Buddy Voice */}
        {feedbackMessage && (
          <div className={`mt-6 w-full p-4 sm:p-5 rounded-2xl border flex items-center gap-4 text-left animate-in fade-in duration-200 ${
            feedbackMessage.type === 'success'
              ? 'bg-[#F0FFF4] border-[#9AE6B4] text-[#22543D]'
              : 'bg-[#FFFAF0] border-[#FBD38D] text-[#7B341E]'
          }`}>
            <span className="text-3xl shrink-0">
              {feedbackMessage.type === 'success' ? buddy.emoji : '🌱'}
            </span>
            <div className="flex-1">
              {feedbackMessage.buddyComment && (
                <p className="font-extrabold text-sm sm:text-base mb-0.5">
                  {feedbackMessage.buddyComment}
                </p>
              )}
              <p className="text-xs sm:text-sm font-medium opacity-90">
                {feedbackMessage.text}
              </p>
            </div>
          </div>
        )}

        {/* Next Scenario Button */}
        {selectedChoice?.isCorrect && (
          <div className="mt-8 w-full flex justify-end">
            <button
              onClick={() => {
                if (!isAudioMuted) playGentleChime('click');
                onNextScenario();
              }}
              className="w-full sm:w-auto py-4 px-8 bg-[#38A169] hover:bg-[#2F855A] text-white font-bold rounded-2xl shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-base cursor-pointer"
            >
              <span>Next Skill Practice</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Visual Step-by-Step Hint Modal */}
      <HintModal
        isOpen={isHintModalOpen}
        onClose={() => setIsHintModalOpen(false)}
        title={scenario.level1Support.hintTitle}
        steps={scenario.level1Support.hintSteps}
        visualCueEmoji={scenario.level1Support.visualCueEmoji}
        speechRate={speechRate}
      />
    </div>
  );
};
