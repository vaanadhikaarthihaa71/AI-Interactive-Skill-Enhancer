import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check } from 'lucide-react';
import { playGameSound } from '../../../utils/audio';

interface LevelSceneProps {
  onStepComplete: (stepIndex: number) => void;
  onLevelComplete: () => void;
  currentStep: number;
}

export const PackBagScene: React.FC<LevelSceneProps> = ({
  onStepComplete,
  onLevelComplete,
  currentStep,
}) => {
  const [booksPacked, setBooksPacked] = useState(false);
  const [pouchPacked, setPouchPacked] = useState(false);
  const [lunchPacked, setLunchPacked] = useState(false);
  const [bottlePacked, setBottlePacked] = useState(false);
  const [bagZipped, setBagZipped] = useState(false);
  const [wobbleItem, setWobbleItem] = useState<string | null>(null);

  const triggerWobble = (itemId: string) => {
    playGameSound('wobble');
    setWobbleItem(itemId);
    setTimeout(() => setWobbleItem(null), 400);
  };

  const handlePackItem = (key: 'books' | 'pouch' | 'lunch' | 'bottle' | 'zip', stepIndex: number) => {
    if (currentStep === stepIndex) {
      if (key === 'zip') {
        playGameSound('zip');
        playGameSound('win');
        setBagZipped(true);
      } else {
        playGameSound('snap');
        playGameSound('sparkle');
        if (key === 'books') setBooksPacked(true);
        if (key === 'pouch') setPouchPacked(true);
        if (key === 'lunch') setLunchPacked(true);
        if (key === 'bottle') setBottlePacked(true);
      }

      onStepComplete(stepIndex);

      if (stepIndex === 4) {
        setTimeout(() => {
          onLevelComplete();
        }, 600);
      }
    } else {
      triggerWobble(key);
    }
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[460px] bg-gradient-to-b from-orange-50 via-amber-50 to-yellow-100 rounded-3xl sm:rounded-[36px] border-4 border-amber-200 overflow-hidden p-4 sm:p-6 flex flex-col justify-between select-none">
      {/* Visual Sequence Guide */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 z-10 flex-wrap">
        <div className={`px-2 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 0 ? 'bg-orange-500 text-white scale-105 ring-4 ring-orange-200' : currentStep > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>📖 Books</span>
          {currentStep > 0 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 1 ? 'bg-orange-500 text-white scale-105 ring-4 ring-orange-200' : currentStep > 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>✏️ Pencils</span>
          {currentStep > 1 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 2 ? 'bg-orange-500 text-white scale-105 ring-4 ring-orange-200' : currentStep > 2 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🥪 Lunch</span>
          {currentStep > 2 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 3 ? 'bg-orange-500 text-white scale-105 ring-4 ring-orange-200' : currentStep > 3 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🍶 Bottle</span>
          {currentStep > 3 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 4 ? 'bg-orange-500 text-white scale-105 ring-4 ring-orange-200' : bagZipped ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🎒 Zip Bag</span>
          {bagZipped && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
      </div>

      {/* Main Interactive Stage: School Backpack */}
      <div className="relative flex-1 flex items-center justify-center z-10 my-1">
        <div className="relative w-48 sm:w-56 h-44 sm:h-48 bg-orange-500 rounded-[36px] border-4 border-orange-600 shadow-2xl flex flex-col items-center justify-between p-3">
          {/* Top handle */}
          <div className="absolute -top-4 w-12 h-6 rounded-t-full border-3 border-orange-700 bg-orange-400" />

          {/* Main Compartment */}
          <div className="w-full h-18 bg-orange-600 rounded-2xl flex items-center justify-around px-2 border-2 border-orange-700">
            {booksPacked ? (
              <span className="text-2xl animate-bounce">📚</span>
            ) : (
              <span className="text-[10px] text-orange-200 font-bold">Books Slot</span>
            )}
            {pouchPacked ? (
              <span className="text-2xl animate-bounce">✏️</span>
            ) : (
              <span className="text-[10px] text-orange-200 font-bold">Pencils Slot</span>
            )}
          </div>

          {/* Front Pocket */}
          <div className="w-36 h-14 bg-amber-400 rounded-xl flex items-center justify-around border-2 border-amber-500 shadow-inner">
            {lunchPacked ? (
              <span className="text-xl animate-bounce">🥪</span>
            ) : (
              <span className="text-[10px] text-amber-800 font-bold">Lunch Box</span>
            )}
          </div>

          {/* Side Pocket Bottle */}
          <div className="absolute -right-3 bottom-6 w-8 h-16 bg-blue-300 rounded-r-xl border-2 border-blue-400 flex items-center justify-center">
            {bottlePacked ? <span className="text-sm">🍶</span> : <span className="text-[8px] text-blue-800">💧</span>}
          </div>

          {/* Zipped state sparkle */}
          {bagZipped && (
            <div className="absolute inset-0 bg-emerald-600/90 rounded-[36px] flex flex-col items-center justify-center text-white">
              <span className="text-3xl animate-bounce">✨🎒✨</span>
              <span className="text-xs font-black">All Packed!</span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Supplies to Pack */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-2 sm:p-3 border-2 border-amber-200 shadow-md flex items-center justify-around gap-1 sm:gap-2 z-10">
        <motion.button
          type="button"
          onClick={() => handlePackItem('books', 0)}
          animate={wobbleItem === 'books' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 0 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 0 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center p-1.5 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 0 ? 'bg-orange-50 border-orange-400 shadow-md ring-4 ring-orange-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-10 sm:w-11 h-10 sm:h-11 rounded-2xl bg-indigo-100 flex items-center justify-center text-2xl shadow-xs">
            📖
          </div>
          <span className="text-[9px] sm:text-xs font-black text-slate-800">1. Books</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => handlePackItem('pouch', 1)}
          animate={wobbleItem === 'pouch' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 1 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 1 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center p-1.5 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 1 ? 'bg-orange-50 border-orange-400 shadow-md ring-4 ring-orange-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-10 sm:w-11 h-10 sm:h-11 rounded-2xl bg-yellow-100 flex items-center justify-center text-2xl shadow-xs">
            ✏️
          </div>
          <span className="text-[9px] sm:text-xs font-black text-slate-800">2. Pencils</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => handlePackItem('lunch', 2)}
          animate={wobbleItem === 'lunch' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 2 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 2 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center p-1.5 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 2 ? 'bg-orange-50 border-orange-400 shadow-md ring-4 ring-orange-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-10 sm:w-11 h-10 sm:h-11 rounded-2xl bg-emerald-100 flex items-center justify-center text-2xl shadow-xs">
            🥪
          </div>
          <span className="text-[9px] sm:text-xs font-black text-slate-800">3. Lunch</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => handlePackItem('bottle', 3)}
          animate={wobbleItem === 'bottle' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 3 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 3 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center p-1.5 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 3 ? 'bg-orange-50 border-orange-400 shadow-md ring-4 ring-orange-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-10 sm:w-11 h-10 sm:h-11 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl shadow-xs">
            🍶
          </div>
          <span className="text-[9px] sm:text-xs font-black text-slate-800">4. Bottle</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => handlePackItem('zip', 4)}
          animate={wobbleItem === 'zip' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 4 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 4 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center p-1.5 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 4 ? 'bg-emerald-50 border-emerald-400 shadow-md ring-4 ring-emerald-300' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-10 sm:w-11 h-10 sm:h-11 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl shadow-xs">
            🎒
          </div>
          <span className="text-[9px] sm:text-xs font-black text-slate-800">5. Zip!</span>
        </motion.button>
      </div>
    </div>
  );
};
