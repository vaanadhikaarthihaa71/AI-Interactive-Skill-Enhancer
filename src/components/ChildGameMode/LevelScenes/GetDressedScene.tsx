import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check } from 'lucide-react';
import { playGameSound } from '../../../utils/audio';

interface LevelSceneProps {
  onStepComplete: (stepIndex: number) => void;
  onLevelComplete: () => void;
  currentStep: number;
}

export const GetDressedScene: React.FC<LevelSceneProps> = ({
  onStepComplete,
  onLevelComplete,
  currentStep,
}) => {
  const [hasVest, setHasVest] = useState(false);
  const [hasShirt, setHasShirt] = useState(false);
  const [hasPants, setHasPants] = useState(false);
  const [hasSocks, setHasSocks] = useState(false);
  const [hasShoes, setHasShoes] = useState(false);
  const [wobbleItem, setWobbleItem] = useState<string | null>(null);

  const triggerWobble = (itemId: string) => {
    playGameSound('wobble');
    setWobbleItem(itemId);
    setTimeout(() => setWobbleItem(null), 400);
  };

  const handleDressItem = (itemKey: 'vest' | 'shirt' | 'pants' | 'socks' | 'shoes', requiredStep: number) => {
    if (currentStep === requiredStep) {
      playGameSound('snap');
      playGameSound('sparkle');

      if (itemKey === 'vest') setHasVest(true);
      if (itemKey === 'shirt') setHasShirt(true);
      if (itemKey === 'pants') setHasPants(true);
      if (itemKey === 'socks') setHasSocks(true);
      if (itemKey === 'shoes') {
        setHasShoes(true);
        playGameSound('win');
      }

      onStepComplete(requiredStep);

      if (requiredStep === 4) {
        setTimeout(() => {
          onLevelComplete();
        }, 600);
      }
    } else {
      triggerWobble(itemKey);
    }
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[460px] bg-gradient-to-b from-amber-50 via-orange-50 to-rose-100 rounded-3xl sm:rounded-[36px] border-4 border-amber-200 overflow-hidden p-4 sm:p-6 flex flex-col justify-between select-none">
      {/* Visual Sequence Guide */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 z-10 flex-wrap">
        <div className={`px-2 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 0 ? 'bg-amber-500 text-white scale-105 ring-4 ring-amber-200' : currentStep > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🎽 Vest</span>
          {currentStep > 0 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 1 ? 'bg-amber-500 text-white scale-105 ring-4 ring-amber-200' : currentStep > 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>👕 Shirt</span>
          {currentStep > 1 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 2 ? 'bg-amber-500 text-white scale-105 ring-4 ring-amber-200' : currentStep > 2 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🩳 Pants</span>
          {currentStep > 2 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 3 ? 'bg-amber-500 text-white scale-105 ring-4 ring-amber-200' : currentStep > 3 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🧦 Socks</span>
          {currentStep > 3 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 4 ? 'bg-amber-500 text-white scale-105 ring-4 ring-amber-200' : hasShoes ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>👟 Shoes</span>
          {hasShoes && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
      </div>

      {/* Main Interactive Stage: Character Getting Dressed */}
      <div className="relative flex-1 flex items-center justify-center z-10 my-1">
        <div className="relative flex flex-col items-center">
          {/* Head */}
          <div className="w-16 h-16 rounded-full bg-amber-200 border-2 border-amber-300 flex flex-col items-center justify-center shadow-md z-20">
            <div className="flex gap-4 mb-1">
              <div className="w-2 h-2 rounded-full bg-slate-800" />
              <div className="w-2 h-2 rounded-full bg-slate-800" />
            </div>
            <div className="w-4 h-2 border-b-2 border-slate-700 rounded-full" />
          </div>

          {/* Torso / Shirt */}
          <div className={`w-24 h-20 rounded-2xl border-2 transition-all flex items-center justify-center -mt-2 z-10 ${
            hasShirt 
              ? 'bg-sky-500 border-sky-600 text-white shadow-md' 
              : hasVest 
              ? 'bg-white border-slate-300 shadow-sm' 
              : 'bg-amber-200 border-amber-300'
          }`}>
            {hasShirt ? (
              <span className="text-xl">⭐</span>
            ) : hasVest ? (
              <span className="text-xs font-bold text-slate-400">Vest</span>
            ) : null}
          </div>

          {/* Pants */}
          <div className={`w-22 h-16 rounded-b-2xl border-2 transition-all flex items-center justify-center -mt-1 ${
            hasPants 
              ? 'bg-indigo-600 border-indigo-700 shadow-md' 
              : 'bg-amber-200 border-amber-300'
          }`} />

          {/* Legs & Feet */}
          <div className="flex gap-6 mt-1">
            {/* Left Foot */}
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs ${
              hasShoes ? 'bg-rose-500 text-white' : hasSocks ? 'bg-yellow-200' : 'bg-amber-200'
            }`}>
              {hasShoes ? '👟' : hasSocks ? '🧦' : ''}
            </div>
            {/* Right Foot */}
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs ${
              hasShoes ? 'bg-rose-500 text-white' : hasSocks ? 'bg-yellow-200' : 'bg-amber-200'
            }`}>
              {hasShoes ? '👟' : hasSocks ? '🧦' : ''}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Clothing Rack Tools */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-2.5 sm:p-3.5 border-2 border-amber-200 shadow-md flex items-center justify-around gap-1.5 sm:gap-3 z-10">
        <motion.button
          type="button"
          onClick={() => handleDressItem('vest', 0)}
          animate={wobbleItem === 'vest' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 0 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 0 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center p-1.5 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 0 ? 'bg-amber-50 border-amber-400 shadow-md ring-4 ring-amber-200' : hasVest ? 'opacity-50 bg-slate-50' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl shadow-xs">
            🎽
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">1. Vest</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => handleDressItem('shirt', 1)}
          animate={wobbleItem === 'shirt' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 1 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 1 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center p-1.5 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 1 ? 'bg-amber-50 border-amber-400 shadow-md ring-4 ring-amber-200' : hasShirt ? 'opacity-50 bg-slate-50' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-2xl bg-sky-100 flex items-center justify-center text-2xl shadow-xs">
            👕
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">2. Shirt</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => handleDressItem('pants', 2)}
          animate={wobbleItem === 'pants' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 2 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 2 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center p-1.5 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 2 ? 'bg-amber-50 border-amber-400 shadow-md ring-4 ring-amber-200' : hasPants ? 'opacity-50 bg-slate-50' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-2xl shadow-xs">
            🩳
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">3. Pants</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => handleDressItem('socks', 3)}
          animate={wobbleItem === 'socks' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 3 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 3 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center p-1.5 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 3 ? 'bg-amber-50 border-amber-400 shadow-md ring-4 ring-amber-200' : hasSocks ? 'opacity-50 bg-slate-50' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-2xl bg-yellow-100 flex items-center justify-center text-2xl shadow-xs">
            🧦
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">4. Socks</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => handleDressItem('shoes', 4)}
          animate={wobbleItem === 'shoes' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 4 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 4 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center p-1.5 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 4 ? 'bg-rose-50 border-rose-400 shadow-md ring-4 ring-rose-300' : hasShoes ? 'opacity-50 bg-slate-50' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-2xl shadow-xs">
            👟
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">5. Shoes</span>
        </motion.button>
      </div>
    </div>
  );
};
