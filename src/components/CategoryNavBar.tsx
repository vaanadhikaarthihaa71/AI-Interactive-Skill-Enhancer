import React from 'react';
import { motion } from 'motion/react';
import { Compass, CheckSquare, ShieldCheck, AlertTriangle } from 'lucide-react';
import { ChildCategory, AppLanguage } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { playGentleChime } from '../utils/audio';

interface CategoryNavBarProps {
  activeCategory: ChildCategory;
  onSelectCategory: (category: ChildCategory) => void;
  language: AppLanguage;
  onTriggerEmergency: () => void;
}

export const CategoryNavBar: React.FC<CategoryNavBarProps> = ({
  activeCategory,
  onSelectCategory,
  language,
  onTriggerEmergency,
}) => {
  const t = TRANSLATIONS[language];

  const categories = [
    {
      id: 'environment' as ChildCategory,
      title: t.categories.environment,
      icon: Compass,
      emoji: '🌍',
      color: 'from-blue-500 to-indigo-600',
      activeBg: 'bg-blue-600 text-white shadow-md shadow-blue-500/20',
      inactiveBg: 'bg-white/90 text-slate-700 hover:bg-blue-50 border border-slate-200',
    },
    {
      id: 'daily_tasks' as ChildCategory,
      title: t.categories.dailyTasks,
      icon: CheckSquare,
      emoji: '🧼',
      color: 'from-teal-500 to-emerald-600',
      activeBg: 'bg-teal-600 text-white shadow-md shadow-teal-500/20',
      inactiveBg: 'bg-white/90 text-slate-700 hover:bg-teal-50 border border-slate-200',
    },
    {
      id: 'dos_and_donts' as ChildCategory,
      title: t.categories.dosAndDonts,
      icon: ShieldCheck,
      emoji: '🛡️',
      color: 'from-purple-500 to-violet-600',
      activeBg: 'bg-purple-600 text-white shadow-md shadow-purple-500/20',
      inactiveBg: 'bg-white/90 text-slate-700 hover:bg-purple-50 border border-slate-200',
    },
    {
      id: 'body_safety' as ChildCategory,
      title: t.categories.bodySafety,
      icon: ShieldCheck,
      emoji: '🫧',
      color: 'from-rose-500 to-red-600',
      activeBg: 'bg-rose-600 text-white shadow-md shadow-rose-500/20',
      inactiveBg: 'bg-white/90 text-slate-700 hover:bg-rose-50 border border-slate-200',
    },
    {
      id: 'storytelling' as ChildCategory,
      title: t.categories.storytelling,
      icon: Compass,
      emoji: '📖',
      color: 'from-pink-500 to-rose-600',
      activeBg: 'bg-pink-600 text-white shadow-md shadow-pink-500/20',
      inactiveBg: 'bg-white/90 text-slate-700 hover:bg-pink-50 border border-slate-200',
    },
    {
      id: 'fun_and_learn' as ChildCategory,
      title: t.categories.funAndLearn,
      icon: Compass,
      emoji: '🎨',
      color: 'from-emerald-500 to-teal-600',
      activeBg: 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20',
      inactiveBg: 'bg-white/90 text-slate-700 hover:bg-emerald-50 border border-slate-200',
    },
    {
      id: 'drawing_puzzles' as ChildCategory,
      title: t.categories.drawingPuzzles,
      icon: Compass,
      emoji: '🖍️',
      color: 'from-amber-500 to-orange-600',
      activeBg: 'bg-amber-600 text-white shadow-md shadow-amber-500/20',
      inactiveBg: 'bg-white/90 text-slate-700 hover:bg-amber-50 border border-slate-200',
    },
    {
      id: 'explore_world' as ChildCategory,
      title: t.categories.exploreWorld,
      icon: Compass,
      emoji: '🗺️',
      color: 'from-indigo-500 to-purple-600',
      activeBg: 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20',
      inactiveBg: 'bg-white/90 text-slate-700 hover:bg-indigo-50 border border-slate-200',
    },
    {
      id: 'job_assistant' as ChildCategory,
      title: t.categories.jobAssistant,
      icon: Compass,
      emoji: '💼',
      color: 'from-teal-600 to-cyan-700',
      activeBg: 'bg-teal-700 text-white shadow-md shadow-teal-600/20',
      inactiveBg: 'bg-white/90 text-slate-700 hover:bg-teal-50 border border-slate-200',
    },
  ];

  const handleCategoryClick = (catId: ChildCategory) => {
    playGentleChime('click');
    onSelectCategory(catId);
  };

  return (
    <div className="w-full mb-6">
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 bg-white/70 p-2 sm:p-2.5 rounded-3xl border border-slate-200 shadow-xs">
        {/* 3 Main Functional Categories */}
        <div className="flex flex-wrap items-center gap-2 flex-1">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleCategoryClick(cat.id)}
                type="button"
                className={`py-2.5 px-3.5 sm:px-4 rounded-2xl text-xs sm:text-sm font-black flex items-center gap-2 transition-all cursor-pointer ${
                  isActive ? cat.activeBg : cat.inactiveBg
                }`}
              >
                <span className="text-base sm:text-lg">{cat.emoji}</span>
                <span>{cat.title}</span>
              </motion.button>
            );
          })}
        </div>

        {/* 4. Prominent Emergency SOS Alarm Trigger Button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            playGentleChime('encourage');
            onTriggerEmergency();
          }}
          type="button"
          className="py-2.5 px-4 sm:px-5 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-red-600 hover:from-red-700 hover:to-rose-700 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-red-500/30 border-2 border-red-400 cursor-pointer animate-pulse shrink-0"
          title="Sound Emergency Siren Alarm"
        >
          <span className="text-base sm:text-lg">🚨</span>
          <span className="uppercase tracking-wider">{t.categories.emergency}</span>
        </motion.button>
      </div>
    </div>
  );
};
