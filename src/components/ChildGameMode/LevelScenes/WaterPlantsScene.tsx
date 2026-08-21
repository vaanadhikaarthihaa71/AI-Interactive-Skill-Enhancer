import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check } from 'lucide-react';
import { playGameSound } from '../../../utils/audio';

interface LevelSceneProps {
  onStepComplete: (stepIndex: number) => void;
  onLevelComplete: () => void;
  currentStep: number;
}

export const WaterPlantsScene: React.FC<LevelSceneProps> = ({
  onStepComplete,
  onLevelComplete,
  currentStep,
}) => {
  const [canPicked, setCanPicked] = useState(false);
  const [canFilled, setCanFilled] = useState(false);
  const [pot1Watered, setPot1Watered] = useState(false);
  const [pot2Watered, setPot2Watered] = useState(false);
  const [pot3Watered, setPot3Watered] = useState(false);
  const [wobbleItem, setWobbleItem] = useState<string | null>(null);

  const triggerWobble = (itemId: string) => {
    playGameSound('wobble');
    setWobbleItem(itemId);
    setTimeout(() => setWobbleItem(null), 400);
  };

  const handlePickCan = () => {
    if (currentStep === 0) {
      playGameSound('snap');
      playGameSound('sparkle');
      setCanPicked(true);
      onStepComplete(0);
    } else {
      triggerWobble('can');
    }
  };

  const handleFillCan = () => {
    if (currentStep === 1) {
      playGameSound('water');
      playGameSound('sparkle');
      setCanFilled(true);
      onStepComplete(1);
    } else {
      triggerWobble('tap');
    }
  };

  const handleWaterPot1 = () => {
    if (currentStep === 2) {
      playGameSound('water');
      playGameSound('sparkle');
      setPot1Watered(true);
      onStepComplete(2);
    } else {
      triggerWobble('pot1');
    }
  };

  const handleWaterPot2And3 = (potNum: 2 | 3) => {
    if (currentStep === 3) {
      playGameSound('water');
      playGameSound('sparkle');
      if (potNum === 2) setPot2Watered(true);
      if (potNum === 3) setPot3Watered(true);

      const willBeAllDone = (potNum === 2 && pot3Watered) || (potNum === 3 && pot2Watered);
      if (willBeAllDone) {
        playGameSound('win');
        onStepComplete(3);
        setTimeout(() => {
          onLevelComplete();
        }, 800);
      }
    } else {
      triggerWobble('pots');
    }
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[460px] bg-gradient-to-b from-emerald-50 via-teal-50 to-green-100 rounded-3xl sm:rounded-[36px] border-4 border-emerald-200 overflow-hidden p-4 sm:p-6 flex flex-col justify-between select-none">
      {/* Visual Sequence Guide */}
      <div className="flex items-center justify-center gap-2 sm:gap-4 z-10">
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 0 ? 'bg-emerald-600 text-white scale-105 ring-4 ring-emerald-200' : currentStep > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🫖 Watering Can</span>
          {currentStep > 0 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 1 ? 'bg-emerald-600 text-white scale-105 ring-4 ring-emerald-200' : currentStep > 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🚰 Fill Water</span>
          {currentStep > 1 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 2 ? 'bg-emerald-600 text-white scale-105 ring-4 ring-emerald-200' : currentStep > 2 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🌱 Water Pot 1</span>
          {currentStep > 2 && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
        <div className={`px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all ${
          currentStep === 3 ? 'bg-emerald-600 text-white scale-105 ring-4 ring-emerald-200' : (pot2Watered && pot3Watered) ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🌸 Bloom Garden</span>
          {(pot2Watered && pot3Watered) && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </div>
      </div>

      {/* Main Interactive Garden Stage: 3 Flower Pots */}
      <div className="relative flex-1 flex items-center justify-around z-10 my-2">
        {/* Pot 1 */}
        <button
          type="button"
          onClick={handleWaterPot1}
          className={`flex flex-col items-center cursor-pointer transition-all ${
            currentStep === 2 ? 'animate-bounce' : ''
          }`}
        >
          <div className="w-20 h-20 bg-amber-800 rounded-b-3xl rounded-t-lg border-4 border-amber-900 shadow-md flex items-center justify-center relative">
            {pot1Watered ? (
              <span className="text-3xl -mt-8 animate-bounce">🌿</span>
            ) : (
              <span className="text-xl -mt-4 opacity-50">🥀</span>
            )}
            {pot1Watered && <Sparkles className="w-4 h-4 text-yellow-300 absolute -top-4 -right-2" />}
          </div>
          <span className="text-[10px] font-black text-amber-950 mt-1">Pot 1</span>
        </button>

        {/* Pot 2 */}
        <button
          type="button"
          onClick={() => handleWaterPot2And3(2)}
          className={`flex flex-col items-center cursor-pointer transition-all ${
            currentStep === 3 && !pot2Watered ? 'animate-bounce' : ''
          }`}
        >
          <div className="w-20 h-20 bg-amber-800 rounded-b-3xl rounded-t-lg border-4 border-amber-900 shadow-md flex items-center justify-center relative">
            {pot2Watered ? (
              <span className="text-4xl -mt-10 animate-bounce">🌻</span>
            ) : (
              <span className="text-xl -mt-4 opacity-50">🥀</span>
            )}
            {pot2Watered && <span className="text-lg absolute -top-6 -left-2 animate-pulse">🦋</span>}
          </div>
          <span className="text-[10px] font-black text-amber-950 mt-1">Pot 2</span>
        </button>

        {/* Pot 3 */}
        <button
          type="button"
          onClick={() => handleWaterPot2And3(3)}
          className={`flex flex-col items-center cursor-pointer transition-all ${
            currentStep === 3 && !pot3Watered ? 'animate-bounce' : ''
          }`}
        >
          <div className="w-20 h-20 bg-amber-800 rounded-b-3xl rounded-t-lg border-4 border-amber-900 shadow-md flex items-center justify-center relative">
            {pot3Watered ? (
              <span className="text-4xl -mt-10 animate-bounce">🌸</span>
            ) : (
              <span className="text-xl -mt-4 opacity-50">🥀</span>
            )}
            {pot3Watered && <span className="text-lg absolute -top-6 -right-2 animate-pulse">🦋</span>}
          </div>
          <span className="text-[10px] font-black text-amber-950 mt-1">Pot 3</span>
        </button>
      </div>

      {/* Bottom Garden Tools */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3 sm:p-4 border-2 border-emerald-200 shadow-md flex items-center justify-around gap-2 sm:gap-4 z-10">
        <motion.button
          type="button"
          onClick={handlePickCan}
          animate={wobbleItem === 'can' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 0 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 0 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 0 ? 'bg-emerald-50 border-emerald-400 shadow-lg ring-4 ring-emerald-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-2xl shadow-xs">
            🫖
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 0 ? '👉 Pick Can' : 'Can'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleFillCan}
          animate={wobbleItem === 'tap' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 1 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 1 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 1 ? 'bg-emerald-50 border-emerald-400 shadow-lg ring-4 ring-emerald-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl shadow-xs">
            🚰
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 1 ? '👉 Fill Water' : 'Garden Tap'}
          </span>
        </motion.button>

        <div className="flex flex-col items-center p-2 rounded-2xl bg-green-50 border-2 border-green-200">
          <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-2xl shadow-xs">
            {canFilled ? '💧' : '🌱'}
          </div>
          <span className="text-[10px] sm:text-xs font-black text-green-800">
            {currentStep >= 2 ? '👉 Tap Pots!' : 'Water Pots'}
          </span>
        </div>
      </div>
    </div>
  );
};
