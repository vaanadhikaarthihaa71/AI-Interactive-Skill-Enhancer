import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check } from 'lucide-react';
import { playGameSound } from '../../../utils/audio';

interface LevelSceneProps {
  onStepComplete: (stepIndex: number) => void;
  onLevelComplete: () => void;
  currentStep: number;
}

export const EatProperlyScene: React.FC<LevelSceneProps> = ({
  onStepComplete,
  onLevelComplete,
  currentStep,
}) => {
  const [hasSpoon, setHasSpoon] = useState(false);
  const [bitesLeft, setBitesLeft] = useState([true, true, true]); // rice, veggie, fruit
  const [drankWater, setDrankWater] = useState(false);
  const [wipedMouth, setWipedMouth] = useState(false);
  const [wobbleItem, setWobbleItem] = useState<string | null>(null);

  const triggerWobble = (itemId: string) => {
    playGameSound('wobble');
    setWobbleItem(itemId);
    setTimeout(() => setWobbleItem(null), 400);
  };

  const handlePickSpoon = () => {
    if (currentStep === 0) {
      playGameSound('snap');
      playGameSound('sparkle');
      setHasSpoon(true);
      onStepComplete(0);
    } else {
      triggerWobble('spoon');
    }
  };

  const handleEatBite = (index: number) => {
    if (currentStep === 1) {
      playGameSound('pop');
      const updated = [...bitesLeft];
      updated[index] = false;
      setBitesLeft(updated);

      if (updated.every(b => !b)) {
        playGameSound('sparkle');
        onStepComplete(1);
      }
    } else {
      triggerWobble('plate');
    }
  };

  const handleDrinkWater = () => {
    if (currentStep === 2) {
      playGameSound('water');
      playGameSound('sparkle');
      setDrankWater(true);
      onStepComplete(2);
    } else {
      triggerWobble('water');
    }
  };

  const handleWipeNapkin = () => {
    if (currentStep === 3) {
      playGameSound('snap');
      playGameSound('win');
      setWipedMouth(true);
      onStepComplete(3);
      setTimeout(() => {
        onLevelComplete();
      }, 600);
    } else {
      triggerWobble('napkin');
    }
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[460px] bg-gradient-to-b from-emerald-50 via-teal-50 to-cyan-100 rounded-3xl sm:rounded-[36px] border-4 border-emerald-200 overflow-hidden p-4 sm:p-6 flex flex-col justify-between select-none">
      {/* Visual Sequence Guide */}
      <div className="flex items-center justify-center gap-2 sm:gap-4 z-10">
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 0 ? 'bg-emerald-600 text-white scale-105 ring-4 ring-emerald-200' : currentStep > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🥄 Spoon</span>
          {currentStep > 0 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 1 ? 'bg-emerald-600 text-white scale-105 ring-4 ring-emerald-200' : currentStep > 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🥦 Eat Food</span>
          {currentStep > 1 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 2 ? 'bg-emerald-600 text-white scale-105 ring-4 ring-emerald-200' : currentStep > 2 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🥛 Sip Water</span>
          {currentStep > 2 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 3 ? 'bg-emerald-600 text-white scale-105 ring-4 ring-emerald-200' : wipedMouth ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🧻 Napkin</span>
          {wipedMouth && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
      </div>

      {/* Main Dining Stage: Character Smiling & Meal Plate */}
      <div className="relative flex-1 flex items-center justify-around z-10 my-2">
        {/* Friendly Character */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-amber-200 border-3 border-amber-300 flex flex-col items-center justify-center shadow-md">
            <div className="flex gap-4 mb-1">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
              <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
            </div>
            <div className="w-6 h-3 bg-rose-600 rounded-full flex items-center justify-center">
              <div className="w-4 h-1 bg-white rounded-full" />
            </div>
          </div>
          <div className="w-16 h-8 bg-teal-500 rounded-t-2xl mt-1 text-center text-[10px] text-white font-bold pt-1">
            Alex
          </div>
        </div>

        {/* Big Food Plate */}
        <div className="relative w-48 sm:w-56 h-40 sm:h-44 bg-white rounded-full border-6 border-amber-200 shadow-xl flex items-center justify-center p-3">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {/* Bite 1: Rice / Chapati */}
            <button
              type="button"
              onClick={() => handleEatBite(0)}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-all cursor-pointer ${
                bitesLeft[0] 
                  ? currentStep === 1 ? 'bg-amber-100 ring-2 ring-emerald-400 animate-bounce' : 'bg-amber-50' 
                  : 'opacity-20 bg-slate-100'
              }`}
            >
              {bitesLeft[0] ? '🍚' : '✨'}
            </button>

            {/* Bite 2: Veggies */}
            <button
              type="button"
              onClick={() => handleEatBite(1)}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-all cursor-pointer ${
                bitesLeft[1] 
                  ? currentStep === 1 ? 'bg-emerald-100 ring-2 ring-emerald-400 animate-bounce' : 'bg-emerald-50' 
                  : 'opacity-20 bg-slate-100'
              }`}
            >
              {bitesLeft[1] ? '🥦' : '✨'}
            </button>

            {/* Bite 3: Fruit Slice */}
            <button
              type="button"
              onClick={() => handleEatBite(2)}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-all cursor-pointer ${
                bitesLeft[2] 
                  ? currentStep === 1 ? 'bg-rose-100 ring-2 ring-emerald-400 animate-bounce' : 'bg-rose-50' 
                  : 'opacity-20 bg-slate-100'
              }`}
            >
              {bitesLeft[2] ? '🍎' : '✨'}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Table Cutlery & Tools */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3 sm:p-4 border-2 border-emerald-200 shadow-md flex items-center justify-around gap-2 sm:gap-4 z-10">
        <motion.button
          type="button"
          onClick={handlePickSpoon}
          animate={wobbleItem === 'spoon' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 0 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 0 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 0 ? 'bg-emerald-50 border-emerald-400 shadow-lg ring-4 ring-emerald-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl shadow-xs">
            🥄
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 0 ? '👉 Spoon' : 'Spoon'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleDrinkWater}
          animate={wobbleItem === 'water' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 2 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 2 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 2 ? 'bg-emerald-50 border-emerald-400 shadow-lg ring-4 ring-emerald-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl shadow-xs">
            🥛
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 2 ? '👉 Drink Water' : 'Water'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleWipeNapkin}
          animate={wobbleItem === 'napkin' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 3 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 3 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 3 ? 'bg-emerald-50 border-emerald-400 shadow-lg ring-4 ring-emerald-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center text-2xl shadow-xs">
            🧻
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 3 ? '👉 Wipe Mouth' : 'Napkin'}
          </span>
        </motion.button>
      </div>
    </div>
  );
};
