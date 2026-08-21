import React, { useState, useEffect } from 'react';
import { GameLevelMeta, AppLanguage, CartoonBuddy, ChildCategory } from '../../types';
import { GAME_LEVELS } from '../../data/gameLevels';
import { GameMap } from './GameMap';
import { MiniGameHost } from './MiniGameHost';

const STORAGE_KEY_UNLOCKED = 'ise_child_game_unlocked_level_v2';
const STORAGE_KEY_COMPLETED = 'ise_child_game_completed_levels_v2';
const STORAGE_KEY_GAME_STARS = 'ise_child_game_stars_v2';
const STORAGE_KEY_GAME_XP = 'ise_child_game_xp_v2';

interface ChildGameModeViewProps {
  language: AppLanguage;
  buddy: CartoonBuddy;
  onOpenBuddyPicker: () => void;
  onOpenMenu: () => void;
  onSelectOtherCategory?: (category: ChildCategory) => void;
}

export const ChildGameModeView: React.FC<ChildGameModeViewProps> = ({
  language,
  buddy,
  onOpenBuddyPicker,
  onOpenMenu,
  onSelectOtherCategory,
}) => {
  // Unlocked level progression (default: level 1 unlocked)
  const [unlockedLevelMax, setUnlockedLevelMax] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_UNLOCKED);
      return saved ? parseInt(saved, 10) : 1;
    } catch {
      return 1;
    }
  });

  // Completed levels record
  const [completedLevels, setCompletedLevels] = useState<Record<string, { stars: number; xp: number }>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_COMPLETED);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Total Stars
  const [totalStars, setTotalStars] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_GAME_STARS);
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  // Total XP
  const [totalXp, setTotalXp] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_GAME_XP);
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  // Active Mini-Game Level (null = on Game Map)
  const [activeLevel, setActiveLevel] = useState<GameLevelMeta | null>(null);

  // Sync to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_UNLOCKED, unlockedLevelMax.toString());
      localStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify(completedLevels));
      localStorage.setItem(STORAGE_KEY_GAME_STARS, totalStars.toString());
      localStorage.setItem(STORAGE_KEY_GAME_XP, totalXp.toString());
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [unlockedLevelMax, completedLevels, totalStars, totalXp]);

  const handleSelectLevel = (level: GameLevelMeta) => {
    setActiveLevel(level);
  };

  const handleBackToMap = () => {
    setActiveLevel(null);
  };

  const handleCompleteLevel = (levelId: string, starsEarned: number, xpEarned: number) => {
    const currentLvl = GAME_LEVELS.find(l => l.id === levelId);
    const lvlNum = currentLvl ? currentLvl.levelNumber : 1;

    setCompletedLevels(prev => ({
      ...prev,
      [levelId]: { stars: starsEarned, xp: xpEarned },
    }));

    setTotalStars(prev => prev + starsEarned);
    setTotalXp(prev => prev + xpEarned);

    // Auto-unlock next level
    if (lvlNum >= unlockedLevelMax && lvlNum < GAME_LEVELS.length) {
      setUnlockedLevelMax(lvlNum + 1);
    }
  };

  const handleNextLevel = () => {
    if (!activeLevel) return;
    const currentIdx = GAME_LEVELS.findIndex(l => l.id === activeLevel.id);
    if (currentIdx !== -1 && currentIdx < GAME_LEVELS.length - 1) {
      const nextLvl = GAME_LEVELS[currentIdx + 1];
      setActiveLevel(nextLvl);
    } else {
      setActiveLevel(null);
    }
  };

  const hasNextLevel = !!(activeLevel && activeLevel.levelNumber < GAME_LEVELS.length);

  if (activeLevel) {
    return (
      <MiniGameHost
        level={activeLevel}
        buddy={buddy}
        language={language}
        onBackToMap={handleBackToMap}
        onCompleteLevel={handleCompleteLevel}
        onNextLevel={handleNextLevel}
        hasNextLevel={hasNextLevel}
      />
    );
  }

  return (
    <GameMap
      unlockedLevelMax={unlockedLevelMax}
      completedLevels={completedLevels}
      totalStars={totalStars}
      totalXp={totalXp}
      selectedBuddy={buddy}
      language={language}
      onSelectLevel={handleSelectLevel}
      onOpenMenu={onOpenMenu}
      onOpenBuddyPicker={onOpenBuddyPicker}
    />
  );
};
