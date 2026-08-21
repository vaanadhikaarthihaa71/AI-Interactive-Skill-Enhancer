import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertTriangle, 
  Volume2, 
  VolumeX, 
  Phone, 
  MapPin, 
  User, 
  Heart, 
  ShieldAlert, 
  X, 
  CheckCircle,
  Radio,
  Sparkles
} from 'lucide-react';
import { AppLanguage, CaregiverSettings } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { startEmergencySiren, stopEmergencySiren, speakText, isEmergencySirenRunning, playGentleChime } from '../utils/audio';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: CaregiverSettings;
  language: AppLanguage;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({
  isOpen,
  onClose,
  settings,
  language,
}) => {
  const [isSirenPlaying, setIsSirenPlaying] = useState(false);
  const [isSpeakingAlert, setIsSpeakingAlert] = useState(false);
  const t = TRANSLATIONS[language];

  // Auto-start siren when emergency is opened for safety
  useEffect(() => {
    if (isOpen) {
      startEmergencySiren();
      setIsSirenPlaying(true);
      // Auto broadcast spoken voice alert
      handleVoiceBroadcast();
    } else {
      stopEmergencySiren();
      setIsSirenPlaying(false);
    }
    return () => {
      stopEmergencySiren();
    };
  }, [isOpen, language]);

  const handleToggleSiren = () => {
    if (isSirenPlaying) {
      stopEmergencySiren();
      setIsSirenPlaying(false);
    } else {
      startEmergencySiren();
      setIsSirenPlaying(true);
    }
  };

  const handleVoiceBroadcast = () => {
    setIsSpeakingAlert(true);
    const childName = settings.childName || 'Alex';
    const phone = settings.parentPhone || '9876543210';
    
    let broadcastMsg = t.emergency.spokenHelpMessage;
    if (language === 'ta') {
      broadcastMsg = `அவசர உதவி! என் பெயர் ${childName}. நான் ஆட்டிசம் உள்ள குழந்தை. எனக்கு உதவி தேவை. என் பெற்றோரின் தொலைபேசி எண்: ${phone}. தயவுசெய்து அழைக்கவும்.`;
    } else if (language === 'hi') {
      broadcastMsg = `मदद करें! मेरा नाम ${childName} है। मैं ऑटिज्म से पीड़ित बच्चा हूँ। कृपया मेरे माता-पिता से संपर्क करें: फोन नंबर ${phone}।`;
    } else {
      broadcastMsg = `Emergency! My name is ${childName}. I am a child with autism and I need help. Please contact my parents at ${phone} right away.`;
    }

    speakText(broadcastMsg, {
      lang: language,
      rate: 0.85,
      pitch: 1.05,
      onEnd: () => setIsSpeakingAlert(false),
      onError: () => setIsSpeakingAlert(false),
    });
  };

  const handleDismiss = () => {
    stopEmergencySiren();
    playGentleChime('success');
    onClose();
  };

  if (!isOpen) return null;

  const parentPhone = settings.parentPhone || '+1 (555) 019-2834';
  const parentName = settings.parentName || 'Primary Parent / Guardian';
  const childName = settings.childName || 'Alex';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-red-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="w-full max-w-2xl bg-white rounded-[32px] sm:rounded-[40px] shadow-2xl border-4 border-red-500 overflow-hidden my-auto"
        >
          {/* Flashing Red Emergency Banner */}
          <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-600 text-white p-5 sm:p-6 text-center relative animate-pulse">
            <div className="flex items-center justify-center gap-3">
              <ShieldAlert className="w-8 h-8 sm:w-10 sm:h-10 text-amber-300 shrink-0" />
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-wider">
                {t.emergency.activeTitle}
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-red-100 mt-1">
              {t.emergency.sirenPlaying}
            </p>

            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors cursor-pointer"
              title="Close Alarm"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-5 sm:p-8 space-y-6">
            {/* Siren Controls & Voice Alert Trigger */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <button
                type="button"
                onClick={handleToggleSiren}
                className={`w-full py-4 px-5 rounded-2xl font-black text-sm sm:text-base flex items-center justify-center gap-3 shadow-lg transition-all cursor-pointer ${
                  isSirenPlaying
                    ? 'bg-red-600 hover:bg-red-700 text-white ring-4 ring-red-300 animate-bounce'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-2 border-slate-300'
                }`}
              >
                {isSirenPlaying ? (
                  <>
                    <VolumeX className="w-6 h-6" />
                    <span>{t.emergency.stopAlarm}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-6 h-6 text-red-600" />
                    <span>{t.emergency.soundAlarm}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleVoiceBroadcast}
                className={`w-full py-4 px-5 rounded-2xl font-black text-sm sm:text-base flex items-center justify-center gap-3 shadow-lg transition-all cursor-pointer ${
                  isSpeakingAlert
                    ? 'bg-amber-500 text-white ring-4 ring-amber-200'
                    : 'bg-amber-100 hover:bg-amber-200 text-amber-900 border-2 border-amber-300'
                }`}
              >
                <Radio className={`w-6 h-6 ${isSpeakingAlert ? 'animate-spin' : 'text-amber-700'}`} />
                <span>{t.emergency.voiceBroadcast}</span>
              </button>
            </div>

            {/* Direct Contact Card */}
            <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-red-200 pb-3">
                <div className="flex items-center gap-2 text-red-900 font-extrabold text-sm sm:text-base">
                  <User className="w-5 h-5 text-red-600" />
                  <span>{t.emergency.childDetails}: <strong className="text-red-700">{childName}</strong> (ASD / ID)</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-red-200">
                <div>
                  <span className="text-xs uppercase font-bold text-slate-500">{t.emergency.contactCaregiver}</span>
                  <div className="text-base sm:text-lg font-black text-slate-900">{parentName}</div>
                  <div className="text-sm font-bold text-red-600 flex items-center gap-1.5 mt-0.5">
                    <Phone className="w-4 h-4" />
                    <span>{parentPhone}</span>
                  </div>
                </div>

                <a
                  href={`tel:${parentPhone}`}
                  className="py-3 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all shrink-0"
                >
                  <Phone className="w-5 h-5 animate-pulse" />
                  <span>{t.emergency.callParent}</span>
                </a>
              </div>
            </div>

            {/* Helper Guidance Checklist */}
            <div className="bg-blue-50 border border-blue-200 rounded-3xl p-5 text-slate-800 space-y-2.5">
              <h3 className="font-black text-sm sm:text-base text-blue-900 flex items-center gap-2">
                <Heart className="w-4 h-4 text-blue-600 fill-blue-600" />
                <span>{t.emergency.instructionsForNearby}</span>
              </h3>
              <ul className="text-xs sm:text-sm space-y-2 text-slate-700 font-medium">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{t.emergency.step1}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{t.emergency.step2}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{t.emergency.step3}</span>
                </li>
              </ul>
            </div>

            {/* Dismiss Safe Button */}
            <button
              type="button"
              onClick={handleDismiss}
              className="w-full py-4 px-6 rounded-2xl sm:rounded-3xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-base flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              <span>{t.emergency.dismiss}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
