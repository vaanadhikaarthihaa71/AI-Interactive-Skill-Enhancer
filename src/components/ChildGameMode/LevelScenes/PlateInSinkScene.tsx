import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check } from 'lucide-react';
import { playGameSound } from '../../../utils/audio';

interface LevelSceneProps {
  onStepComplete: (stepIndex: number) => void;
  onLevelComplete: () => void;
  currentStep: number;
}

export const PlateInSinkScene: React.FC<LevelSceneProps> = ({
  onStepComplete,
  onLevelComplete,
  currentStep,
}) => {
  const [cupPicked, setCupPicked] = useState(false);
  const [spoonStacked, setSpoonStacked] = useState(false);
  const [inSink, setInSink] = useState(false);
  const [rinsed, setRinsed] = useState(false);
  const [wobbleItem, setWobbleItem] = useState<string | null>(null);

  const triggerWobble = (itemId: string) => {
    playGameSound('wobble');
    setWobbleItem(itemId);
    setTimeout(() => setWobbleItem(null), 400);
  };

  const handlePickCup = () => {
    if (currentStep === 0) {
      playGameSound('snap');
      playGameSound('sparkle');
      setCupPicked(true);
      onStepComplete(0);
    } else {
      triggerWobble('cup');
    }
  };

  const handleStackSpoon = () => {
    if (currentStep === 1) {
      playGameSound('snap');
      playGameSound('sparkle');
      setSpoonStacked(true);
      onStepComplete(1);
    } else {
      triggerWobble('spoon');
    }
  };

  const handleCarryToSink = () => {
    if (currentStep === 2) {
      playGameSound('pop');
      playGameSound('sparkle');
      setInSink(true);
      onStepComplete(2);
    } else {
      triggerWobble('carry');
    }
  };

  const handleRinsePlate = () => {
    if (currentStep === 3) {
      playGameSound('water');
      playGameSound('win');
      setRinsed(true);
      onStepComplete(3);
      setTimeout(() => {
        onLevelComplete();
      }, 600);
    } else {
      triggerWobble('rinse');
    }
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[460px] bg-gradient-to-b from-sky-50 via-teal-50 to-blue-100 rounded-3xl sm:rounded-[36px] border-4 border-sky-200 overflow-hidden p-4 sm:p-6 flex flex-col justify-between select-none">
      {/* Visual Sequence Guide */}
      <div className="flex items-center justify-center gap-2 sm:gap-4 z-10">
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 0 ? 'bg-sky-600 text-white scale-105 ring-4 ring-sky-200' : currentStep > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🥛 Cup</span>
          {currentStep > 0 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 1 ? 'bg-sky-600 text-white scale-105 ring-4 ring-sky-200' : currentStep > 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🥄 Stack Spoon</span>
          {currentStep > 1 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 2 ? 'bg-sky-600 text-white scale-105 ring-4 ring-sky-200' : currentStep > 2 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🚰 Carry to Sink</span>
          {currentStep > 2 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 3 ? 'bg-sky-600 text-white scale-105 ring-4 ring-sky-200' : rinsed ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>💧 Rinse</span>
          {rinsed && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
      </div>

      {/* Main Interactive Stage: Kitchen Counter & Sink */}
      <div className="relative flex-1 flex items-center justify-around z-10 my-2">
        {/* Left: Dining Table Side */}
        <div className="w-36 sm:w-44 h-32 bg-amber-100 rounded-3xl border-3 border-amber-300 flex flex-col items-center justify-center p-2 shadow-md">
          <span className="text-[11px] font-black text-amber-900 mb-1">🍽️ Dining Table</span>
          {!inSink && (
            <div className="relative flex items-center justify-center">
              <div className="w-20 h-20 bg-white rounded-full border-2 border-slate-300 shadow-sm flex items-center justify-center">
                {spoonStacked && <span className="text-xl">🥄</span>}
              </div>
              {cupPicked && <span className="absolute -top-2 -right-2 text-xl">🥛</span>}
            </div>
          )}
          {inSink && (
            <span className="text-xs font-bold text-emerald-700 mt-2">✨ Table Clean!</span>
          )}
        </div>

        {/* Arrow in middle */}
        <div className="text-2xl text-teal-600 animate-pulse">
          ➡️
        </div>

        {/* Right: Kitchen Sink Basin */}
        <div className="w-40 sm:w-48 h-36 bg-white rounded-3xl border-4 border-sky-300 flex flex-col items-center justify-center p-2 shadow-lg relative">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-slate-300 border-2 border-slate-400" />
          <span className="text-[11px] font-black text-sky-900 mb-1">🚰 Kitchen Sink</span>
          {inSink ? (
            <div className="relative flex flex-col items-center justify-center">
              <div className="w-18 h-18 bg-white rounded-full border-2 border-sky-400 shadow-inner flex items-center justify-center">
                <span className="text-xl">🍽️</span>
                {rinsed && <Sparkles className="w-4 h-4 text-sky-500 absolute -top-1 -right-1" />}
              </div>
              {rinsed && <span className="text-[10px] font-black text-sky-600 mt-1">Rinsed Clean!</span>}
            </div>
          ) : (
            <div className="w-16 h-16 rounded-2xl border-2 border-dashed border-sky-300 flex items-center justify-center text-xs text-sky-400 font-bold">
              Place here
            </div>
          )}
        </div>
      </div>

      {/* Bottom Interactive Steps */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3 sm:p-4 border-2 border-sky-200 shadow-md flex items-center justify-around gap-2 sm:gap-4 z-10">
        <motion.button
          type="button"
          onClick={handlePickCup}
          animate={wobbleItem === 'cup' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 0 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 0 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 0 ? 'bg-sky-50 border-sky-400 shadow-lg ring-4 ring-sky-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl shadow-xs">
            🥛
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 0 ? '👉 Pick Cup' : 'Cup'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleStackSpoon}
          animate={wobbleItem === 'spoon' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 1 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 1 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 1 ? 'bg-sky-50 border-sky-400 shadow-lg ring-4 ring-sky-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl shadow-xs">
            🥄
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 1 ? '👉 Stack Spoon' : 'Spoon'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleCarryToSink}
          animate={wobbleItem === 'carry' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 2 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 2 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 2 ? 'bg-sky-50 border-sky-400 shadow-lg ring-4 ring-sky-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-teal-100 flex items-center justify-center text-2xl shadow-xs">
            🚶🍽️
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 2 ? '👉 Carry to Sink' : 'Sink'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleRinsePlate}
          animate={wobbleItem === 'rinse' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 3 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 3 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 3 ? 'bg-sky-50 border-sky-400 shadow-lg ring-4 ring-sky-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-cyan-100 flex items-center justify-center text-2xl shadow-xs">
            💧
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 3 ? '👉 Rinse Clean' : 'Rinse'}
          </span>
        </motion.button>
      </div>
    </div>
  );
};
