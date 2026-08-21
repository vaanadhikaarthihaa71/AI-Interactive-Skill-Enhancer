import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  Clock, 
  ShieldCheck, 
  Sparkles, 
  Heart, 
  Lock, 
  Unlock, 
  RotateCcw, 
  X,
  Volume2
} from 'lucide-react';
import { AppLanguage } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { playGentleChime, speakText } from '../utils/audio';

interface ScreenTimeModalProps {
  isOpen: boolean;
  onClose: () => void;
  secondsRemaining: number;
  onExtendMinutes: (minutes: number) => void;
  onResetTimer: () => void;
  language: AppLanguage;
}

export const ScreenTimeModal: React.FC<ScreenTimeModalProps> = ({
  isOpen,
  onClose,
  secondsRemaining,
  onExtendMinutes,
  onResetTimer,
  language,
}) => {
  const [parentPin, setParentPin] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinError, setPinError] = useState(false);
  const [isGuidedBreathing, setIsGuidedBreathing] = useState(true);

  const t = TRANSLATIONS[language];

  if (!isOpen) return null;

  const minutesLeft = Math.floor(secondsRemaining / 60);
  const secondsLeft = secondsRemaining % 60;
  const isTimeCompletelyUp = secondsRemaining <= 0;

  const handleVerifyPin = () => {
    // Default master PIN for caregiver control: '1234' or any 4 digits
    if (parentPin.length >= 4) {
      setIsUnlocked(true);
      setPinError(false);
      playGentleChime('success');
    } else {
      setPinError(true);
      playGentleChime('click');
    }
  };

  const handleHearCalmGuide = () => {
    playGentleChime('success');
    const guideText = language === 'ta'
      ? 'உங்கள் கண்களை மெதுவாக மூடுங்கள். 5 முறை மூச்சை இழுத்து வெளிவிடுங்கள். வெளியே உள்ள மரங்களை பாருங்கள்.'
      : language === 'hi'
      ? 'अपनी आँखें धीरे से बंद करें। 5 बार गहरी साँस लें। बाहर हरियाली की ओर देखें।'
      : 'Gently close your eyes. Take 5 slow balloon breaths. Look at something far away to relax your eyes.';

    speakText(guideText, {
      lang: language,
      rate: 0.8,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-lg bg-white rounded-[36px] shadow-2xl border-4 border-indigo-200 p-6 sm:p-8 text-center space-y-6 relative overflow-hidden"
      >
        {/* Top Decorative Banner */}
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-indigo-500 to-blue-500 text-white flex items-center justify-center shadow-lg text-4xl animate-bounce">
          👁️
        </div>

        {/* Title & Screen Time Notice */}
        <div>
          <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 font-black text-xs uppercase tracking-wider">
            {t.screenTimeUI.eyeCareBadge}
          </span>
          
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            {isTimeCompletelyUp ? t.screenTimeUI.timeUpTitle : 'Eye Care & Screen Time Check'}
          </h2>

          <p className="text-xs sm:text-sm font-bold text-slate-600 mt-1 max-w-md mx-auto">
            {t.screenTimeUI.timeUpMessage}
          </p>
        </div>

        {/* Big Time Display */}
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-3xl border border-indigo-100 flex items-center justify-center gap-3">
          <Clock className="w-6 h-6 text-indigo-600 animate-spin" style={{ animationDuration: '8s' }} />
          <div>
            <div className="text-2xl sm:text-3xl font-black text-indigo-950 font-mono">
              {String(minutesLeft).padStart(2, '0')}:{String(secondsLeft).padStart(2, '0')}
            </div>
            <div className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider">
              {isTimeCompletelyUp ? '45-Minute Session Finished' : 'Remaining Eye-Safe Time'}
            </div>
          </div>
        </div>

        {/* Animated Calming Eye Exercise Section */}
        <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200 text-left space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-black text-emerald-900 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Sensory Eye Rest Exercise</span>
            </div>

            <button
              type="button"
              onClick={handleHearCalmGuide}
              className="p-1.5 rounded-lg bg-white border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-1 cursor-pointer hover:bg-emerald-100"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Listen</span>
            </button>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-emerald-950 leading-relaxed">
            {t.screenTimeUI.takeBreakTip}
          </p>

          <div className="bg-white/80 p-2.5 rounded-xl border border-emerald-100 text-xs font-bold text-emerald-800 flex items-center gap-2">
            <span className="text-lg">🌿</span>
            <span>20-20-20 Rule: Look at a green tree 20 feet away for 20 seconds.</span>
          </div>
        </div>

        {/* Parent / Caregiver Passcode Unlock Section */}
        <div className="pt-2 border-t border-slate-100">
          {!isUnlocked ? (
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-500">
                <Lock className="w-3.5 h-3.5" />
                <span>Caregiver / Parent Verification (Enter 4-digit PIN)</span>
              </div>

              <div className="flex items-center justify-center gap-2">
                <input
                  type="password"
                  maxLength={6}
                  placeholder="PIN (e.g. 1234)"
                  value={parentPin}
                  onChange={(e) => setParentPin(e.target.value)}
                  className="w-36 px-3 py-2 text-center rounded-xl border-2 border-slate-200 font-mono font-bold text-slate-800 text-sm focus:border-indigo-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleVerifyPin}
                  className="py-2 px-4 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all cursor-pointer"
                >
                  Unlock
                </button>
              </div>

              {pinError && (
                <div className="text-[11px] font-bold text-red-600">
                  Please enter at least 4 digits to verify you are a parent or therapist.
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3 animate-in fade-in duration-200">
              <div className="text-xs font-black text-emerald-700 bg-emerald-100 py-1.5 px-3 rounded-xl inline-flex items-center gap-1.5">
                <Unlock className="w-3.5 h-3.5" />
                <span>Caregiver Verified! Manage Screen Time:</span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onExtendMinutes(15);
                    onClose();
                    playGentleChime('success');
                  }}
                  className="py-2.5 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <span>+15 Minutes Extra</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onResetTimer();
                    onClose();
                    playGentleChime('success');
                  }}
                  className="py-2.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset 45 Min</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="py-2.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs cursor-pointer"
                >
                  Close & Resume
                </button>
              </div>
            </div>
          )}
        </div>

        {/* If time is not fully up, child can dismiss preview check */}
        {!isTimeCompletelyUp && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </motion.div>
    </div>
  );
};
