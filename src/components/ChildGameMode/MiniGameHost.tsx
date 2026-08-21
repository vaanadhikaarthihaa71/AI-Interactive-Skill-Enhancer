import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  ArrowLeft, 
  RotateCcw, 
  Sparkles, 
  Star, 
  Trophy, 
  ArrowRight, 
  Volume2, 
  VolumeX,
  Smile,
  CheckCircle2
} from 'lucide-react';
import { GameLevelMeta, AppLanguage, CartoonBuddy } from '../../types';
import { playGameSound } from '../../utils/audio';

// Level Scenes
import { BrushTeethScene } from './LevelScenes/BrushTeethScene';
import { WashHandsScene } from './LevelScenes/WashHandsScene';
import { BathingScene } from './LevelScenes/BathingScene';
import { GetDressedScene } from './LevelScenes/GetDressedScene';
import { EatProperlyScene } from './LevelScenes/EatProperlyScene';
import { PlateInSinkScene } from './LevelScenes/PlateInSinkScene';
import { CleanUpScene } from './LevelScenes/CleanUpScene';
import { PackBagScene } from './LevelScenes/PackBagScene';
import { WaterPlantsScene } from './LevelScenes/WaterPlantsScene';

interface MiniGameHostProps {
  level: GameLevelMeta;
  buddy: CartoonBuddy;
  language: AppLanguage;
  onBackToMap: () => void;
  onCompleteLevel: (levelId: string, starsEarned: number, xpEarned: number) => void;
  onNextLevel?: () => void;
  hasNextLevel: boolean;
}

