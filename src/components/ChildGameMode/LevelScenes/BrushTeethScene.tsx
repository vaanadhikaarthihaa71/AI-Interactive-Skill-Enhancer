import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check, Droplets } from 'lucide-react';
import { playGameSound } from '../../../utils/audio';

interface LevelSceneProps {
  onStepComplete: (stepIndex: number) => void;
  onLevelComplete: () => void;
  currentStep: number;
}

export const BrushTeethScene: React.FC<LevelSceneProps> = ({
  onStepComplete,
  onLevelComplete,
  currentStep,
}) => {
  // Step 0: Squeeze paste onto toothbrush
  // Step 1: Brush dirty teeth clean (3 taps / scrubs)
  // Step 2: Rinse with water cup
  // Step 3: Put toothbrush into cup
  const [pasteOnBrush, setPasteOnBrush] = useState(false);
  const [dirtySpots, setDirtySpots] = useState([true, true, true, true]);
  const [isRinsing, setIsRinsing] = useState(false);
  const [brushInCup, setBrushInCup] = useState(false);
  const [wobbleItem, setWobbleItem] = useState<string | null>(null);

  const triggerWobble = (itemId: string) => {
    playGameSound('wobble');
    setWobbleItem(itemId);
    setTimeout(() => setWobbleItem(null), 400);
  };

  const handleToothpasteClick = () => {
    if (currentStep === 0) {
      playGameSound('pop');
      playGameSound('sparkle');
      setPasteOnBrush(true);
      onStepComplete(0);
    } else {
      triggerWobble('toothpaste');
    }
  };

  const handleBrushToothSpot = (index: number) => {
    if (currentStep === 1) {
      playGameSound('scrub');
      const updated = [...dirtySpots];
      updated[index] = false;
      setDirtySpots(updated);

      if (updated.every(spot => !spot)) {
        playGameSound('sparkle');
        onStepComplete(1);
      }
    } else if (currentStep === 0) {
      triggerWobble('mouth');
    }
  };

  const handleWaterCupClick = () => {
    if (currentStep === 2) {
      playGameSound('water');
      setIsRinsing(true);
      setTimeout(() => {
        setIsRinsing(false);
        playGameSound('sparkle');
        onStepComplete(2);
      }, 1000);
    } else {
      triggerWobble('watercup');
    }
  };

  const handlePutBrushAway = () => {
    if (currentStep === 3) {
      playGameSound('snap');
      playGameSound('win');
      setBrushInCup(true);
      onStepComplete(3);
      setTimeout(() => {
        onLevelComplete();
      }, 600);
    } else {
      triggerWobble('toothbrush');
    }
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[460px] bg-gradient-to-b from-cyan-50 via-teal-50 to-blue-100 rounded-3xl sm:rounded-[36px] border-4 border-cyan-200 overflow-hidden p-4 sm:p-6 flex flex-col justify-between select-none">
      {/* Background Bathroom Wall & Mirror */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-48 h-32 rounded-3xl border-4 border-cyan-400 bg-white/50" />
      </div>

      {/* Visual Sequence Guide (Top icons) */}
      <div className="flex items-center justify-center gap-2 sm:gap-4 z-10">
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 0 ? 'bg-cyan-500 text-white scale-110 shadow-md ring-4 ring-cyan-200' : currentStep > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🧴 Paste</span>
          {currentStep > 0 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 1 ? 'bg-cyan-500 text-white scale-110 shadow-md ring-4 ring-cyan-200' : currentStep > 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🪥 Brush</span>
          {currentStep > 1 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 2 ? 'bg-cyan-500 text-white scale-110 shadow-md ring-4 ring-cyan-200' : currentStep > 2 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>💧 Rinse</span>
          {currentStep > 2 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 3 ? 'bg-cyan-500 text-white scale-110 shadow-md ring-4 ring-cyan-200' : brushInCup ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🥛 Done</span>
          {brushInCup && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
      </div>

      {/* Main Interactive Stage: Big Friendly Smiling Mouth & Sink */}
      <div className="relative flex-1 flex items-center justify-center z-10 my-2">
        <div className="relative flex flex-col items-center">
          {/* Character Head / Smiling Face */}
          <div className="relative w-64 sm:w-72 h-44 sm:h-48 bg-amber-100 rounded-full border-4 border-amber-300 shadow-lg flex flex-col items-center justify-center p-3">
            {/* Friendly Eyes */}
            <div className="flex gap-16 mb-2">
              <div className="w-4 h-5 rounded-full bg-slate-800 animate-pulse" />
              <div className="w-4 h-5 rounded-full bg-slate-800 animate-pulse" />
            </div>

            {/* Cute Cheeks */}
            <div className="absolute left-6 top-16 w-6 h-4 rounded-full bg-pink-300 opacity-60" />
            <div className="absolute right-6 top-16 w-6 h-4 rounded-full bg-pink-300 opacity-60" />

            {/* Big Open Smiling Mouth with Teeth */}
            <div className="relative w-44 sm:w-48 h-20 bg-rose-700 rounded-full border-4 border-rose-800 flex flex-col items-center justify-center overflow-hidden shadow-inner p-1">
              {/* Upper Teeth Row */}
              <div className="flex gap-1 mb-1">
                {dirtySpots.map((isDirty, idx) => (
                  <button
                    key={`tooth_${idx}`}
                    type="button"
                    onClick={() => handleBrushToothSpot(idx)}
                    className={`w-8 sm:w-9 h-7 rounded-b-xl border border-slate-300 transition-all flex items-center justify-center cursor-pointer shadow-xs ${
                      isDirty 
                        ? 'bg-amber-200 ring-2 ring-amber-400 hover:scale-105' 
                        : 'bg-white shadow-sm'
                    } ${currentStep === 1 ? 'animate-bounce' : ''}`}
                    title={isDirty ? "Tap to brush clean!" : "Clean tooth"}
                  >
                    {isDirty ? (
                      <span className="text-[11px]">🍪</span>
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-cyan-500 fill-cyan-400" />
                    )}
                  </button>
                ))}
              </div>

              {/* Lower Teeth */}
              <div className="w-36 h-3 bg-white rounded-t-lg shadow-2xs" />

              {/* Water rinse splash overlay */}
              {isRinsing && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 bg-cyan-400/80 flex items-center justify-center gap-2"
                >
                  <Droplets className="w-8 h-8 text-white animate-bounce" />
                  <span className="text-white font-black text-sm">Swish Swish! 🫧</span>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Countertop & Interactive Tools */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3 sm:p-4 border-2 border-cyan-200 shadow-md flex items-center justify-around gap-2 sm:gap-4 z-10">
        {/* Tool 1: Toothpaste Tube */}
        <motion.button
          type="button"
          onClick={handleToothpasteClick}
          animate={wobbleItem === 'toothpaste' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 0 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 0 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 sm:p-3 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 0
              ? 'bg-cyan-50 border-cyan-400 shadow-lg ring-4 ring-cyan-200'
              : pasteOnBrush
              ? 'bg-slate-100 border-slate-200 opacity-60'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-cyan-100 flex items-center justify-center text-3xl shadow-xs">
            🧴
          </div>
          <span className="text-[11px] sm:text-xs font-black text-slate-800">
            {currentStep === 0 ? '👉 Tap Paste' : 'Toothpaste'}
          </span>
        </motion.button>

        {/* Tool 2: Toothbrush (Shows paste when applied) */}
        <motion.button
          type="button"
          onClick={currentStep === 3 ? handlePutBrushAway : () => {}}
          animate={wobbleItem === 'toothbrush' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 3 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 3 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 sm:p-3 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 1
              ? 'bg-cyan-50 border-cyan-400 shadow-md ring-4 ring-cyan-200'
              : currentStep === 3
              ? 'bg-amber-50 border-amber-400 shadow-lg ring-4 ring-amber-300'
              : brushInCup
              ? 'bg-slate-100 border-slate-200 opacity-60'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-teal-100 flex items-center justify-center text-3xl shadow-xs relative">
            🪥
            {pasteOnBrush && !brushInCup && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-cyan-400 border border-white" />
            )}
          </div>
          <span className="text-[11px] sm:text-xs font-black text-slate-800">
            {currentStep === 1 ? 'Brush Teeth!' : currentStep === 3 ? '👉 Put in Cup' : 'Toothbrush'}
          </span>
        </motion.button>

        {/* Tool 3: Water Cup / Rinse */}
        <motion.button
          type="button"
          onClick={handleWaterCupClick}
          animate={wobbleItem === 'watercup' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 2 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 2 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 sm:p-3 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 2
              ? 'bg-cyan-50 border-cyan-400 shadow-lg ring-4 ring-cyan-200'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl shadow-xs">
            🥛
          </div>
          <span className="text-[11px] sm:text-xs font-black text-slate-800">
            {currentStep === 2 ? '👉 Tap Rinse' : 'Water Cup'}
          </span>
        </motion.button>
      </div>
    </div>
  );
};
