import React from 'react';
import { motion } from 'motion/react';

interface DailyTaskStepIllustrationProps {
  taskId: string;
  stepNumber: number;
  visualCueKey?: string;
  className?: string;
}

export const DailyTaskStepIllustration: React.FC<DailyTaskStepIllustrationProps> = ({
  taskId,
  stepNumber,
  className = '',
}) => {
  // 1. POTTY & TOILET TRAINING
  if (taskId === 'potty_training') {
    if (stepNumber === 1) {
      // Step 1: Notice Tummy Feeling & Tell Caregiver
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-sky-50 via-teal-50 to-emerald-50 rounded-3xl p-4 overflow-hidden border-2 border-teal-200 shadow-inner flex items-center justify-center ${className}`}>
          {/* Background Washroom door hint */}
          <div className="absolute right-6 top-6 w-20 h-40 bg-white/90 border-2 border-teal-300 rounded-t-2xl flex flex-col items-center pt-2 shadow-xs">
            <div className="w-4 h-4 rounded-full bg-teal-500 text-[9px] text-white flex items-center justify-center font-bold">🚻</div>
            <div className="text-[10px] font-black text-teal-800 mt-1">RESTROOM</div>
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400 absolute right-2 top-20 shadow-xs"></div>
          </div>

          {/* Calming Decorative Sun & Sparkles */}
          <div className="absolute left-6 top-4 text-2xl animate-pulse">✨</div>
          <div className="absolute left-1/3 top-6 text-xl opacity-60">💭</div>

          {/* Main Character Scene: Child noticing tummy & telling caregiver */}
          <div className="relative z-10 flex items-end gap-4 sm:gap-8">
            {/* Child with hand on tummy */}
            <div className="flex flex-col items-center">
              {/* Speech bubble */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ repeat: Infinity, repeatType: 'reverse', duration: 2 }}
                className="mb-2 bg-amber-300 text-amber-950 font-black text-xs sm:text-sm px-3.5 py-1.5 rounded-2xl shadow-md border border-amber-400 flex items-center gap-1.5"
              >
                <span>🗣️</span>
                <span>"Washroom please!"</span>
              </motion.div>

              {/* Child Body */}
              <div className="relative flex flex-col items-center">
                {/* Head */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFDFBA] border-3 border-amber-800/40 relative shadow-md flex items-center justify-center">
                  {/* Hair */}
                  <div className="absolute -top-1 w-14 h-6 bg-amber-900 rounded-t-full"></div>
                  {/* Eyes & Smile */}
                  <div className="flex gap-4 mt-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  </div>
                  <div className="absolute bottom-3 w-4 h-2 border-b-2 border-slate-800 rounded-full"></div>
                </div>

                {/* Shirt with gentle tummy alert glow */}
                <div className="w-20 h-16 sm:w-24 sm:h-20 bg-teal-500 rounded-t-2xl border-3 border-teal-700 relative flex items-center justify-center shadow-md">
                  {/* Hand resting on tummy with gentle pulse */}
                  <div className="w-8 h-8 rounded-full bg-amber-200 border-2 border-amber-500 absolute -bottom-1 flex items-center justify-center text-xs font-bold text-amber-900 animate-bounce">
                    ✋
                  </div>
                </div>

                {/* Shorts / Pants */}
                <div className="w-16 h-10 bg-indigo-600 rounded-b-xl border-2 border-indigo-800"></div>
              </div>
            </div>

            {/* Caregiver Smiling & Listening */}
            <div className="flex flex-col items-center opacity-90 hidden sm:flex">
              <div className="w-18 h-18 rounded-full bg-[#FFD3B5] border-3 border-amber-900/30 relative shadow-md flex items-center justify-center">
                {/* Hair */}
                <div className="absolute -top-2 w-16 h-8 bg-amber-950 rounded-t-full"></div>
                <div className="flex gap-4 mt-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                </div>
                <div className="absolute bottom-3 w-5 h-2.5 border-b-3 border-slate-800 rounded-full"></div>
              </div>
              <div className="w-24 h-24 bg-emerald-600 rounded-t-3xl border-3 border-emerald-800 relative flex items-center justify-center">
                <span className="text-white font-bold text-xs">Caregiver</span>
              </div>
            </div>
          </div>

          {/* Action Step Banner */}
          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-teal-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-teal-900">
            <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs">1</span>
            <span>Step 1: Notice Tummy Feeling → Tell Mom / Dad / Teacher</span>
          </div>
        </div>
      );
    }

    if (stepNumber === 2) {
      // Step 2: Lower Pants & Sit Down on Toilet
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-teal-50 via-sky-50 to-blue-50 rounded-3xl p-4 overflow-hidden border-2 border-sky-200 shadow-inner flex items-center justify-center ${className}`}>
          {/* Toilet Illustration */}
          <div className="relative z-10 flex items-center gap-6">
            {/* Toilet Model */}
            <div className="relative flex flex-col items-center">
              {/* Toilet Water Tank */}
              <div className="w-24 h-24 bg-white border-3 border-slate-300 rounded-t-2xl shadow-md flex flex-col items-center pt-2">
                <div className="w-5 h-5 rounded-full bg-slate-300 border border-slate-400 absolute right-3 top-3"></div>
                <span className="text-2xl mt-4">🚽</span>
              </div>
              {/* Toilet Seat Bowl */}
              <div className="w-32 h-20 bg-white border-4 border-slate-300 rounded-b-full shadow-lg flex items-center justify-center relative -mt-2">
                <div className="w-20 h-10 bg-sky-100 rounded-full border-2 border-sky-300 flex items-center justify-center">
                  <span className="text-xs font-bold text-sky-800">Clean Seat</span>
                </div>
              </div>
              {/* Footstool */}
              <div className="w-28 h-6 bg-amber-400 border-2 border-amber-600 rounded-md mt-2 flex items-center justify-center shadow-xs">
                <span className="text-[10px] font-black text-amber-950">🦶 Footstool (Relax Feet)</span>
              </div>
            </div>

            {/* Lower Pants Guide Visual */}
            <div className="flex flex-col items-center bg-white/90 p-3.5 rounded-2xl border-2 border-teal-300 shadow-sm max-w-[160px] text-center">
              <div className="text-3xl mb-1 animate-bounce">⬇️</div>
              <div className="w-16 h-10 bg-indigo-500 rounded-lg border-2 border-indigo-700 flex items-center justify-center text-white text-xs font-bold shadow-xs">
                Pants
              </div>
              <span className="text-[11px] font-black text-slate-800 mt-2">
                Lower pants & underpants to knees, then sit & relax
              </span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-sky-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-sky-900">
            <span className="w-5 h-5 rounded-full bg-sky-600 text-white flex items-center justify-center text-xs">2</span>
            <span>Step 2: Lower Pants & Sit Down on Toilet Seat</span>
          </div>
        </div>
      );
    }

    if (stepNumber === 3) {
      // Step 3: Wipe Gently Front to Back
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-amber-50 via-rose-50 to-teal-50 rounded-3xl p-4 overflow-hidden border-2 border-amber-200 shadow-inner flex items-center justify-center ${className}`}>
          <div className="relative z-10 flex items-center gap-6 sm:gap-10">
            {/* Toilet Roll on Dispenser */}
            <div className="flex flex-col items-center bg-white p-3.5 rounded-2xl border-2 border-amber-300 shadow-md">
              <div className="w-16 h-20 bg-slate-50 border-3 border-slate-300 rounded-xl relative flex flex-col items-center justify-center shadow-inner">
                <div className="w-8 h-8 rounded-full bg-amber-100 border-2 border-amber-300 flex items-center justify-center">
                  🧻
                </div>
                <div className="w-12 h-8 bg-white border-x-2 border-b-2 border-slate-300 absolute -bottom-4 rounded-b-md shadow-xs"></div>
              </div>
              <span className="text-xs font-black text-slate-800 mt-5">3 Sheets Paper</span>
            </div>

            {/* Front to Back Motion Arrow */}
            <div className="flex flex-col items-center bg-white/95 p-4 rounded-2xl border-2 border-teal-400 shadow-md">
              <div className="text-xs font-black text-teal-900 mb-2">GENTLE MOTION</div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold bg-teal-100 px-2 py-1 rounded-md text-teal-900">Front</span>
                <motion.div 
                  animate={{ x: [0, 15, 0] }} 
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="text-2xl text-teal-600 font-bold"
                >
                  ➡️
                </motion.div>
                <span className="text-xs font-bold bg-emerald-100 px-2 py-1 rounded-md text-emerald-900">Back</span>
              </div>
              <p className="text-[11px] text-slate-600 font-bold mt-2 text-center">
                Wipe gently from front to back until clean
              </p>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-amber-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-amber-900">
            <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs">3</span>
            <span>Step 3: Wipe Gently From Front to Back</span>
          </div>
        </div>
      );
    }

    if (stepNumber === 4) {
      // Step 4: Pull Up Pants & Flush Toilet
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-blue-50 via-cyan-50 to-teal-50 rounded-3xl p-4 overflow-hidden border-2 border-blue-200 shadow-inner flex items-center justify-center ${className}`}>
          <div className="relative z-10 flex items-center gap-6 sm:gap-10">
            {/* Pull Up Pants Visual */}
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-indigo-300 shadow-md">
              <div className="text-3xl mb-1 animate-bounce">⬆️</div>
              <div className="w-16 h-12 bg-indigo-600 rounded-lg border-2 border-indigo-800 flex items-center justify-center text-white text-xs font-bold shadow-xs">
                Pull Up
              </div>
              <span className="text-xs font-black text-slate-800 mt-2">Pants to Waist</span>
            </div>

            {/* Flush Button with Swirl Animation */}
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-cyan-400 shadow-md">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 border-3 border-white shadow-lg flex items-center justify-center text-2xl cursor-pointer">
                🌊
              </div>
              <span className="text-xs font-black text-cyan-900 mt-2">Press Flush Button</span>
              <span className="text-[10px] text-slate-500 font-bold">1 Gentle Push</span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-blue-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-blue-900">
            <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">4</span>
            <span>Step 4: Pull Up Pants & Press the Flush Button</span>
          </div>
        </div>
      );
    }

    // Step 5: Wash Hands with Soap & Dry with Towel
    return (
      <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-teal-50 via-emerald-50 to-sky-50 rounded-3xl p-4 overflow-hidden border-2 border-emerald-200 shadow-inner flex items-center justify-center ${className}`}>
        <div className="relative z-10 flex items-center gap-6 sm:gap-10">
          {/* Running Water & Soapy Hands */}
          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-teal-300 shadow-md">
            <div className="relative flex items-center justify-center">
              <span className="text-4xl">🧼</span>
              <div className="absolute -top-2 -right-2 text-lg animate-ping">🫧</div>
              <div className="absolute -bottom-1 -left-2 text-lg">🫧</div>
            </div>
            <span className="text-xs font-black text-teal-900 mt-2">20s Soap Bubbles</span>
          </div>

          {/* Soft Towel Drying */}
          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-emerald-300 shadow-md">
            <div className="w-16 h-16 bg-amber-100 border-2 border-amber-300 rounded-xl flex items-center justify-center text-3xl shadow-xs">
              🧖
            </div>
            <span className="text-xs font-black text-slate-800 mt-2">Dry with Towel</span>
          </div>
        </div>

        <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-emerald-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-900">
          <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">5</span>
          <span>Step 5: Wash Hands with Soap for 20 Seconds & Dry</span>
        </div>
      </div>
    );
  }

  // 2. EATING & TABLE MANNERS (SPOON, FORK, NAPKIN)
  if (taskId === 'eating_cutlery_skills') {
    if (stepNumber === 1) {
      // Step 1: Sit Straight & Place Napkin on Lap
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-orange-50 via-amber-50 to-yellow-50 rounded-3xl p-4 overflow-hidden border-2 border-amber-200 shadow-inner flex items-center justify-center ${className}`}>
          <div className="relative z-10 flex items-center gap-6 sm:gap-10">
            {/* Dining Table Setup */}
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-amber-300 shadow-md">
              <div className="w-24 h-16 bg-amber-700/80 rounded-t-xl border-2 border-amber-900 flex items-center justify-center relative shadow-inner">
                {/* Plate on table */}
                <div className="w-12 h-12 rounded-full bg-white border-2 border-slate-300 flex items-center justify-center text-lg shadow-xs">
                  🥗
                </div>
              </div>
              <span className="text-xs font-black text-amber-900 mt-2">Dining Table Ready</span>
            </div>

            {/* Napkin on Lap Illustration */}
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-orange-300 shadow-md">
              <div className="w-18 h-18 bg-orange-100 border-2 border-orange-400 rounded-2xl flex items-center justify-center text-3xl shadow-xs">
                🧣
              </div>
              <span className="text-xs font-black text-slate-800 mt-2">Cloth Napkin on Lap</span>
              <span className="text-[10px] text-slate-500 font-bold">Catches any drops</span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-amber-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-amber-900">
            <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs">1</span>
            <span>Step 1: Sit Straight & Place Napkin on Your Lap</span>
          </div>
        </div>
      );
    }

    if (stepNumber === 2) {
      // Step 2: Holding Spoon with 3-Finger Pencil Grip
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-teal-50 via-emerald-50 to-sky-50 rounded-3xl p-4 overflow-hidden border-2 border-teal-200 shadow-inner flex items-center justify-center ${className}`}>
          <div className="relative z-10 flex items-center gap-6 sm:gap-10">
            {/* Spoon Grip Visual */}
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-teal-400 shadow-md">
              <div className="relative flex items-center justify-center w-24 h-20 bg-teal-50 rounded-xl border border-teal-200">
                <span className="text-4xl">🥄</span>
                <div className="absolute -top-2 -right-1 text-xs font-black bg-teal-600 text-white px-2 py-0.5 rounded-full">
                  3 Fingers
                </div>
              </div>
              <span className="text-xs font-black text-teal-900 mt-2">Pencil Grip Spoon</span>
              <span className="text-[10px] text-slate-500 font-bold">Thumb + Index + Middle</span>
            </div>

            {/* Small Bites from Bowl */}
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-emerald-300 shadow-md">
              <div className="w-20 h-20 bg-emerald-50 rounded-xl border border-emerald-200 flex flex-col items-center justify-center">
                <span className="text-3xl">🥣</span>
                <span className="text-[10px] font-black text-emerald-800 mt-1">Small Scoop</span>
              </div>
              <span className="text-xs font-black text-slate-800 mt-2">Scoop Small Bites</span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-teal-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-teal-900">
            <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs">2</span>
            <span>Step 2: Hold Spoon with 3 Fingers & Scoop Small Bites</span>
          </div>
        </div>
      );
    }

    if (stepNumber === 3) {
      // Step 3: Using Fork to Spear Soft Foods
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-sky-50 via-indigo-50 to-blue-50 rounded-3xl p-4 overflow-hidden border-2 border-indigo-200 shadow-inner flex items-center justify-center ${className}`}>
          <div className="relative z-10 flex items-center gap-6 sm:gap-10">
            {/* Fork Spearing Visual */}
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-indigo-400 shadow-md">
              <div className="w-20 h-20 bg-indigo-50 rounded-xl border border-indigo-200 flex items-center justify-center text-4xl">
                🍴
              </div>
              <span className="text-xs font-black text-indigo-900 mt-2">Prongs Pointing Down</span>
            </div>

            {/* Gentle Pierce Guide */}
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-blue-300 shadow-md">
              <div className="w-20 h-20 bg-blue-50 rounded-xl border border-blue-200 flex flex-col items-center justify-center">
                <span className="text-3xl">🍓</span>
                <span className="text-[10px] font-black text-blue-800 mt-1">Gentle Spear</span>
              </div>
              <span className="text-xs font-black text-slate-800 mt-2">Lift Food to Mouth</span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-indigo-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-indigo-900">
            <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">3</span>
            <span>Step 3: Hold Fork with Prongs Down & Spear Food Gently</span>
          </div>
        </div>
      );
    }

    // Step 4: Chew with Lips Closed & Wipe Mouth
    return (
      <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-emerald-50 via-teal-50 to-amber-50 rounded-3xl p-4 overflow-hidden border-2 border-emerald-200 shadow-inner flex items-center justify-center ${className}`}>
        <div className="relative z-10 flex items-center gap-6 sm:gap-10">
          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-emerald-400 shadow-md">
            <div className="w-20 h-20 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-center text-4xl">
              😋
            </div>
            <span className="text-xs font-black text-emerald-900 mt-2">Lips Closed (10 Chews)</span>
          </div>

          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-amber-300 shadow-md">
            <div className="w-20 h-20 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-center text-4xl">
              🥛
            </div>
            <span className="text-xs font-black text-slate-800 mt-2">Calm Sip of Water</span>
          </div>
        </div>

        <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-emerald-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-900">
          <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">4</span>
          <span>Step 4: Chew with Lips Closed & Dab Mouth with Napkin</span>
        </div>
      </div>
    );
  }

  // 3. BRUSHING TEETH ROUTINE
  if (taskId === 'brushing_teeth_hygiene') {
    if (stepNumber === 1) {
      // Step 1: Pea-Sized Toothpaste on Soft Brush
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-sky-50 via-teal-50 to-blue-50 rounded-3xl p-4 overflow-hidden border-2 border-teal-200 shadow-inner flex items-center justify-center ${className}`}>
          <div className="relative z-10 flex items-center gap-6 sm:gap-10">
            {/* Toothbrush with Pea of Paste */}
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-teal-400 shadow-md">
              <div className="relative w-28 h-18 bg-teal-50 rounded-xl border border-teal-200 flex items-center justify-center">
                <span className="text-4xl">🪥</span>
                {/* Pea dot indicator */}
                <div className="w-4 h-4 rounded-full bg-cyan-400 border-2 border-cyan-600 absolute top-3 right-6 animate-pulse"></div>
              </div>
              <span className="text-xs font-black text-teal-900 mt-2">Pea-Sized Paste</span>
              <span className="text-[10px] text-slate-500 font-bold">Tiny dot is perfect</span>
            </div>

            {/* Toothpaste Tube */}
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-cyan-300 shadow-md">
              <div className="w-20 h-20 bg-cyan-50 rounded-xl border border-cyan-200 flex items-center justify-center text-3xl">
                🧪
              </div>
              <span className="text-xs font-black text-slate-800 mt-2">Gentle Squeeze</span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-teal-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-teal-900">
            <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs">1</span>
            <span>Step 1: Put Pea-Sized Toothpaste on Soft Brush</span>
          </div>
        </div>
      );
    }

    if (stepNumber === 2) {
      // Step 2: Brush in Friendly Circles for 2 Minutes
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-blue-50 via-cyan-50 to-teal-50 rounded-3xl p-4 overflow-hidden border-2 border-blue-200 shadow-inner flex items-center justify-center ${className}`}>
          <div className="relative z-10 flex items-center gap-6 sm:gap-10">
            {/* Friendly Circles Motion */}
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-blue-400 shadow-md">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                className="w-20 h-20 rounded-full border-4 border-dashed border-blue-400 flex items-center justify-center text-3xl"
              >
                🔄
              </motion.div>
              <span className="text-xs font-black text-blue-900 mt-2">Gentle Circles</span>
              <span className="text-[10px] text-slate-500 font-bold">Front, tops & back</span>
            </div>

            {/* 2-Minute Timer */}
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-teal-300 shadow-md">
              <div className="w-20 h-20 bg-teal-50 rounded-xl border border-teal-200 flex flex-col items-center justify-center">
                <span className="text-3xl">⏱️</span>
                <span className="text-xs font-black text-teal-800 mt-1">2 Mins</span>
              </div>
              <span className="text-xs font-black text-slate-800 mt-2">Sing a Fun Song!</span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-blue-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-blue-900">
            <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">2</span>
            <span>Step 2: Brush Front, Back & Chewing Teeth in Circles (2 Mins)</span>
          </div>
        </div>
      );
    }

    // Step 3: Spit Foam, Swish with Water Cup & Smile
    return (
      <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-teal-50 via-emerald-50 to-amber-50 rounded-3xl p-4 overflow-hidden border-2 border-emerald-200 shadow-inner flex items-center justify-center ${className}`}>
        <div className="relative z-10 flex items-center gap-6 sm:gap-10">
          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-teal-400 shadow-md">
            <div className="w-20 h-20 bg-teal-50 rounded-xl border border-teal-200 flex items-center justify-center text-4xl">
              💧
            </div>
            <span className="text-xs font-black text-teal-900 mt-2">Spit in Sink & Rinse</span>
          </div>

          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-emerald-400 shadow-md">
            <div className="w-20 h-20 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-center text-4xl">
              😁✨
            </div>
            <span className="text-xs font-black text-emerald-900 mt-2">Sparkling Clean Smile!</span>
          </div>
        </div>

        <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-emerald-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-900">
          <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">3</span>
          <span>Step 3: Spit Foam, Swish Water Cup & Smile Bright</span>
        </div>
      </div>
    );
  }

  // 4. HAND WASHING CLEAN ROUTINE
  if (taskId === 'handwashing_clean_routine') {
    if (stepNumber === 1) {
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-sky-50 via-teal-50 to-cyan-50 rounded-3xl p-4 overflow-hidden border-2 border-sky-200 shadow-inner flex items-center justify-center ${className}`}>
          <div className="relative z-10 flex items-center gap-6 sm:gap-10">
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-sky-400 shadow-md">
              <span className="text-5xl">🚰</span>
              <span className="text-xs font-black text-sky-900 mt-2">Turn On Tap Water</span>
            </div>
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-teal-300 shadow-md">
              <span className="text-5xl">🤲💧</span>
              <span className="text-xs font-black text-teal-900 mt-2">Wet Both Hands</span>
            </div>
          </div>
          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-sky-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-sky-900">
            <span className="w-5 h-5 rounded-full bg-sky-600 text-white flex items-center justify-center text-xs">1</span>
            <span>Step 1: Turn On Gentle Water Tap & Wet Both Hands</span>
          </div>
        </div>
      );
    }

    if (stepNumber === 2) {
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-teal-50 via-emerald-50 to-sky-50 rounded-3xl p-4 overflow-hidden border-2 border-teal-200 shadow-inner flex items-center justify-center ${className}`}>
          <div className="relative z-10 flex items-center gap-6 sm:gap-10">
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-teal-400 shadow-md">
              <span className="text-5xl">🧼🫧</span>
              <span className="text-xs font-black text-teal-900 mt-2">Rub Soap Everywhere</span>
            </div>
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-emerald-300 shadow-md">
              <div className="text-2xl font-black text-emerald-800 bg-emerald-100 px-3 py-1.5 rounded-xl">
                20 SECONDS
              </div>
              <span className="text-xs font-black text-slate-800 mt-2">Palms, Backs & Fingers</span>
            </div>
          </div>
          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-teal-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-teal-900">
            <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs">2</span>
            <span>Step 2: Rub Soap Bubbles on Palms, Backs & Fingers for 20 Seconds</span>
          </div>
        </div>
      );
    }

    if (stepNumber === 3) {
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-cyan-50 via-blue-50 to-teal-50 rounded-3xl p-4 overflow-hidden border-2 border-cyan-200 shadow-inner flex items-center justify-center ${className}`}>
          <div className="relative z-10 flex items-center gap-6 sm:gap-10">
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-cyan-400 shadow-md">
              <span className="text-5xl">🌊</span>
              <span className="text-xs font-black text-cyan-900 mt-2">Rinse Away Bubbles</span>
            </div>
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-blue-300 shadow-md">
              <span className="text-5xl">✨🤲</span>
              <span className="text-xs font-black text-blue-900 mt-2">Clean Water Stream</span>
            </div>
          </div>
          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-cyan-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-cyan-900">
            <span className="w-5 h-5 rounded-full bg-cyan-600 text-white flex items-center justify-center text-xs">3</span>
            <span>Step 3: Rinse All Soap Bubbles Under Clean Water</span>
          </div>
        </div>
      );
    }

    return (
      <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-amber-50 via-teal-50 to-emerald-50 rounded-3xl p-4 overflow-hidden border-2 border-amber-200 shadow-inner flex items-center justify-center ${className}`}>
        <div className="relative z-10 flex items-center gap-6 sm:gap-10">
          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-amber-400 shadow-md">
            <span className="text-5xl">🧖</span>
            <span className="text-xs font-black text-amber-900 mt-2">Soft Clean Towel</span>
          </div>
          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-emerald-300 shadow-md">
            <span className="text-5xl">👏✨</span>
            <span className="text-xs font-black text-emerald-900 mt-2">Dry & Fresh Hands!</span>
          </div>
        </div>
        <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-amber-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-amber-900">
          <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs">4</span>
          <span>Step 4: Dry Hands Completely with a Clean Towel</span>
        </div>
      </div>
    );
  }

  // 5. GETTING DRESSED & SHOES ROUTINE
  if (taskId === 'dressing_clothing_routine') {
    if (stepNumber === 1) {
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-indigo-50 via-purple-50 to-blue-50 rounded-3xl p-4 overflow-hidden border-2 border-indigo-200 shadow-inner flex items-center justify-center ${className}`}>
          <div className="relative z-10 flex items-center gap-6 sm:gap-10">
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-indigo-400 shadow-md">
              <span className="text-5xl">👕</span>
              <span className="text-xs font-black text-indigo-900 mt-2">Clean Shirt Ready</span>
            </div>
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-purple-300 shadow-md">
              <span className="text-5xl">🩳🧦</span>
              <span className="text-xs font-black text-purple-900 mt-2">Pants & Socks on Bed</span>
            </div>
          </div>
          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-indigo-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-indigo-900">
            <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">1</span>
            <span>Step 1: Lay Out Clean Shirt, Pants, Socks & Shoes on Bed</span>
          </div>
        </div>
      );
    }

    if (stepNumber === 2) {
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-teal-50 via-sky-50 to-indigo-50 rounded-3xl p-4 overflow-hidden border-2 border-teal-200 shadow-inner flex items-center justify-center ${className}`}>
          <div className="relative z-10 flex items-center gap-6 sm:gap-10">
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-teal-400 shadow-md">
              <span className="text-5xl">🙆‍♂️</span>
              <span className="text-xs font-black text-teal-900 mt-2">Head Through Collar</span>
            </div>
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-sky-300 shadow-md">
              <span className="text-5xl">💪👕</span>
              <span className="text-xs font-black text-sky-900 mt-2">Arms Through Sleeves</span>
            </div>
          </div>
          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-teal-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-teal-900">
            <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs">2</span>
            <span>Step 2: Head Through Neck Hole & Arms Through Sleeves</span>
          </div>
        </div>
      );
    }

    if (stepNumber === 3) {
      return (
        <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-blue-50 via-indigo-50 to-purple-50 rounded-3xl p-4 overflow-hidden border-2 border-blue-200 shadow-inner flex items-center justify-center ${className}`}>
          <div className="relative z-10 flex items-center gap-6 sm:gap-10">
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-blue-400 shadow-md">
              <span className="text-5xl">🪑🦵</span>
              <span className="text-xs font-black text-blue-900 mt-2">Sit Down to Step In</span>
            </div>
            <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-indigo-300 shadow-md">
              <span className="text-5xl">⬆️👖</span>
              <span className="text-xs font-black text-indigo-900 mt-2">Pull Waistband to Hips</span>
            </div>
          </div>
          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-blue-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-blue-900">
            <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">3</span>
            <span>Step 3: Step Feet into Pants & Pull Waistband to Hips</span>
          </div>
        </div>
      );
    }

    return (
      <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-amber-50 via-orange-50 to-teal-50 rounded-3xl p-4 overflow-hidden border-2 border-amber-200 shadow-inner flex items-center justify-center ${className}`}>
        <div className="relative z-10 flex items-center gap-6 sm:gap-10">
          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-amber-400 shadow-md">
            <span className="text-5xl">🧦</span>
            <span className="text-xs font-black text-amber-900 mt-2">Pull Socks Over Heels</span>
          </div>
          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-teal-300 shadow-md">
            <span className="text-5xl">👟✨</span>
            <span className="text-xs font-black text-teal-900 mt-2">Velcro Straps Snug</span>
          </div>
        </div>
        <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-amber-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-amber-900">
          <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs">4</span>
          <span>Step 4: Put on Socks & Fasten Shoes with Velcro Straps</span>
        </div>
      </div>
    );
  }

  // 6. GREETING & MAGIC WORDS (DEFAULT / SOCIAL)
  if (stepNumber === 1) {
    return (
      <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-teal-50 via-emerald-50 to-amber-50 rounded-3xl p-4 overflow-hidden border-2 border-teal-200 shadow-inner flex items-center justify-center ${className}`}>
        <div className="relative z-10 flex items-center gap-6 sm:gap-10">
          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-teal-400 shadow-md">
            <span className="text-5xl">😊</span>
            <span className="text-xs font-black text-teal-900 mt-2">Friendly Smile</span>
          </div>
          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-emerald-300 shadow-md">
            <span className="text-5xl">👋</span>
            <span className="text-xs font-black text-emerald-900 mt-2">Gentle Hand Wave</span>
          </div>
        </div>
        <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-teal-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-teal-900">
          <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs">1</span>
          <span>Step 1: Look with a Gentle Smile & Wave Hand Hello</span>
        </div>
      </div>
    );
  }

  if (stepNumber === 2) {
    return (
      <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-sky-50 via-blue-50 to-teal-50 rounded-3xl p-4 overflow-hidden border-2 border-sky-200 shadow-inner flex items-center justify-center ${className}`}>
        <div className="relative z-10 flex items-center gap-6 sm:gap-10">
          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-sky-400 shadow-md">
            <span className="text-5xl">🗣️</span>
            <span className="text-xs font-black text-sky-900 mt-2">Calm Clear Voice</span>
          </div>
          <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-blue-300 shadow-md">
            <div className="bg-amber-100 border-2 border-amber-300 px-3 py-2 rounded-xl text-xs font-black text-amber-950">
              "Good Morning! / Hello!"
            </div>
            <span className="text-xs font-black text-blue-900 mt-2">Pleasant Greeting</span>
          </div>
        </div>
        <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-sky-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-sky-900">
          <span className="w-5 h-5 rounded-full bg-sky-600 text-white flex items-center justify-center text-xs">2</span>
          <span>Step 2: Say Hello in a Calm, Steady Voice</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-56 sm:h-72 bg-gradient-to-b from-amber-50 via-yellow-50 to-teal-50 rounded-3xl p-4 overflow-hidden border-2 border-amber-200 shadow-inner flex items-center justify-center ${className}`}>
      <div className="relative z-10 flex items-center gap-6 sm:gap-10">
        <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-amber-400 shadow-md">
          <span className="text-5xl">🙏</span>
          <span className="text-xs font-black text-amber-900 mt-2">"Please" to Ask</span>
        </div>
        <div className="flex flex-col items-center bg-white p-4 rounded-2xl border-2 border-teal-300 shadow-md">
          <span className="text-5xl">🌟</span>
          <span className="text-xs font-black text-teal-900 mt-2">"Thank You!" to Receive</span>
        </div>
      </div>
      <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-amber-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-amber-900">
        <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs">3</span>
        <span>Step 3: Use Magic Words: "Please" and "Thank You!"</span>
      </div>
    </div>
  );
};