export const MiniGameHost: React.FC<MiniGameHostProps> = ({
  level,
  buddy,
  language,
  onBackToMap,
  onCompleteLevel,
  onNextLevel,
  hasNextLevel,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [key, setKey] = useState(0); // For resetting mini-game state

  const handleStepComplete = (stepIndex: number) => {
    setCurrentStep(stepIndex + 1);
  };

  const handleLevelComplete = () => {
    setIsCompleted(true);
    playGameSound('win');

    // Confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#48BB78', '#4299E1', '#ECC94B', '#ED64A6', '#9F7AEA'],
      });
    } catch {}

    onCompleteLevel(level.id, 3, level.xpReward);
  };

  const handleReplay = () => {
    setIsCompleted(false);
    setCurrentStep(0);
    setKey(prev => prev + 1);
  };

  const titleText = level.title[language] || level.title.en;
  const subtitleText = level.subtitle[language] || level.subtitle.en;
  const completionText = level.completionTitle[language] || level.completionTitle.en;

  const renderScene = () => {
    const sceneKey = `scene_${level.id}_${key}`;
    const props = {
      onStepComplete: handleStepComplete,
      onLevelComplete: handleLevelComplete,
      currentStep,
    };

    switch (level.id) {
      case 'level_1_brush_teeth':
        return <BrushTeethScene key={sceneKey} {...props} />;
      case 'level_2_wash_hands':
        return <WashHandsScene key={sceneKey} {...props} />;
      case 'level_3_bathing':
        return <BathingScene key={sceneKey} {...props} />;
      case 'level_4_get_dressed':
        return <GetDressedScene key={sceneKey} {...props} />;
      case 'level_5_eat_properly':
        return <EatProperlyScene key={sceneKey} {...props} />;
      case 'level_6_plate_sink':
        return <PlateInSinkScene key={sceneKey} {...props} />;
      case 'level_7_clean_up':
        return <CleanUpScene key={sceneKey} {...props} />;
      case 'level_8_pack_bag':
        return <PackBagScene key={sceneKey} {...props} />;
      case 'level_9_water_plants':
        return <WaterPlantsScene key={sceneKey} {...props} />;
      default:
        return <BrushTeethScene key={sceneKey} {...props} />;
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center select-none py-2 px-2 sm:px-4 text-[#29324D]">
      {/* Top Navigation Bar */}
      <div className="w-full flex items-center justify-between gap-2 mb-3 sm:mb-4">
        {/* Back to Map Button */}
        <button
          type="button"
          onClick={onBackToMap}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border-2 border-[#D9DCE5] shadow-xs hover:border-[#5B5FEF] active:scale-95 transition-all text-[#29324D] font-bold text-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#5B5FEF]" />
          <span className="hidden sm:inline">Map</span>
        </button>

        {/* Level Header Pill */}
        <div className="flex items-center gap-2 sm:gap-3 px-4 py-2 rounded-2xl bg-white border-2 border-[#5B5FEF]/30 shadow-xs">
          <span className="text-2xl">{level.iconEmoji}</span>
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#5B5FEF]">
              Level {level.levelNumber}
            </span>
            <span className="text-sm sm:text-base font-black text-[#29324D] leading-tight">
              {titleText}
            </span>
          </div>
        </div>

        {/* Reset / Replay Button */}
        <button
          type="button"
          onClick={handleReplay}
          title="Restart Level"
          className="p-2.5 rounded-2xl bg-white border-2 border-[#D9DCE5] shadow-xs hover:border-[#5B5FEF] active:scale-95 transition-all text-[#747B91] hover:text-[#5B5FEF] cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Level Interactive Scene */}
      <div className="w-full relative">
        {renderScene()}
      </div>

      {/* Completion Modal Celebration */}
      <AnimatePresence>
        {isCompleted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#29324D]/60 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              className="w-full max-w-md bg-white rounded-[36px] sm:rounded-[44px] p-6 sm:p-8 border-2 border-[#5FC9A5] shadow-xl flex flex-col items-center text-center relative overflow-hidden"
            >
              {/* Confetti / Badge Glow */}
              <div className="w-24 h-24 rounded-3xl bg-[#EDFAF4] border-2 border-[#5FC9A5] flex items-center justify-center text-5xl mb-4 shadow-inner animate-bounce">
                {level.iconEmoji}
              </div>

              {/* Title */}
              <span className="text-xs font-black uppercase tracking-widest text-[#57B894] mb-1">
                Level {level.levelNumber} Complete!
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#29324D] mb-2">
                {completionText}
              </h2>

              {/* 3 Golden Stars */}
              <div className="flex gap-2 sm:gap-3 my-4">
                {[1, 2, 3].map((s) => (
                  <motion.div
                    key={s}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.15 * s, type: 'spring' }}
                    className="w-12 h-12 rounded-2xl bg-[#FFD866] border-2 border-[#FFB86B] text-white flex items-center justify-center text-2xl shadow-xs"
                  >
                    ⭐
                  </motion.div>
                ))}
              </div>

              {/* Rewards Box */}
              <div className="w-full bg-[#EDFAF4] rounded-2xl p-3.5 border border-[#5FC9A5]/30 flex items-center justify-around mb-6 text-[#29324D]">
                <div className="flex items-center gap-1.5 font-black text-sm">
                  <Trophy className="w-5 h-5 text-[#57B894]" />
                  <span>{level.badgeName}</span>
                </div>
                <div className="flex items-center gap-1 font-black text-[#5B5FEF] text-sm">
                  <Sparkles className="w-4 h-4 text-[#5B5FEF]" />
                  <span>+{level.xpReward} XP</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 w-full">
                {hasNextLevel && onNextLevel ? (
                  <button
                    type="button"
                    onClick={onNextLevel}
                    className="flex-1 py-3.5 px-6 rounded-2xl bg-[#5B5FEF] hover:bg-[#4E52E2] text-white font-black text-base flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <span>Next Level 🚀</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onBackToMap}
                    className="flex-1 py-3.5 px-6 rounded-2xl bg-[#57B894] hover:bg-[#4BB592] text-white font-black text-base flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <span>All Levels Done! 🏆</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onBackToMap}
                  className="py-3.5 px-5 rounded-2xl bg-[#F7F5EF] hover:bg-[#EEF0FE] text-[#29324D] hover:text-[#5B5FEF] border border-[#D9DCE5] font-bold text-sm transition-all cursor-pointer"
                >
                  Map 🗺️
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
