import React from 'react';
import { motion } from 'motion/react';
import { Check, X, ShieldCheck, ShieldAlert, Sparkles, Heart } from 'lucide-react';

interface DoDontSlideIllustrationProps {
  levelId: string;
  slideType: 'do' | 'dont' | 'compare';
  illustrationKey: string;
  className?: string;
}

export const DoDontSlideIllustration: React.FC<DoDontSlideIllustrationProps> = ({
  levelId,
  slideType,
  illustrationKey,
  className = '',
}) => {
  // ----------------------------------------------------
  // LEVEL 1: PERSONAL BOUNDARIES & SPACE BUBBLE
  // ----------------------------------------------------
  if (levelId === 'level_1_personal_space' || levelId === 'personal_space_touching_others') {
    if (slideType === 'do') {
      return (
        <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-emerald-50 via-teal-50 to-emerald-100 rounded-3xl p-4 overflow-hidden border-2 border-emerald-300 shadow-inner flex items-center justify-center ${className}`}>
          {/* Gentle Floating Stars & Sparkles */}
          <div className="absolute top-4 left-6 text-2xl animate-pulse">✨</div>
          <div className="absolute top-6 right-8 text-xl opacity-70">🫧</div>

          {/* DO Badge Header */}
          <div className="absolute top-3 left-4 bg-emerald-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-20">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>KEEP AN ARM’S DISTANCE</span>
          </div>

          {/* Main Visual Scene: Two Friends standing 1 arm apart with visible green bubble */}
          <div className="relative z-10 flex items-center justify-center gap-6 sm:gap-12 w-full max-w-md">
            {/* Child 1 (Alex with Bubble) */}
            <div className="flex flex-col items-center">
              {/* Invisible Comfort Bubble Indicator */}
              <div className="relative p-3 rounded-full border-2 border-dashed border-emerald-400 bg-emerald-100/50 shadow-inner flex flex-col items-center">
                {/* Child Head */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFDFBA] border-3 border-amber-800/40 relative shadow-md flex items-center justify-center">
                  <div className="absolute -top-1 w-14 h-5 bg-amber-900 rounded-t-full"></div>
                  <div className="flex gap-4 mt-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  </div>
                  <div className="absolute bottom-3 w-4 h-2 border-b-2 border-slate-800 rounded-full"></div>
                </div>
                {/* Child Body & Outstretched Waving Arm */}
                <div className="w-20 h-16 sm:w-24 sm:h-20 bg-emerald-500 rounded-t-2xl border-3 border-emerald-700 relative flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-xs">Alex</span>
                  {/* Waving Hand */}
                  <motion.div 
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="absolute -right-4 top-2 text-2xl"
                  >
                    👋
                  </motion.div>
                </div>
                <div className="w-16 h-8 bg-indigo-600 rounded-b-xl border-2 border-indigo-800"></div>
              </div>
              <span className="text-xs font-black text-emerald-900 mt-1">"Can I wave?"</span>
            </div>

            {/* Arm's Length Measure Arrow Banner */}
            <div className="flex flex-col items-center">
              <div className="bg-white/95 px-2.5 py-1 rounded-full border border-emerald-300 shadow-xs flex items-center gap-1 text-[11px] font-black text-emerald-800 whitespace-nowrap">
                <span>📏</span>
                <span>1 Arm Space</span>
              </div>
              <div className="w-16 sm:w-24 h-1 bg-emerald-400 my-1 relative flex items-center justify-between">
                <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
                <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
              </div>
              <span className="text-[10px] font-bold text-emerald-700">Safe & Polite</span>
            </div>

            {/* Child 2 (Friend Smiling) */}
            <div className="flex flex-col items-center">
              <div className="relative p-3 rounded-full border-2 border-dashed border-emerald-400 bg-emerald-100/50 shadow-inner flex flex-col items-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFD3B5] border-3 border-amber-900/30 relative shadow-md flex items-center justify-center">
                  <div className="absolute -top-1 w-14 h-5 bg-amber-950 rounded-t-full"></div>
                  <div className="flex gap-4 mt-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  </div>
                  <div className="absolute bottom-3 w-4 h-2 border-b-2 border-slate-800 rounded-full"></div>
                </div>
                <div className="w-20 h-16 sm:w-24 sm:h-20 bg-teal-500 rounded-t-2xl border-3 border-teal-700 relative flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-xs">Sam</span>
                </div>
                <div className="w-16 h-8 bg-sky-600 rounded-b-xl border-2 border-sky-800"></div>
              </div>
              <span className="text-xs font-black text-teal-900 mt-1">"Nice to see you!"</span>
            </div>
          </div>

          {/* Bottom Caption Pill */}
          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-emerald-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-900">
            <span className="text-base">✅</span>
            <span>Stand 1 Arm Distance & Wave or Ask First!</span>
          </div>
        </div>
      );
    }

    if (slideType === 'dont') {
      return (
        <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-rose-50 via-red-50 to-rose-100 rounded-3xl p-4 overflow-hidden border-2 border-rose-300 shadow-inner flex items-center justify-center ${className}`}>
          {/* Warning icons */}
          <div className="absolute top-4 left-6 text-2xl">⚠️</div>
          <div className="absolute top-6 right-8 text-xl opacity-70">🛑</div>

          {/* DON'T Badge Header */}
          <div className="absolute top-3 left-4 bg-rose-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-20">
            <X className="w-3.5 h-3.5 stroke-[3]" />
            <span>DON’T GRAB OR CROWD OTHERS</span>
          </div>

          {/* Main Visual Scene: Someone invading bubble / pulling unexpectedly */}
          <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-4 w-full max-w-md">
            {/* Child grabbing without asking */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFDFBA] border-3 border-rose-800/40 relative shadow-md flex items-center justify-center">
                <div className="absolute -top-1 w-14 h-5 bg-amber-900 rounded-t-full"></div>
                <div className="flex gap-4 mt-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                </div>
              </div>
              <div className="w-20 h-16 sm:w-24 sm:h-20 bg-rose-500 rounded-t-2xl border-3 border-rose-700 relative flex items-center justify-center shadow-md">
                {/* Sudden grabbing arm reaching out */}
                <div className="absolute -right-4 top-2 text-2xl">🙅‍♂️</div>
              </div>
              <div className="w-16 h-8 bg-indigo-600 rounded-b-xl border-2 border-indigo-800"></div>
            </div>

            {/* Big Red Stop Alert Barrier */}
            <div className="flex flex-col items-center px-2">
              <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center text-2xl shadow-lg border-2 border-white animate-bounce">
                🛑
              </div>
              <span className="text-[10px] font-black text-rose-700 mt-1 bg-white px-2 py-0.5 rounded-full shadow-xs">
                Too Close!
              </span>
            </div>

            {/* Friend looking startled */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFD3B5] border-3 border-rose-400 relative shadow-md flex items-center justify-center">
                <div className="absolute -top-1 w-14 h-5 bg-amber-950 rounded-t-full"></div>
                <div className="flex gap-4 mt-2">
                  <div className="w-3 h-3 rounded-full bg-slate-800"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-800"></div>
                </div>
                {/* Startled expression */}
                <div className="absolute bottom-2 w-3 h-3 rounded-full bg-rose-400"></div>
              </div>
              <div className="w-20 h-16 sm:w-24 sm:h-20 bg-slate-400 rounded-t-2xl border-3 border-slate-600 relative flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xs">Startled</span>
              </div>
              <div className="w-16 h-8 bg-sky-600 rounded-b-xl border-2 border-sky-800"></div>
            </div>
          </div>

          {/* Bottom Caption Pill */}
          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-rose-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-rose-900">
            <span className="text-base">❌</span>
            <span>Do Not Grab, Pull Hair, or Touch Others Suddenly!</span>
          </div>
        </div>
      );
    }

    // Compare Slide
    return (
      <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-indigo-50 via-purple-50 to-indigo-100 rounded-3xl p-4 overflow-hidden border-2 border-purple-300 shadow-inner flex items-center justify-center ${className}`}>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 w-full max-w-lg z-10">
          {/* DO mini card */}
          <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xl font-black mb-1">
              ✅
            </div>
            <div className="text-xs font-black text-emerald-900">DO: Arm's Distance</div>
            <div className="text-[11px] text-emerald-700 mt-1">Wave & ask before hugging or touching.</div>
          </div>
          {/* DON'T mini card */}
          <div className="bg-rose-50 border-2 border-rose-400 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center text-xl font-black mb-1">
              🛑
            </div>
            <div className="text-xs font-black text-rose-900">DON'T: Grab or Push</div>
            <div className="text-[11px] text-rose-700 mt-1">Never invade space without permission.</div>
          </div>
        </div>
        <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-purple-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-purple-900">
          <span>💡 Remember: Everyone has an invisible comfort bubble!</span>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // LEVEL 2: CLASSROOM & SCHOOL RULES
  // ----------------------------------------------------
  if (levelId === 'level_2_classroom_rules') {
    if (slideType === 'do') {
      return (
        <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-sky-50 via-blue-50 to-sky-100 rounded-3xl p-4 overflow-hidden border-2 border-sky-300 shadow-inner flex items-center justify-center ${className}`}>
          {/* Blackboard in background */}
          <div className="absolute top-4 w-48 sm:w-64 h-16 bg-slate-800 rounded-xl border-4 border-amber-800 shadow-md flex items-center justify-center">
            <span className="text-xs font-mono text-emerald-300 font-bold">🏫 ABC • 1 2 3 • Quiet Hands</span>
          </div>

          <div className="absolute top-3 left-4 bg-sky-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-20">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>RAISE HAND TO SPEAK</span>
          </div>

          {/* Student at desk raising hand calmly */}
          <div className="relative z-10 flex flex-col items-center mt-12">
            {/* Raised Hand with gentle sparkle */}
            <motion.div 
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
              className="relative -mb-4 z-20 flex flex-col items-center"
            >
              <div className="bg-amber-300 text-amber-950 px-2.5 py-0.5 rounded-full font-black text-xs border border-amber-400 shadow-sm flex items-center gap-1">
                <span>✋</span>
                <span>My Turn Please!</span>
              </div>
            </motion.div>

            {/* Head & Smile */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFDFBA] border-3 border-sky-800/40 relative shadow-md flex items-center justify-center">
              <div className="absolute -top-1 w-14 h-5 bg-amber-900 rounded-t-full"></div>
              <div className="flex gap-4 mt-2">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
              </div>
              <div className="absolute bottom-3 w-4 h-2 border-b-2 border-slate-800 rounded-full"></div>
            </div>

            {/* Body Sitting at Wooden Desk */}
            <div className="w-24 h-16 bg-sky-500 rounded-t-2xl border-3 border-sky-700 relative flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-xs">Patient Alex</span>
            </div>

            {/* Wooden Classroom Desk */}
            <div className="w-40 sm:w-48 h-8 bg-amber-600 rounded-lg border-2 border-amber-800 shadow-md flex items-center justify-between px-3 -mt-2">
              <span className="text-xs">📚</span>
              <span className="text-xs font-bold text-amber-100">School Desk</span>
              <span className="text-xs">✏️</span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-sky-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-sky-900">
            <span className="text-base">✅</span>
            <span>Raise Hand & Wait for Teacher to Call Your Name!</span>
          </div>
        </div>
      );
    }

    if (slideType === 'dont') {
      return (
        <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-rose-50 via-red-50 to-rose-100 rounded-3xl p-4 overflow-hidden border-2 border-rose-300 shadow-inner flex items-center justify-center ${className}`}>
          <div className="absolute top-3 left-4 bg-rose-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-20">
            <X className="w-3.5 h-3.5 stroke-[3]" />
            <span>DON’T SHOUT OR RUN IN CLASS</span>
          </div>

          {/* Shouting character with megaphone/noise lines */}
          <div className="relative z-10 flex items-center justify-center gap-4 mt-6">
            <div className="flex flex-col items-center">
              {/* Loud Speech bubble */}
              <div className="bg-rose-500 text-white font-black text-xs px-3 py-1 rounded-2xl shadow-md border-2 border-white flex items-center gap-1 mb-2 animate-bounce">
                <span>📢</span>
                <span>"ME! ME! LOOK AT ME!"</span>
              </div>
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFDFBA] border-3 border-rose-800/40 relative shadow-md flex items-center justify-center">
                <div className="absolute -top-1 w-14 h-5 bg-amber-900 rounded-t-full"></div>
                <div className="flex gap-4 mt-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                </div>
                {/* Wide open shouting mouth */}
                <div className="absolute bottom-2 w-6 h-4 bg-rose-700 rounded-full border border-rose-900"></div>
              </div>
              <div className="w-20 h-16 bg-rose-600 rounded-t-2xl border-3 border-rose-800 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xs">Shouting</span>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center text-2xl shadow-lg border-2 border-white">
                🛑
              </div>
              <span className="text-[10px] font-black text-rose-800 mt-1 bg-white px-2 py-0.5 rounded-full">
                Disturbs Class
              </span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-rose-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-rose-900">
            <span className="text-base">❌</span>
            <span>Do Not Shout Out Loud or Run Around During Class!</span>
          </div>
        </div>
      );
    }

    return (
      <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-sky-50 via-indigo-50 to-sky-100 rounded-3xl p-4 overflow-hidden border-2 border-sky-300 shadow-inner flex items-center justify-center ${className}`}>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 w-full max-w-lg z-10">
          <div className="bg-sky-50 border-2 border-sky-400 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center text-xl font-black mb-1">
              ✋
            </div>
            <div className="text-xs font-black text-sky-900">DO: Raise Hand</div>
            <div className="text-[11px] text-sky-700 mt-1">Sit quietly and wait for your turn to answer.</div>
          </div>
          <div className="bg-rose-50 border-2 border-rose-400 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center text-xl font-black mb-1">
              📢
            </div>
            <div className="text-xs font-black text-rose-900">DON'T: Shout Out</div>
            <div className="text-[11px] text-rose-700 mt-1">Avoid yelling or interrupting the teacher.</div>
          </div>
        </div>
        <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-sky-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-sky-900">
          <span>💡 Quiet hands make school calm and happy for everyone!</span>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // LEVEL 3: MEALTIME & TABLE ETIQUETTE
  // ----------------------------------------------------
  if (levelId === 'level_3_mealtime_etiquette') {
    if (slideType === 'do') {
      return (
        <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-amber-50 via-orange-50 to-amber-100 rounded-3xl p-4 overflow-hidden border-2 border-amber-300 shadow-inner flex items-center justify-center ${className}`}>
          <div className="absolute top-3 left-4 bg-amber-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-20">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>USE UTENSILS & CHEW POLITELY</span>
          </div>

          <div className="relative z-10 flex flex-col items-center mt-6">
            {/* Child smiling happily with mouth closed while eating */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFDFBA] border-3 border-amber-800/40 relative shadow-md flex items-center justify-center">
              <div className="absolute -top-1 w-14 h-5 bg-amber-900 rounded-t-full"></div>
              <div className="flex gap-4 mt-2">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
              </div>
              <div className="absolute bottom-3 w-4 h-1.5 bg-amber-800 rounded-full"></div>
            </div>

            <div className="w-24 h-16 bg-amber-500 rounded-t-2xl border-3 border-amber-700 relative flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-xs">Eating Nicely</span>
            </div>

            {/* Dining Table with Plate, Spoon & Fork */}
            <div className="w-48 sm:w-60 h-10 bg-amber-700 rounded-xl border-3 border-amber-900 shadow-lg flex items-center justify-around px-4 -mt-2">
              <span className="text-lg">🍴</span>
              <div className="w-12 h-6 bg-white rounded-full border-2 border-slate-300 flex items-center justify-center shadow-inner">
                <span className="text-xs">🥗</span>
              </div>
              <span className="text-lg">🥄</span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-amber-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-amber-900">
            <span className="text-base">✅</span>
            <span>Sit at the Table & Chew With Your Mouth Closed!</span>
          </div>
        </div>
      );
    }

    if (slideType === 'dont') {
      return (
        <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-rose-50 via-red-50 to-rose-100 rounded-3xl p-4 overflow-hidden border-2 border-rose-300 shadow-inner flex items-center justify-center ${className}`}>
          <div className="absolute top-3 left-4 bg-rose-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-20">
            <X className="w-3.5 h-3.5 stroke-[3]" />
            <span>DON’T THROW OR GRAB FOOD</span>
          </div>

          <div className="relative z-10 flex items-center justify-center gap-4 mt-6">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFDFBA] border-3 border-rose-800/40 relative shadow-md flex items-center justify-center">
                <div className="absolute -top-1 w-14 h-5 bg-amber-900 rounded-t-full"></div>
                <div className="flex gap-4 mt-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                </div>
              </div>
              <div className="w-20 h-16 bg-rose-500 rounded-t-2xl border-3 border-rose-700 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xs">Messy</span>
              </div>
            </div>

            {/* Flying messy food item */}
            <motion.div 
              animate={{ rotate: [0, 360], x: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="flex flex-col items-center"
            >
              <div className="text-3xl">🍝❌</div>
              <span className="text-[10px] font-black text-rose-800 bg-white px-2 py-0.5 rounded-full shadow-xs mt-1">
                No Throwing!
              </span>
            </motion.div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-rose-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-rose-900">
            <span className="text-base">❌</span>
            <span>Do Not Spill, Throw Food, or Grab from Other Plates!</span>
          </div>
        </div>
      );
    }

    return (
      <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-amber-50 via-orange-50 to-amber-100 rounded-3xl p-4 overflow-hidden border-2 border-amber-300 shadow-inner flex items-center justify-center ${className}`}>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 w-full max-w-lg z-10">
          <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center text-xl font-black mb-1">
              🥄
            </div>
            <div className="text-xs font-black text-amber-900">DO: Table Manners</div>
            <div className="text-[11px] text-amber-700 mt-1">Use spoon/fork and keep food on your own plate.</div>
          </div>
          <div className="bg-rose-50 border-2 border-rose-400 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center text-xl font-black mb-1">
              🚫
            </div>
            <div className="text-xs font-black text-rose-900">DON'T: Throw Food</div>
            <div className="text-[11px] text-rose-700 mt-1">Never throw food or take without asking.</div>
          </div>
        </div>
        <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-amber-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-amber-900">
          <span>💡 Enjoying meals together is fun when we eat politely!</span>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // LEVEL 4: EMOTION REGULATION & CALMING HABITS
  // ----------------------------------------------------
  if (levelId === 'level_4_emotional_calm') {
    if (slideType === 'do') {
      return (
        <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-teal-50 via-emerald-50 to-teal-100 rounded-3xl p-4 overflow-hidden border-2 border-teal-300 shadow-inner flex items-center justify-center ${className}`}>
          <div className="absolute top-3 left-4 bg-teal-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-20">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>TAKE DEEP BREATHS & ASK FOR BREAK</span>
          </div>

          {/* Calming Breath Cloud Visual */}
          <div className="relative z-10 flex flex-col items-center mt-6">
            <motion.div 
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="bg-teal-100 text-teal-900 border-2 border-teal-400 px-4 py-1.5 rounded-full font-black text-xs shadow-md flex items-center gap-2 mb-2"
            >
              <span>🌬️</span>
              <span>Breathe In (1-2-3-4)... Breathe Out 🍃</span>
            </motion.div>

            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFDFBA] border-3 border-teal-800/40 relative shadow-md flex items-center justify-center">
              <div className="absolute -top-1 w-14 h-5 bg-amber-900 rounded-t-full"></div>
              {/* Relaxed closed eyes */}
              <div className="flex gap-4 mt-2">
                <span className="text-xs font-bold text-teal-900">˘ᴗ˘</span>
              </div>
            </div>

            <div className="w-24 h-16 bg-teal-500 rounded-t-2xl border-3 border-teal-700 relative flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-xs">Calm & Relaxed</span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-teal-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-teal-900">
            <span className="text-base">✅</span>
            <span>Count to 5, Breathe Like a Balloon, or Use Calm Corner!</span>
          </div>
        </div>
      );
    }

    if (slideType === 'dont') {
      return (
        <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-rose-50 via-red-50 to-rose-100 rounded-3xl p-4 overflow-hidden border-2 border-rose-300 shadow-inner flex items-center justify-center ${className}`}>
          <div className="absolute top-3 left-4 bg-rose-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-20">
            <X className="w-3.5 h-3.5 stroke-[3]" />
            <span>DON’T SCREAM OR THROW OBJECTS</span>
          </div>

          <div className="relative z-10 flex items-center justify-center gap-4 mt-6">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFDFBA] border-3 border-rose-800/40 relative shadow-md flex items-center justify-center">
                <div className="absolute -top-1 w-14 h-5 bg-amber-900 rounded-t-full"></div>
                <div className="flex gap-4 mt-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                </div>
                <div className="absolute bottom-2 w-5 h-3 bg-rose-600 rounded-full"></div>
              </div>
              <div className="w-20 h-16 bg-rose-500 rounded-t-2xl border-3 border-rose-700 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xs">Frustrated</span>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-3xl animate-bounce">📦💥</div>
              <span className="text-[10px] font-black text-rose-800 bg-white px-2 py-0.5 rounded-full shadow-xs mt-1">
                Don't Break Things!
              </span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-rose-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-rose-900">
            <span className="text-base">❌</span>
            <span>Do Not Hit, Kick, Throw Toys, or Scream When Upset!</span>
          </div>
        </div>
      );
    }

    return (
      <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-teal-50 via-emerald-50 to-teal-100 rounded-3xl p-4 overflow-hidden border-2 border-teal-300 shadow-inner flex items-center justify-center ${className}`}>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 w-full max-w-lg z-10">
          <div className="bg-teal-50 border-2 border-teal-400 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 rounded-full bg-teal-500 text-white flex items-center justify-center text-xl font-black mb-1">
              🌬️
            </div>
            <div className="text-xs font-black text-teal-900">DO: Deep Breaths</div>
            <div className="text-[11px] text-teal-700 mt-1">Ask for a sensory break or hug a pillow.</div>
          </div>
          <div className="bg-rose-50 border-2 border-rose-400 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center text-xl font-black mb-1">
              🚫
            </div>
            <div className="text-xs font-black text-rose-900">DON'T: Throw & Hit</div>
            <div className="text-[11px] text-rose-700 mt-1">Never hurt people or break objects.</div>
          </div>
        </div>
        <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-teal-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-teal-900">
          <span>💡 It is okay to feel upset, but our hands stay gentle!</span>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // LEVEL 5: SHARING & SOCIAL PLAY
  // ----------------------------------------------------
  if (levelId === 'level_5_social_sharing') {
    if (slideType === 'do') {
      return (
        <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-pink-50 via-purple-50 to-pink-100 rounded-3xl p-4 overflow-hidden border-2 border-pink-300 shadow-inner flex items-center justify-center ${className}`}>
          <div className="absolute top-3 left-4 bg-pink-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-20">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>TAKE TURNS WITH TOYS</span>
          </div>

          <div className="relative z-10 flex items-center justify-center gap-6 sm:gap-10 mt-6">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FFDFBA] border-3 border-pink-800/40 relative shadow-md flex items-center justify-center">
                <div className="absolute -top-1 w-12 h-4 bg-amber-900 rounded-t-full"></div>
                <div className="flex gap-3 mt-1">
                  <div className="w-2 h-2 rounded-full bg-slate-800"></div>
                  <div className="w-2 h-2 rounded-full bg-slate-800"></div>
                </div>
              </div>
              <div className="w-18 h-12 bg-pink-500 rounded-t-2xl border-2 border-pink-700 flex items-center justify-center">
                <span className="text-white text-[11px] font-bold">Alex</span>
              </div>
            </div>

            {/* Toy between them being shared */}
            <div className="flex flex-col items-center">
              <motion.div 
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-4xl"
              >
                🧸
              </motion.div>
              <span className="text-[10px] font-black text-pink-900 bg-white px-2 py-0.5 rounded-full shadow-xs mt-1">
                "Your turn now!"
              </span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FFD3B5] border-3 border-purple-800/40 relative shadow-md flex items-center justify-center">
                <div className="absolute -top-1 w-12 h-4 bg-amber-950 rounded-t-full"></div>
                <div className="flex gap-3 mt-1">
                  <div className="w-2 h-2 rounded-full bg-slate-800"></div>
                  <div className="w-2 h-2 rounded-full bg-slate-800"></div>
                </div>
              </div>
              <div className="w-18 h-12 bg-purple-500 rounded-t-2xl border-2 border-purple-700 flex items-center justify-center">
                <span className="text-white text-[11px] font-bold">Maya</span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-pink-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-pink-900">
            <span className="text-base">✅</span>
            <span>Ask: "Can I play with this after you?" and Take Turns!</span>
          </div>
        </div>
      );
    }

    if (slideType === 'dont') {
      return (
        <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-rose-50 via-red-50 to-rose-100 rounded-3xl p-4 overflow-hidden border-2 border-rose-300 shadow-inner flex items-center justify-center ${className}`}>
          <div className="absolute top-3 left-4 bg-rose-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-20">
            <X className="w-3.5 h-3.5 stroke-[3]" />
            <span>DON’T SNATCH TOYS FROM OTHERS</span>
          </div>

          <div className="relative z-10 flex items-center justify-center gap-4 mt-6">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#FFDFBA] border-3 border-rose-800 relative flex items-center justify-center">
                <div className="flex gap-3"><div className="w-2.5 h-2.5 bg-slate-800 rounded-full"></div><div className="w-2.5 h-2.5 bg-slate-800 rounded-full"></div></div>
              </div>
              <div className="w-20 h-14 bg-rose-500 rounded-t-2xl border-2 border-rose-700 flex items-center justify-center">
                <span className="text-white text-xs font-bold">Snatching</span>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center text-2xl shadow-lg border-2 border-white">
                🚫
              </div>
              <span className="text-[10px] font-black text-rose-800 mt-1 bg-white px-2 py-0.5 rounded-full">
                Hurts Feelings
              </span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-rose-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-rose-900">
            <span className="text-base">❌</span>
            <span>Do Not Grab Toys from a Friend's Hands!</span>
          </div>
        </div>
      );
    }

    return (
      <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-pink-50 via-purple-50 to-pink-100 rounded-3xl p-4 overflow-hidden border-2 border-pink-300 shadow-inner flex items-center justify-center ${className}`}>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 w-full max-w-lg z-10">
          <div className="bg-pink-50 border-2 border-pink-400 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 rounded-full bg-pink-500 text-white flex items-center justify-center text-xl font-black mb-1">
              🤝
            </div>
            <div className="text-xs font-black text-pink-900">DO: Share & Take Turns</div>
            <div className="text-[11px] text-pink-700 mt-1">Play happily together and wait for timer.</div>
          </div>
          <div className="bg-rose-50 border-2 border-rose-400 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center text-xl font-black mb-1">
              ❌
            </div>
            <div className="text-xs font-black text-rose-900">DON'T: Snatch</div>
            <div className="text-[11px] text-rose-700 mt-1">Never pull toys away roughly.</div>
          </div>
        </div>
        <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-pink-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-pink-900">
          <span>💡 Sharing creates best friends forever!</span>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // LEVEL 6: STREET & ROAD SAFETY
  // ----------------------------------------------------
  if (levelId === 'level_6_street_public_safety' || levelId === 'road_public_safety') {
    if (slideType === 'do') {
      return (
        <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-indigo-50 via-sky-50 to-indigo-100 rounded-3xl p-4 overflow-hidden border-2 border-indigo-300 shadow-inner flex items-center justify-center ${className}`}>
          {/* Traffic light & Zebra crossing */}
          <div className="absolute top-4 right-6 flex items-center gap-2 bg-slate-900 px-2.5 py-1 rounded-full text-white text-xs">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-mono text-[10px] text-emerald-400">WALK SIGNAL</span>
          </div>

          <div className="absolute top-3 left-4 bg-indigo-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-20">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>HOLD CAREGIVER'S HAND</span>
          </div>

          {/* Child holding Parent's hand on zebra crossing */}
          <div className="relative z-10 flex flex-col items-center mt-6">
            <div className="flex items-end gap-3 sm:gap-6">
              {/* Parent */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#FFD3B5] border-3 border-slate-700 shadow-md"></div>
                <div className="w-22 h-20 bg-indigo-700 rounded-t-2xl border-2 border-indigo-900 flex items-center justify-center text-white text-xs font-bold">
                  Mom
                </div>
              </div>

              {/* Hand Holding Connection with Heart */}
              <div className="flex flex-col items-center mb-6">
                <span className="text-xl">🤝</span>
                <span className="text-[10px] font-black text-indigo-900 bg-white px-2 py-0.5 rounded-full shadow-xs">
                  Safe & Held
                </span>
              </div>

              {/* Child */}
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FFDFBA] border-3 border-amber-800 shadow-md"></div>
                <div className="w-18 h-16 bg-emerald-500 rounded-t-2xl border-2 border-emerald-700 flex items-center justify-center text-white text-xs font-bold">
                  Alex
                </div>
              </div>
            </div>

            {/* Zebra Crossing road stripes */}
            <div className="w-56 sm:w-72 h-8 bg-slate-700 rounded-lg border-2 border-slate-800 flex items-center justify-around px-2 mt-1">
              <div className="w-8 h-5 bg-white rounded-xs"></div>
              <div className="w-8 h-5 bg-white rounded-xs"></div>
              <div className="w-8 h-5 bg-white rounded-xs"></div>
              <div className="w-8 h-5 bg-white rounded-xs"></div>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-indigo-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-indigo-900">
            <span className="text-base">✅</span>
            <span>Always Hold Hands Near Roads & Look Left and Right!</span>
          </div>
        </div>
      );
    }

    if (slideType === 'dont') {
      return (
        <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-rose-50 via-red-50 to-rose-100 rounded-3xl p-4 overflow-hidden border-2 border-rose-300 shadow-inner flex items-center justify-center ${className}`}>
          <div className="absolute top-3 left-4 bg-rose-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-20">
            <X className="w-3.5 h-3.5 stroke-[3]" />
            <span>DON’T RUN INTO THE ROAD</span>
          </div>

          <div className="relative z-10 flex items-center justify-center gap-4 mt-6">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#FFDFBA] border-3 border-rose-800 relative flex items-center justify-center">
                <div className="flex gap-3"><div className="w-2.5 h-2.5 bg-slate-800 rounded-full"></div><div className="w-2.5 h-2.5 bg-slate-800 rounded-full"></div></div>
              </div>
              <div className="w-20 h-14 bg-rose-500 rounded-t-2xl border-2 border-rose-700 flex items-center justify-center">
                <span className="text-white text-xs font-bold">Running away</span>
              </div>
            </div>

            {/* Red Stop Vehicle Signal */}
            <div className="flex flex-col items-center">
              <div className="text-3xl">🚗🛑</div>
              <span className="text-[10px] font-black text-rose-800 bg-white px-2 py-0.5 rounded-full shadow-xs mt-1">
                Danger: Moving Cars!
              </span>
            </div>
          </div>

          <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-rose-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-rose-900">
            <span className="text-base">❌</span>
            <span>Never Run into the Street or Cross Alone!</span>
          </div>
        </div>
      );
    }

    return (
      <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-indigo-50 via-sky-50 to-indigo-100 rounded-3xl p-4 overflow-hidden border-2 border-indigo-300 shadow-inner flex items-center justify-center ${className}`}>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 w-full max-w-lg z-10">
          <div className="bg-indigo-50 border-2 border-indigo-400 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xl font-black mb-1">
              🤝
            </div>
            <div className="text-xs font-black text-indigo-900">DO: Hold Hands</div>
            <div className="text-[11px] text-indigo-700 mt-1">Stay close to parents and stop at curbs.</div>
          </div>
          <div className="bg-rose-50 border-2 border-rose-400 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center text-xl font-black mb-1">
              🛑
            </div>
            <div className="text-xs font-black text-rose-900">DON'T: Run Alone</div>
            <div className="text-[11px] text-rose-700 mt-1">Never dash into parking lots or roads.</div>
          </div>
        </div>
        <div className="absolute bottom-3 bg-white/95 px-4 py-1.5 rounded-full border border-indigo-300 shadow-xs flex items-center gap-2 text-xs sm:text-sm font-black text-indigo-900">
          <span>💡 Holding hands keeps us safe on every adventure!</span>
        </div>
      </div>
    );
  }

  // Fallback generic card
  return (
    <div className={`relative w-full h-64 sm:h-80 bg-gradient-to-b from-slate-50 to-slate-100 rounded-3xl p-4 overflow-hidden border-2 border-slate-300 shadow-inner flex items-center justify-center ${className}`}>
      <div className="text-center">
        <div className="text-4xl mb-2">🛡️</div>
        <div className="text-sm font-bold text-slate-800">Behavior & Safety Rule</div>
      </div>
    </div>
  );
};
