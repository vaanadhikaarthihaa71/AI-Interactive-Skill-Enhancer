import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, HeartHandshake, ArrowRight, ShieldCheck, Apple, BarChart3, Smile } from 'lucide-react';
import { CARTOON_BUDDIES } from '../data/cartoonBuddies';
import { AppLanguage } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LanguageSelector } from './LanguageSelector';
import { speakText, playGentleChime } from '../utils/audio';

interface PortalSelectorProps {
  onSelectRole: (role: 'child' | 'parent') => void;
  selectedBuddyId: string;
  language: AppLanguage;
  onSelectLanguage: (lang: AppLanguage) => void;
}

export const PortalSelector: React.FC<PortalSelectorProps> = ({ 
  onSelectRole, 
  selectedBuddyId,
  language,
  onSelectLanguage,
}) => {
  const currentBuddy = CARTOON_BUDDIES.find(b => b.id === selectedBuddyId) || CARTOON_BUDDIES[0];
  const t = TRANSLATIONS[language];

  const handleChildSelect = () => {
    playGentleChime('success');
    let welcomeMsg = `Welcome! Let’s play with your cartoon buddy ${currentBuddy.name}!`;
    if (language === 'ta') {
      welcomeMsg = `வணக்கம்! உங்கள் கார்ட்டூன் நண்பர் ${currentBuddy.name} உடன் விளையாடலாம் வாருங்கள்!`;
    } else if (language === 'hi') {
      welcomeMsg = `नमस्ते! आइए आपके कार्टून साथी ${currentBuddy.name} के साथ सीखते हैं!`;
    }

    speakText(welcomeMsg, { lang: language });
    onSelectRole('child');
  };

  const handleParentSelect = () => {
    playGentleChime('click');
    onSelectRole('parent');
  };

  return (
    <div className="min-h-screen bg-[#F7F5EF] flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 font-sans text-[#29324D] relative">
      {/* Background soft ambient sensory shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#5B5FEF]/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#5FC9A5]/15 blur-3xl" />
      </div>

      {/* Top Language Toggle Bar */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
        <LanguageSelector
          currentLanguage={language}
          onSelectLanguage={onSelectLanguage}
        />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* App Title Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#D9DCE5] text-[#5B5FEF] shadow-xs text-xs sm:text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4 text-[#5B5FEF]" />
            <span>{t.appTagline}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#29324D] mb-3">
            {t.choosePortal}
          </h1>
          <p className="text-[#747B91] max-w-lg mx-auto text-base sm:text-lg">
            {t.portalSubtitle}
          </p>
        </motion.div>

        {/* 2 Portal Choice Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 w-full">
          {/* 1. Child Portal Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            id="portal-card-child"
            onClick={handleChildSelect}
            className="group relative cursor-pointer bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 border-2 border-[#D9DCE5] shadow-sm hover:border-[#5B5FEF] transition-all flex flex-col justify-between overflow-hidden"
          >
            {/* Top highlight badge */}
            <div className="absolute top-0 right-0 bg-[#FFB86B] text-[#29324D] px-6 py-2 rounded-bl-3xl text-xs sm:text-sm font-bold shadow-xs">
              Adventure Map 🎮
            </div>

            <div>
              {/* Buddy Avatar Circle Preview */}
              <div className="flex items-center gap-4 mb-5">
                <div className="w-20 h-20 rounded-3xl bg-[#FFF6EC] border-2 border-[#FFB86B]/40 flex items-center justify-center text-4xl shadow-xs group-hover:scale-105 transition-transform">
                  {currentBuddy.emoji}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5B5FEF]">Learner Access</span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#29324D]">{t.childPortalTitle}</h2>
                  <p className="text-xs sm:text-sm text-[#747B91] font-medium">{t.childPortalSubtitle}</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-[#747B91] text-sm sm:text-base leading-relaxed mb-6">
                {t.childPortalDesc}
              </p>

              {/* Feature Chips */}
              <div className="grid grid-cols-2 gap-2 mb-6 text-xs sm:text-sm font-semibold">
                <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-[#EEF0FE] text-[#29324D] border border-[#5B5FEF]/20">
                  <Smile className="w-4 h-4 text-[#5B5FEF] shrink-0" />
                  <span>10 Buddies</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-[#EDFAF4] text-[#29324D] border border-[#5FC9A5]/30">
                  <span className="text-base">⭐</span>
                  <span>9 Mini-Games</span>
                </div>
              </div>
            </div>

            {/* Enter Button */}
            <button 
              type="button"
              className="w-full py-4 px-6 rounded-2xl sm:rounded-3xl bg-[#5B5FEF] hover:bg-[#4E52E2] text-white font-bold text-base sm:text-lg flex items-center justify-center gap-3 shadow-sm transition-all cursor-pointer"
            >
              <span>{t.enterChild}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* 2. Parent & Therapist Portal Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            id="portal-card-parent"
            onClick={handleParentSelect}
            className="group relative cursor-pointer bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 border-2 border-[#D9DCE5] shadow-sm hover:border-[#5FC9A5] transition-all flex flex-col justify-between overflow-hidden"
          >
            {/* Top highlight badge */}
            <div className="absolute top-0 right-0 bg-[#5FC9A5] text-white px-6 py-2 rounded-bl-3xl text-xs sm:text-sm font-bold shadow-xs">
              Clinical & Caregiver 👨‍⚕️
            </div>

            <div>
              {/* Icon / Portal Header */}
              <div className="flex items-center gap-4 mb-5">
                <div className="w-20 h-20 rounded-3xl bg-[#EDFAF4] border-2 border-[#5FC9A5]/40 flex items-center justify-center text-4xl shadow-xs group-hover:scale-105 transition-transform">
                  👨‍⚕️
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#57B894]">Caregiver Access</span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#29324D]">{t.parentPortalTitle}</h2>
                  <p className="text-xs sm:text-sm text-[#747B91] font-medium">{t.parentPortalSubtitle}</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-[#747B91] text-sm sm:text-base leading-relaxed mb-6">
                {t.parentPortalDesc}
              </p>

              {/* Feature Chips */}
              <div className="grid grid-cols-2 gap-2 mb-6 text-xs sm:text-sm font-semibold">
                <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-[#EDFAF4] text-[#29324D] border border-[#5FC9A5]/30">
                  <BarChart3 className="w-4 h-4 text-[#57B894] shrink-0" />
                  <span>7-Day Trajectory</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-[#FFF6EC] text-[#29324D] border border-[#FFB86B]/30">
                  <Apple className="w-4 h-4 text-[#FFB86B] shrink-0" />
                  <span>Diet & Growth</span>
                </div>
              </div>
            </div>

            {/* Enter Button */}
            <button 
              type="button"
              className="w-full py-4 px-6 rounded-2xl sm:rounded-3xl bg-[#29324D] hover:bg-[#1E253A] text-white font-bold text-base sm:text-lg flex items-center justify-center gap-3 shadow-sm transition-all cursor-pointer"
            >
              <span>{t.enterParent}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Sensory Comfort Notice Footer */}
        <div className="mt-8 sm:mt-12 text-center text-xs sm:text-sm text-[#747B91] flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#57B894]" />
          <span>Sensory-safe pastels, Tamil / English / Hindi audio, and calm paced interactions</span>
        </div>
      </div>
    </div>
  );
};
