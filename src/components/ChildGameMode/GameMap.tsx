import React from 'react';
import { motion } from 'motion/react';
import { 
  Star, 
  Sparkles, 
  Trophy, 
  Lock, 
  Check, 
  Play, 
  Menu as MenuIcon,
  Smile,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { GameLevelMeta, AppLanguage, CartoonBuddy } from '../../types';
import { GAME_LEVELS } from '../../data/gameLevels';
import { playGameSound } from '../../utils/audio';

interface GameMapProps {
  unlockedLevelMax: number;
  completedLevels: Record<string, { stars: number; xp: number }>;
  totalStars: number;
  totalXp: number;
  selectedBuddy: CartoonBuddy;
  language: AppLanguage;
  onSelectLevel: (level: GameLevelMeta) => void;
  onOpenMenu: () => void;
  onOpenBuddyPicker: () => void;
}

export const GameMap: React.FC<GameMapProps> = ({
  unlockedLevelMax,
  completedLevels,
  totalStars,
  totalXp,
  selectedBuddy,
  language,
  onSelectLevel,
  onOpenMenu,
  onOpenBuddyPicker,
}) => {
  const handleLevelClick = (level: GameLevelMeta, isUnlocked: boolean) => {
    if (isUnlocked) {
      playGameSound('pop');
      onSelectLevel(level);
    } else {
      playGameSound('wobble');
    }
  };

  const completedCount = Object.keys(completedLevels).length;

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center select-none pb-12 text-[#29324D]">
      {/* Top Child Header Bar */}
      <div className="w-full sticky top-0 z-30 bg-[#F7F5EF]/95 backdrop-blur-md py-3 px-2 sm:px-4 border-b border-[#D9DCE5] mb-4 flex items-center justify-between gap-2">
        {/* Left: ☰ Menu Button */}
        <button
          type="button"
          onClick={onOpenMenu}
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white border-2 border-[#D9DCE5] shadow-xs hover:border-[#5B5FEF] active:scale-95 transition-all text-[#29324D] font-black text-sm cursor-pointer"
          title="Open Menu"
        >
          <MenuIcon className="w-5 h-5 text-[#5B5FEF]" />
          <span className="hidden sm:inline">MENU</span>
        </button>

        {/* Center: Character Buddy Chip */}
        <button
          type="button"
          onClick={onOpenBuddyPicker}
          className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-2xl bg-white border-2 border-[#D9DCE5] hover:border-[#5B5FEF] shadow-xs active:scale-95 transition-all cursor-pointer"
          title="Change Character"
        >
          <span className="text-2xl">{selectedBuddy.emoji}</span>
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#5B5FEF]">Buddy</span>
            <span className="text-xs sm:text-sm font-black text-[#29324D] leading-none">{selectedBuddy.name}</span>
          </div>
        </button>

        {/* Right: Stars & XP Rewards Pills */}
        <div className="flex items-center gap-2">
          {/* Star Counter */}
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-[#FFFBEA] border-2 border-[#FFD866] text-[#29324D] font-black text-xs sm:text-sm shadow-xs">
            <Star className="w-4 h-4 text-[#FFB86B] fill-[#FFD866]" />
            <span>{totalStars}</span>
          </div>

          {/* XP Counter */}
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-[#EEF0FE] border-2 border-[#5B5FEF]/30 text-[#5B5FEF] font-black text-xs sm:text-sm shadow-xs">
            <Sparkles className="w-4 h-4 text-[#5B5FEF] fill-[#5B5FEF]" />
            <span>{totalXp} XP</span>
          </div>
        </div>
      </div>

      {/* Hero Welcome Banner */}
      <div className="w-full bg-[#5B5FEF] rounded-3xl sm:rounded-[36px] p-5 sm:p-7 text-white shadow-sm mb-6 flex items-center justify-between relative overflow-hidden">
        {/* Subtle accent backdrop circle */}
        <div className="absolute -right-8 -bottom-8 w-48 h-48 rounded-full bg-white/10 pointer-events-none" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold mb-2">
            <Trophy className="w-3.5 h-3.5 text-[#FFD866]" />
            <span>{completedCount}/9 Levels Completed</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">
            {language === 'ta' ? 'விளையாட்டுப் பாதை' : language === 'hi' ? 'खेल का नक्शा' : 'Adventure Game Map'}
          </h1>
          <p className="text-white/90 text-xs sm:text-sm font-medium mt-1">
            {language === 'ta' ? 'ஒவ்வொரு நிலையாக விளையாடி பரிசுகளை வெல்லுங்கள்!' : language === 'hi' ? 'प्रत्येक स्तर खेलें और पुरस्कार जीतें!' : 'Play, complete activities & unlock the next level!'}
          </p>
        </div>

        <div className="hidden sm:flex items-center justify-center w-20 h-20 rounded-2xl bg-white/15 text-4xl">
          {selectedBuddy.emoji}
        </div>
      </div>

      {/* Winding Adventure Map Road */}
      <div className="relative w-full max-w-xl flex flex-col items-center py-4 px-2">
        {/* Render Levels from 1 to 9 */}
        <div className="w-full flex flex-col gap-6 sm:gap-8">
          {GAME_LEVELS.map((level, index) => {
            const isCompleted = !!completedLevels[level.id];
            const isUnlocked = level.levelNumber <= unlockedLevelMax;
            const isCurrentActive = level.levelNumber === unlockedLevelMax;
            const title = level.title[language] || level.title.en;

            // Zig-zag alignment for playful path feel
            const isRightAligned = index % 2 === 1;

            return (
              <div 
                key={level.id}
                className={`w-full flex flex-col ${isRightAligned ? 'items-end' : 'items-start'} relative`}
              >
                {/* Connecting Path Line */}
                {index < GAME_LEVELS.length - 1 && (
                  <div className={`absolute top-16 ${isRightAligned ? 'right-12' : 'left-12'} w-1 h-12 border-l-4 border-dashed border-[#D9DCE5] -z-0`} />
                )}

                {/* Level Card Button */}
                <motion.div
                  whileHover={isUnlocked ? { scale: 1.02 } : {}}
                  whileTap={isUnlocked ? { scale: 0.98 } : {}}
                  onClick={() => handleLevelClick(level, isUnlocked)}
                  className={`relative z-10 w-64 sm:w-72 rounded-3xl p-3 sm:p-4 border-2 transition-all flex items-center gap-3.5 cursor-pointer ${
                    isCurrentActive
                      ? 'bg-white border-[#5B5FEF] ring-4 ring-[#5B5FEF]/20 shadow-md scale-102'
                      : isCompleted
                      ? 'bg-white border-[#5FC9A5] shadow-xs'
                      : isUnlocked
                      ? 'bg-white border-[#D9DCE5] hover:border-[#5B5FEF]/50 shadow-xs'
                      : 'bg-[#F0F2F6] border-[#D9DCE5] opacity-60 cursor-not-allowed'
                  }`}
                >
                  {/* Big Circular Level Icon */}
                  <div className={`relative w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 ${
                    isCurrentActive
                      ? 'bg-[#EEF0FE] text-[#5B5FEF] border border-[#5B5FEF]/30'
                      : isCompleted
                      ? 'bg-[#EDFAF4] text-[#57B894] border border-[#5FC9A5]/30'
                      : isUnlocked
                      ? 'bg-[#EEF0FE] text-[#5B5FEF]'
                      : 'bg-[#D9DCE5] text-[#747B91]'
                  }`}>
                    {isUnlocked ? level.iconEmoji : '🔒'}

                    {/* Level Number Badge */}
                    <div className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-[#29324D] text-white text-[11px] font-black flex items-center justify-center shadow-xs">
                      {level.levelNumber}
                    </div>

                    {/* Completed Checkmark */}
                    {isCompleted && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#57B894] text-white flex items-center justify-center shadow-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}
                  </div>

                  {/* Level Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className={`text-[10px] font-black uppercase tracking-wider ${
                        isCurrentActive ? 'text-[#5B5FEF]' : isCompleted ? 'text-[#57B894]' : 'text-[#747B91]'
                      }`}>
                        Level {level.levelNumber}
                      </span>
                      {isCurrentActive && (
                        <span className="px-1.5 py-0.5 rounded-md bg-[#EEF0FE] text-[#5B5FEF] text-[9px] font-black">
                          PLAY NEXT
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm sm:text-base font-black text-[#29324D] truncate leading-tight">
                      {title}
                    </h3>

                    {/* Stars Earned */}
                    {isCompleted ? (
                      <div className="flex items-center gap-1 mt-1">
                        {[1, 2, 3].map((s) => (
                          <Star key={s} className="w-3.5 h-3.5 text-[#FFB86B] fill-[#FFD866]" />
                        ))}
                        <span className="text-[10px] font-bold text-[#57B894] ml-1">✓ Done</span>
                      </div>
                    ) : isUnlocked ? (
                      <div className="flex items-center gap-1 text-[11px] font-bold text-[#5B5FEF] mt-1">
                        <Play className="w-3 h-3 fill-[#5B5FEF]" />
                        <span>Tap to Play</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-[#747B91] mt-1">
                        <Lock className="w-3 h-3 text-[#747B91]" />
                        <span>Locked</span>
                      </div>
                    )}
                  </div>

                  {/* Player Buddy Marker standing on Current Active Level */}
                  {isCurrentActive && (
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="absolute -right-3 -top-3 w-10 h-10 rounded-full bg-white border-2 border-[#5B5FEF] shadow-sm flex items-center justify-center text-xl"
                      title={`${selectedBuddy.name} is here!`}
                    >
                      {selectedBuddy.emoji}
                    </motion.div>
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
