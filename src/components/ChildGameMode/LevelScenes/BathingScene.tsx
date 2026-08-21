import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check, Droplets } from 'lucide-react';
import { playGameSound } from '../../../utils/audio';

interface LevelSceneProps {
  onStepComplete: (stepIndex: number) => void;
  onLevelComplete: () => void;
  currentStep: number;
}

export const BathingScene: React.FC<LevelSceneProps> = ({
  onStepComplete,
  onLevelComplete,
  currentStep,
}) => {
  const [showerOn, setShowerOn] = useState(false);
  const [spongeBubbly, setSpongeBubbly] = useState(false);
  const [mudSpots, setMudSpots] = useState([true, true, true]);
  const [bodyRinsed, setBodyRinsed] = useState(false);
  const [towelWrapped, setTowelWrapped] = useState(false);
  const [wobbleItem, setWobbleItem] = useState<string | null>(null);

  const triggerWobble = (itemId: string) => {
    playGameSound('wobble');
    setWobbleItem(itemId);
    setTimeout(() => setWobbleItem(null), 400);
  };

  const handleShowerTap = () => {
    if (currentStep === 0) {
      playGameSound('water');
      setShowerOn(true);
      onStepComplete(0);
    } else {
      triggerWobble('shower');
    }
  };

  const handleSoapSponge = () => {
    if (currentStep === 1) {
      playGameSound('pop');
      playGameSound('sparkle');
      setSpongeBubbly(true);
      onStepComplete(1);
    } else {
      triggerWobble('sponge');
    }
  };

  const handleCleanMudSpot = (index: number) => {
    if (currentStep === 2) {
      playGameSound('scrub');
      const updated = [...mudSpots];
      updated[index] = false;
      setMudSpots(updated);

      if (updated.every(m => !m)) {
        playGameSound('sparkle');
        onStepComplete(2);
      }
    } else {
      triggerWobble('body');
    }
  };

  const handleRinseBody = () => {
    if (currentStep === 3) {
      playGameSound('water');
      playGameSound('sparkle');
      setBodyRinsed(true);
      onStepComplete(3);
    } else {
      triggerWobble('rinse');
    }
  };

  const handleWrapTowel = () => {
    if (currentStep === 4) {
      playGameSound('snap');
      playGameSound('win');
      setTowelWrapped(true);
      onStepComplete(4);
      setTimeout(() => {
        onLevelComplete();
      }, 600);
    } else {
      triggerWobble('towel');
    }
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[460px] bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-100 rounded-3xl sm:rounded-[36px] border-4 border-purple-200 overflow-hidden p-4 sm:p-6 flex flex-col justify-between select-none">
      {/* Visual Sequence Guide */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-3 z-10 flex-wrap">
        <div className={`px-2.5 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 0 ? 'bg-purple-600 text-white scale-105 ring-4 ring-purple-200' : currentStep > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🚿 Shower</span>
          {currentStep > 0 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2.5 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 1 ? 'bg-purple-600 text-white scale-105 ring-4 ring-purple-200' : currentStep > 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🧽 Sponge</span>
          {currentStep > 1 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2.5 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 2 ? 'bg-purple-600 text-white scale-105 ring-4 ring-purple-200' : currentStep > 2 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🫧 Wash</span>
          {currentStep > 2 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2.5 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 3 ? 'bg-purple-600 text-white scale-105 ring-4 ring-purple-200' : currentStep > 3 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>💧 Rinse</span>
          {currentStep > 3 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2.5 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 4 ? 'bg-purple-600 text-white scale-105 ring-4 ring-purple-200' : towelWrapped ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🛁 Towel</span>
          {towelWrapped && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
      </div>

      {/* Main Interactive Bathtub & Character Stage */}
      <div className="relative flex-1 flex items-center justify-center z-10 my-2">
        {/* Bathtub */}
        <div className="relative w-72 sm:w-80 h-44 sm:h-48 bg-white rounded-b-[40px] rounded-t-3xl border-4 border-indigo-300 shadow-xl flex flex-col items-center justify-center p-3">
          {/* Shower Head overhead */}
          <div className="absolute -top-10 left-8 flex flex-col items-center">
            <div className="w-10 h-6 bg-slate-300 rounded-t-full border-2 border-slate-400" />
            {showerOn && (
              <div className="flex gap-1 mt-1">
                <span className="text-cyan-400 animate-bounce">💧</span>
                <span className="text-cyan-400 animate-bounce delay-100">💧</span>
                <span className="text-cyan-400 animate-bounce delay-200">💧</span>
              </div>
            )}
          </div>

          {/* Rubber Ducky in Tub */}
          <div className="absolute right-4 bottom-4 text-3xl animate-bounce">
            🦆
          </div>

          {/* Character in Tub */}
          <div className="relative flex flex-col items-center">
            {/* Head */}
            <div className="w-16 h-16 rounded-full bg-amber-200 border-2 border-amber-300 flex flex-col items-center justify-center shadow-xs">
              <div className="flex gap-4 mb-1">
                <div className="w-2 h-2 rounded-full bg-slate-800" />
                <div className="w-2 h-2 rounded-full bg-slate-800" />
              </div>
              <div className="w-4 h-2 border-b-2 border-slate-700 rounded-full" />
            </div>

            {/* Body / Mud spots */}
            <div className={`relative w-28 h-20 rounded-t-3xl border-2 border-amber-300 flex items-center justify-around p-2 transition-all ${
              towelWrapped ? 'bg-amber-400 border-amber-500' : 'bg-amber-200'
            }`}>
              {towelWrapped ? (
                <div className="flex flex-col items-center">
                  <span className="text-2xl">✨</span>
                  <span className="text-[10px] font-black text-amber-900">Warm & Clean!</span>
                </div>
              ) : (
                mudSpots.map((isMuddy, idx) => (
                  <button
                    key={`mud_${idx}`}
                    type="button"
                    onClick={() => handleCleanMudSpot(idx)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      isMuddy 
                        ? spongeBubbly ? 'bg-amber-700 text-white ring-2 ring-purple-400 animate-bounce' : 'bg-amber-600 text-white' 
                        : 'bg-cyan-100'
                    }`}
                  >
                    {isMuddy ? (
                      <span className="text-xs">🐾</span>
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-cyan-500 fill-cyan-400" />
                    )}
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Tools */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3 sm:p-4 border-2 border-purple-200 shadow-md flex items-center justify-around gap-2 sm:gap-4 z-10">
        <motion.button
          type="button"
          onClick={handleShowerTap}
          animate={wobbleItem === 'shower' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 0 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 0 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 0 ? 'bg-purple-50 border-purple-400 shadow-lg ring-4 ring-purple-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-2xl shadow-xs">
            🚿
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 0 ? '👉 Turn Shower' : 'Shower'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleSoapSponge}
          animate={wobbleItem === 'sponge' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 1 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 1 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 1 ? 'bg-purple-50 border-purple-400 shadow-lg ring-4 ring-purple-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-2xl bg-teal-100 flex items-center justify-center text-2xl shadow-xs">
            🧽
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 1 ? '👉 Soap Sponge' : 'Sponge'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleRinseBody}
          animate={wobbleItem === 'rinse' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 3 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 3 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 3 ? 'bg-purple-50 border-purple-400 shadow-lg ring-4 ring-purple-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl shadow-xs">
            💧
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 3 ? '👉 Rinse Body' : 'Rinse'}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleWrapTowel}
          animate={wobbleItem === 'towel' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 4 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 4 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 4 ? 'bg-amber-50 border-amber-400 shadow-lg ring-4 ring-amber-300' : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl shadow-xs">
            🛁
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 4 ? '👉 Cozy Towel' : 'Towel'}
          </span>
        </motion.button>
      </div>
    </div>
  );
};
