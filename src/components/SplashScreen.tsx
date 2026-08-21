import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Star, Heart } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
  durationMs?: number;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onFinish,
  durationMs = 2000,
}) => {
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  useEffect(() => {
    const timer = setTimeout(() => {
      onFinishRef.current();
    }, durationMs);

    return () => clearTimeout(timer);
  }, [durationMs]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      onClick={() => onFinishRef.current()}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F5EF] overflow-hidden select-none cursor-pointer"
    >
      {/* Soft Sensory Ambient Background Elements */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.45, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-teal-200/50 via-indigo-200/40 to-amber-200/50 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.1, 0.95, 1.1],
            opacity: [0.25, 0.4, 0.25],
          }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-[350px] h-[350px] rounded-full bg-gradient-to-br from-amber-200/40 via-rose-200/30 to-teal-200/40 blur-2xl"
        />
      </div>

      {/* Floating Gentle Sparkles */}
      <motion.div
        animate={{ y: [-4, 4, -4], rotate: [0, 8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[22%] left-[24%] hidden sm:block text-teal-400 opacity-60"
      >
        <Sparkles className="w-8 h-8" />
      </motion.div>
      <motion.div
        animate={{ y: [4, -4, 4], rotate: [0, -10, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[26%] right-[22%] hidden sm:block text-amber-400 opacity-60"
      >
        <Star className="w-7 h-7 fill-amber-300" />
      </motion.div>
      <motion.div
        animate={{ scale: [0.9, 1.1, 0.9] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[28%] right-[26%] hidden sm:block text-indigo-400 opacity-50"
      >
        <Heart className="w-6 h-6 fill-indigo-200" />
      </motion.div>

      {/* Main Brand Container */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
        {/* Child-Friendly Premium Animated Emblem Logo */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 20,
            duration: 0.8,
          }}
          className="relative mb-6"
        >
          {/* Outer Glowing Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl p-[3px] bg-gradient-to-tr from-[#5B5FEF] via-[#5FC9A5] to-[#FFB86B] shadow-xl shadow-teal-500/15"
          >
            <div className="w-full h-full bg-white rounded-[22px] flex items-center justify-center relative overflow-hidden">
              {/* Inner Soft Gradient Accents */}
              <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/70 via-transparent to-amber-50/70" />

              {/* Central Child-Friendly Emblem */}
              <div className="relative flex items-center justify-center">
                <motion.div
                  animate={{
                    scale: [1, 1.08, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-br from-[#5B5FEF] via-[#4E52E2] to-[#5FC9A5] flex items-center justify-center shadow-md text-white"
                >
                  <Sparkles className="w-9 h-9 sm:w-10 sm:h-10 text-white drop-shadow-sm" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Mini Floating Corner Stars */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-amber-400 text-white flex items-center justify-center shadow-md border-2 border-white"
          >
            <Star className="w-4 h-4 fill-white" />
          </motion.div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.45, type: 'spring' }}
            className="absolute -bottom-1 -left-2 w-7 h-7 rounded-full bg-[#5FC9A5] text-white flex items-center justify-center shadow-md border-2 border-white"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </motion.div>
        </motion.div>

        {/* Short & Powerful ISE Acronym Display */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mb-2"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#29324D] flex items-center justify-center gap-1">
            <span className="text-[#5B5FEF]">I</span>
            <span className="text-[#5FC9A5]">S</span>
            <span className="text-[#FFB86B]">E</span>
          </h1>
        </motion.div>

        {/* Full Title: INTERACTIVE SKILLS ENHANCER */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          <h2 className="text-xs sm:text-sm md:text-base font-extrabold tracking-[0.2em] text-[#5A637A] uppercase">
            Interactive Skills Enhancer
          </h2>
        </motion.div>

        {/* Subtle Sensory Progress Bar indicating auto-transition */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mt-8 w-44 sm:w-52 h-1.5 bg-slate-200/80 rounded-full overflow-hidden"
        >
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: durationMs / 1000, ease: 'easeInOut' }}
            className="h-full bg-gradient-to-r from-[#5B5FEF] via-[#5FC9A5] to-[#FFB86B] rounded-full"
          />
        </motion.div>
      </div>
    </motion.div>
  );
};
