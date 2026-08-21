import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check } from 'lucide-react';
import { playGameSound } from '../../../utils/audio';

interface LevelSceneProps {
  onStepComplete: (stepIndex: number) => void;
  onLevelComplete: () => void;
  currentStep: number;
}

export const CleanUpScene: React.FC<LevelSceneProps> = ({
  onStepComplete,
  onLevelComplete,
  currentStep,
}) => {
  const [blocksInBox, setBlocksInBox] = useState(false);
  const [bearInBox, setBearInBox] = useState(false);
  const [booksOnShelf, setBooksOnShelf] = useState(false);
  const [blanketFolded, setBlanketFolded] = useState(false);
  const [wobbleItem, setWobbleItem] = useState<string | null>(null);

  const triggerWobble = (itemId: string) => {
    playGameSound('wobble');
    setWobbleItem(itemId);
    setTimeout(() => setWobbleItem(null), 400);
  };

  const handleBlocksClick = () => {
    if (currentStep === 0) {
      playGameSound('snap');
      playGameSound('sparkle');
      setBlocksInBox(true);
      onStepComplete(0);
    } else {
      triggerWobble('blocks');
    }
  };

  const handleBearClick = () => {
    if (currentStep === 1) {
      playGameSound('pop');
      playGameSound('sparkle');
      setBearInBox(true);
      onStepComplete(1);
    } else {
      triggerWobble('bear');
    }
  };

  const handleBooksClick = () => {
    if (currentStep === 2) {
      playGameSound('snap');
      playGameSound('sparkle');
      setBooksOnShelf(true);
      onStepComplete(2);
    } else {
      triggerWobble('books');
    }
  };

  const handleBlanketClick = () => {
    if (currentStep === 3) {
      playGameSound('snap');
      playGameSound('win');
      setBlanketFolded(true);
      onStepComplete(3);
      setTimeout(() => {
        onLevelComplete();
      }, 600);
    } else {
      triggerWobble('blanket');
    }
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[460px] bg-gradient-to-b from-purple-50 via-pink-50 to-indigo-100 rounded-3xl sm:rounded-[36px] border-4 border-purple-200 overflow-hidden p-4 sm:p-6 flex flex-col justify-between select-none">
      {/* Visual Sequence Guide */}
      <div className="flex items-center justify-center gap-2 sm:gap-4 z-10">
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 0 ? 'bg-purple-600 text-white scale-105 ring-4 ring-purple-200' : currentStep > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🧱 Blocks</span>
          {currentStep > 0 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 1 ? 'bg-purple-600 text-white scale-105 ring-4 ring-purple-200' : currentStep > 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🧸 Teddy</span>
          {currentStep > 1 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 2 ? 'bg-purple-600 text-white scale-105 ring-4 ring-purple-200' : currentStep > 2 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>📚 Books</span>
          {currentStep > 2 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 3 ? 'bg-purple-600 text-white scale-105 ring-4 ring-purple-200' : blanketFolded ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🛏️ Blanket</span>
          {blanketFolded && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
      </div>

      {/* Main Interactive Stage: Playroom Targets */}
      <div className="relative flex-1 grid grid-cols-2 gap-4 items-center justify-center z-10 my-2">
        {/* Target 1: Toy Chest */}
        <div className="h-32 bg-amber-100 rounded-3xl border-3 border-amber-300 flex flex-col items-center justify-center p-2 shadow-md relative">
          <span className="text-[11px] font-black text-amber-900 mb-1">📦 Toy Chest</span>
          <div className="flex items-center gap-2">
            {blocksInBox && <span className="text-2xl animate-bounce">🧱</span>}
            {bearInBox && <span className="text-2xl animate-bounce">🧸</span>}
            {!blocksInBox && !bearInBox && <span className="text-xs text-amber-600 font-bold">Chest Open</span>}
          </div>
        </div>

        {/* Target 2: Bookshelf */}
        <div className="h-32 bg-indigo-100 rounded-3xl border-3 border-indigo-300 flex flex-col items-center justify-center p-2 shadow-md relative">
          <span className="text-[11px] font-black text-indigo-900 mb-1">📚 Bookshelf</span>
          <div className="flex items-center gap-1">
            {booksOnShelf ? (
              <span className="text-2xl animate-bounce">📕📗📘</span>
            ) : (
              <span className="text-xs text-indigo-500 font-bold">Shelf Empty</span>
            )}
          </div>
        </div>

        {/* Target 3: Bed (Full span bottom) */}
        <div className="col-span-2 h-20 bg-rose-100 rounded-3xl border-3 border-rose-300 flex items-center justify-between px-6 shadow-md">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛏️</span>
            <span className="text-xs font-black text-rose-900">Cozy Bed</span>
          </div>
          {blanketFolded ? (
            <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-xl shadow-xs">
              <span className="text-lg">✨</span>
              <span className="text-xs font-black text-emerald-700">Folded Neatly!</span>
            </div>
          ) : (
            <span className="text-xs text-rose-600 font-semibold">Tidy Blanket here</span>
          )}
        </div>
      </div>

      {/* Bottom Interactive Toys to Pick Up */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3 sm:p-4 border-2 border-purple-200 shadow-md flex items-center justify-around gap-2 sm:gap-4 z-10">
        <motion.button
          type="button"
          onClick={handleBlocksClick}
          animate={wobbleItem === 'blocks' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 0 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 0 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 0 ? 'bg-purple-50 border-purple-400 shadow-lg ring-4 ring-purple-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl shadow-xs">
            🧱
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 0 ? '👉 Put Blocks' : 'Blocks'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleBearClick}
          animate={wobbleItem === 'bear' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 1 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 1 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 1 ? 'bg-purple-50 border-purple-400 shadow-lg ring-4 ring-purple-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center text-2xl shadow-xs">
            🧸
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 1 ? '👉 Put Teddy' : 'Teddy'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleBooksClick}
          animate={wobbleItem === 'books' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 2 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 2 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 2 ? 'bg-purple-50 border-purple-400 shadow-lg ring-4 ring-purple-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-2xl shadow-xs">
            📚
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 2 ? '👉 Put Books' : 'Books'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleBlanketClick}
          animate={wobbleItem === 'blanket' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 3 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 3 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 3 ? 'bg-purple-50 border-purple-400 shadow-lg ring-4 ring-purple-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-2xl shadow-xs">
            🛏️
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 3 ? '👉 Fold Blanket' : 'Blanket'}
          </span>
        </motion.button>
      </div>
    </div>
  );
};
