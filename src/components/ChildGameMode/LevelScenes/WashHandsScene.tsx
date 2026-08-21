import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check, Droplets } from 'lucide-react';
import { playGameSound } from '../../../utils/audio';

interface LevelSceneProps {
  onStepComplete: (stepIndex: number) => void;
  onLevelComplete: () => void;
  currentStep: number;
}

export const WashHandsScene: React.FC<LevelSceneProps> = ({
  onStepComplete,
  onLevelComplete,
  currentStep,
}) => {
  const [waterFlowing, setWaterFlowing] = useState(false);
  const [hasSoap, setHasSoap] = useState(false);
  const [germs, setGerms] = useState([true, true, true, true]);
  const [handsRinsed, setHandsRinsed] = useState(false);
  const [handsDried, setHandsDried] = useState(false);
  const [wobbleItem, setWobbleItem] = useState<string | null>(null);

  const triggerWobble = (itemId: string) => {
    playGameSound('wobble');
    setWobbleItem(itemId);
    setTimeout(() => setWobbleItem(null), 400);
  };

  const handleFaucetTap = () => {
    if (currentStep === 0) {
      playGameSound('water');
      setWaterFlowing(true);
      onStepComplete(0);
    } else {
      triggerWobble('faucet');
    }
  };

  const handleSoapPump = () => {
    if (currentStep === 1) {
      playGameSound('pop');
      playGameSound('sparkle');
      setHasSoap(true);
      onStepComplete(1);
    } else {
      triggerWobble('soap');
    }
  };

  const handleScrubGerm = (index: number) => {
    if (currentStep === 2) {
      playGameSound('scrub');
      const updated = [...germs];
      updated[index] = false;
      setGerms(updated);

      if (updated.every(g => !g)) {
        playGameSound('sparkle');
        onStepComplete(2);
      }
    } else {
      triggerWobble('hands');
    }
  };

  const handleRinseHands = () => {
    if (currentStep === 3) {
      playGameSound('water');
      playGameSound('sparkle');
      setHandsRinsed(true);
      onStepComplete(3);
    } else {
      triggerWobble('rinse');
    }
  };

  const handleDryTowel = () => {
    if (currentStep === 4) {
      playGameSound('snap');
      playGameSound('win');
      setHandsDried(true);
      onStepComplete(4);
      setTimeout(() => {
        onLevelComplete();
      }, 600);
    } else {
      triggerWobble('towel');
    }
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[460px] bg-gradient-to-b from-sky-50 via-blue-50 to-indigo-100 rounded-3xl sm:rounded-[36px] border-4 border-sky-200 overflow-hidden p-4 sm:p-6 flex flex-col justify-between select-none">
      {/* Visual Sequence Guide */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-3 z-10 flex-wrap">
        <div className={`px-2.5 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 0 ? 'bg-sky-500 text-white scale-105 ring-4 ring-sky-200' : currentStep > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🚰 Tap Water</span>
          {currentStep > 0 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2.5 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 1 ? 'bg-sky-500 text-white scale-105 ring-4 ring-sky-200' : currentStep > 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🧼 Soap</span>
          {currentStep > 1 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2.5 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 2 ? 'bg-sky-500 text-white scale-105 ring-4 ring-sky-200' : currentStep > 2 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🫧 Scrub</span>
          {currentStep > 2 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2.5 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 3 ? 'bg-sky-500 text-white scale-105 ring-4 ring-sky-200' : currentStep > 3 ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>💧 Rinse</span>
          {currentStep > 3 && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
        <div className={`px-2.5 py-1 rounded-2xl flex items-center gap-1 text-[11px] sm:text-xs font-black transition-all ${
          currentStep === 4 ? 'bg-sky-500 text-white scale-105 ring-4 ring-sky-200' : handsDried ? 'bg-emerald-100 text-emerald-800' : 'bg-white/80 text-slate-400'
        }`}>
          <span>🧣 Dry</span>
          {handsDried && <Check className="w-3 h-3 text-emerald-600" />}
        </div>
      </div>

      {/* Main Interactive Stage: Sink Basin with Hands */}
      <div className="relative flex-1 flex items-center justify-center z-10 my-2">
        <div className="relative w-72 sm:w-80 h-48 sm:h-52 bg-white rounded-[40px] border-4 border-sky-300 shadow-xl flex flex-col items-center justify-center p-4">
          {/* Water Faucet at top */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-slate-300 border-2 border-slate-400 shadow-sm" />
            <div className="w-4 h-6 bg-slate-300 border-x border-slate-400" />
            {waterFlowing && (
              <motion.div 
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 0.6 }}
                className="w-2.5 h-16 bg-sky-400/80 rounded-full blur-[0.5px]" 
              />
            )}
          </div>

          {/* Interactive Hands in Basin */}
          <div className="relative flex gap-4 mt-4">
            {/* Left Hand */}
            <div className="relative w-24 h-28 bg-amber-200 rounded-3xl border-3 border-amber-300 flex items-center justify-center shadow-md">
              <div className="absolute -top-3 left-3 w-4 h-8 bg-amber-200 rounded-full border-t border-amber-300" />
              <div className="absolute -top-4 left-8 w-4 h-9 bg-amber-200 rounded-full border-t border-amber-300" />
              <div className="absolute -top-3 right-3 w-4 h-8 bg-amber-200 rounded-full border-t border-amber-300" />
              <div className="absolute top-6 -left-3 w-8 h-4 bg-amber-200 rounded-full border-l border-amber-300" />

              {/* Germ 0 & 1 */}
              <div className="flex flex-col gap-2 z-10">
                {[0, 1].map(idx => (
                  <button
                    key={`germ_${idx}`}
                    type="button"
                    onClick={() => handleScrubGerm(idx)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      germs[idx] 
                        ? hasSoap ? 'bg-amber-400 ring-2 ring-rose-400 animate-bounce' : 'bg-rose-300' 
                        : 'bg-cyan-100'
                    }`}
                  >
                    {germs[idx] ? (
                      <span className="text-xs">🦠</span>
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Hand */}
            <div className="relative w-24 h-28 bg-amber-200 rounded-3xl border-3 border-amber-300 flex items-center justify-center shadow-md">
              <div className="absolute -top-3 left-3 w-4 h-8 bg-amber-200 rounded-full border-t border-amber-300" />
              <div className="absolute -top-4 left-8 w-4 h-9 bg-amber-200 rounded-full border-t border-amber-300" />
              <div className="absolute -top-3 right-3 w-4 h-8 bg-amber-200 rounded-full border-t border-amber-300" />
              <div className="absolute top-6 -right-3 w-8 h-4 bg-amber-200 rounded-full border-r border-amber-300" />

              {/* Germ 2 & 3 */}
              <div className="flex flex-col gap-2 z-10">
                {[2, 3].map(idx => (
                  <button
                    key={`germ_${idx}`}
                    type="button"
                    onClick={() => handleScrubGerm(idx)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      germs[idx] 
                        ? hasSoap ? 'bg-amber-400 ring-2 ring-rose-400 animate-bounce' : 'bg-rose-300' 
                        : 'bg-cyan-100'
                    }`}
                  >
                    {germs[idx] ? (
                      <span className="text-xs">🦠</span>
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Soap lather bubble effects */}
            {hasSoap && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <span className="text-2xl animate-pulse">🫧</span>
                <span className="text-xl animate-bounce">🫧</span>
                <span className="text-2xl animate-pulse">🫧</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Interactive Tools */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3 sm:p-4 border-2 border-sky-200 shadow-md flex items-center justify-around gap-2 sm:gap-4 z-10">
        {/* Tool 1: Faucet */}
        <motion.button
          type="button"
          onClick={handleFaucetTap}
          animate={wobbleItem === 'faucet' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 0 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 0 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 0
              ? 'bg-sky-50 border-sky-400 shadow-lg ring-4 ring-sky-200'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-2xl bg-sky-100 flex items-center justify-center text-2xl shadow-xs">
            🚰
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 0 ? '👉 Tap Tap' : 'Water'}
          </span>
        </motion.button>

        {/* Tool 2: Soap Dispenser */}
        <motion.button
          type="button"
          onClick={handleSoapPump}
          animate={wobbleItem === 'soap' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 1 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 1 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 1
              ? 'bg-sky-50 border-sky-400 shadow-lg ring-4 ring-sky-200'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-2xl bg-teal-100 flex items-center justify-center text-2xl shadow-xs">
            🧼
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 1 ? '👉 Pump Soap' : 'Soap'}
          </span>
        </motion.button>

        {/* Tool 3: Rinse under water */}
        <motion.button
          type="button"
          onClick={handleRinseHands}
          animate={wobbleItem === 'rinse' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 3 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 3 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 3
              ? 'bg-sky-50 border-sky-400 shadow-lg ring-4 ring-sky-200'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl shadow-xs">
            💧
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 3 ? '👉 Rinse Clean' : 'Rinse'}
          </span>
        </motion.button>

        {/* Tool 4: Soft Towel */}
        <motion.button
          type="button"
          onClick={handleDryTowel}
          animate={wobbleItem === 'towel' ? { x: [-8, 8, -6, 6, 0] } : currentStep === 4 ? { scale: [1, 1.08, 1] } : {}}
          transition={{ repeat: currentStep === 4 ? Infinity : 0, duration: 1.2 }}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all cursor-pointer ${
            currentStep === 4
              ? 'bg-amber-50 border-amber-400 shadow-lg ring-4 ring-amber-300'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl shadow-xs">
            🧣
          </div>
          <span className="text-[10px] sm:text-xs font-black text-slate-800">
            {currentStep === 4 ? '👉 Dry Hands' : 'Towel'}
          </span>
        </motion.button>
      </div>
    </div>
  );
};
