import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  CheckSquare, 
  ShieldCheck, 
  ShieldAlert,
  BookOpen,
  Sparkles, 
  Palette, 
  Menu, 
  X, 
  Users, 
  Smile, 
  ChevronRight,
  Eye,
  Clock,
  MessageSquareHeart,
  MapPin,
  Bot,
  Briefcase
} from 'lucide-react';
import { ChildCategory, AppLanguage, CartoonBuddy } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LanguageSelector } from './LanguageSelector';
import { playGentleChime } from '../utils/audio';

interface ChildSidebarMenuProps {
  activeCategory: ChildCategory;
  onSelectCategory: (category: ChildCategory) => void;
  language: AppLanguage;
  onSelectLanguage: (lang: AppLanguage) => void;
  onTriggerEmergency: () => void;
  buddy: CartoonBuddy;
  onOpenBuddyPicker: () => void;
  starTokens: number;
  onSwitchPortal: () => void;
  isOpen: boolean;
  onToggleOpen: () => void;
  screenTimeSecondsLeft?: number;
  onOpenScreenTimeModal?: () => void;
  onOpenAIChat?: () => void;
  onOpenOnboardingGuide?: () => void;
}

export const ChildSidebarMenu: React.FC<ChildSidebarMenuProps> = ({
  activeCategory,
  onSelectCategory,
  language,
  onSelectLanguage,
  onTriggerEmergency,
  buddy,
  onOpenBuddyPicker,
  starTokens,
  onSwitchPortal,
  isOpen,
  onToggleOpen,
  screenTimeSecondsLeft = 45 * 60,
  onOpenScreenTimeModal,
  onOpenAIChat,
  onOpenOnboardingGuide,
}) => {
  const t = TRANSLATIONS[language];

  const menuItems = [
    {
      id: 'game_mode' as ChildCategory,
      title: language === 'ta' ? 'விளையாட்டு பாதை (Game)' : language === 'hi' ? 'खेल का नक्शा (Game)' : 'Adventure Game Map',
      desc: language === 'ta' ? '9 நிலைகள் கொண்ட கற்றல் விளையாட்டு' : language === 'hi' ? '9 स्तरों का इंटरएक्टिव खेल' : '9 Level Learning Adventure',
      icon: Sparkles,
      emoji: '🎮',
      badge: 'Home',
    },
    {
      id: 'ai_buddy' as ChildCategory,
      title: t.categories.aiBuddy,
      desc: t.categories.aiBuddyDesc,
      icon: MessageSquareHeart,
      emoji: '🌸',
      badge: 'Voice',
    },
    {
      id: 'environment' as ChildCategory,
      title: t.categories.environment,
      desc: t.categories.environmentDesc,
      icon: Compass,
      emoji: '🌍',
      badge: '1',
    },
    {
      id: 'daily_tasks' as ChildCategory,
      title: t.categories.dailyTasks,
      desc: t.categories.dailyTasksDesc,
      icon: CheckSquare,
      emoji: '🧼',
      badge: '2',
    },
    {
      id: 'dos_and_donts' as ChildCategory,
      title: t.categories.dosAndDonts,
      desc: t.categories.dosAndDontsDesc,
      icon: ShieldCheck,
      emoji: '🛡️',
      badge: '3',
    },
    {
      id: 'body_safety' as ChildCategory,
      title: t.categories.bodySafety,
      desc: t.categories.bodySafetyDesc,
      icon: ShieldAlert,
      emoji: '🫧',
      badge: '4',
    },
    {
      id: 'storytelling' as ChildCategory,
      title: t.categories.storytelling,
      desc: t.categories.storytellingDesc,
      icon: BookOpen,
      emoji: '📖',
      badge: '5',
    },
    {
      id: 'fun_and_learn' as ChildCategory,
      title: t.categories.funAndLearn,
      desc: t.categories.funAndLearnDesc,
      icon: Palette,
      emoji: '🎨',
      badge: '6',
    },
    {
      id: 'drawing_puzzles' as ChildCategory,
      title: t.categories.drawingPuzzles,
      desc: t.categories.drawingPuzzlesDesc,
      icon: Sparkles,
      emoji: '🖍️',
      badge: '7',
    },
    {
      id: 'explore_world' as ChildCategory,
      title: t.categories.exploreWorld,
      desc: t.categories.exploreWorldDesc,
      icon: Compass,
      emoji: '🗺️',
      badge: '8',
    },
    {
      id: 'job_assistant' as ChildCategory,
      title: t.categories.jobAssistant,
      desc: t.categories.jobAssistantDesc,
      icon: Briefcase,
      emoji: '💼',
      badge: '9',
    },
  ];

  const handleItemClick = (catId: ChildCategory) => {
    playGentleChime('click');
    onSelectCategory(catId);
    if (window.innerWidth < 1024) {
      onToggleOpen();
    }
  };

  const minutesRemaining = Math.floor(screenTimeSecondsLeft / 60);
  const secondsRemaining = screenTimeSecondsLeft % 60;
  const isScreenTimeWarning = minutesRemaining <= 5;

  return (
    <>
      {/* Mobile / Tablet Backdrop Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onToggleOpen}
            className="fixed inset-0 z-40 bg-[#29324D]/40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Left Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-white border-r border-[#D9DCE5] flex flex-col justify-between transition-all duration-300 shadow-xl lg:shadow-none text-[#29324D] ${
          isOpen ? 'w-72 sm:w-80 translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-20 xl:w-72'
        }`}
      >
        {/* Top Header & App Branding */}
        <div className="p-4 sm:p-5 border-b border-[#D9DCE5] flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-11 h-11 rounded-2xl bg-[#5B5FEF] text-white flex items-center justify-center text-xl shrink-0 shadow-xs">
              ✨
            </div>
            <div className={`transition-opacity duration-200 ${!isOpen ? 'lg:hidden xl:block' : 'block'}`}>
              <h2 className="text-sm font-black text-[#29324D] tracking-tight leading-tight">
                {t.appName.split('(')[0]}
              </h2>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#5B5FEF]">
                {t.childPortalTitle}
              </span>
            </div>
          </div>

          {/* Close button on mobile or toggle on desktop */}
          <button
            type="button"
            onClick={onToggleOpen}
            className="p-2 rounded-xl bg-[#F7F5EF] hover:bg-[#EEF0FE] text-[#747B91] hover:text-[#5B5FEF] transition-colors cursor-pointer"
            title={isOpen ? "Collapse Menu" : "Expand Menu"}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Companion Buddy Badge & AI Chat Guide Action */}
        <div className="px-4 py-3 border-b border-[#D9DCE5] bg-[#FFF6EC] space-y-2">
          <button
            type="button"
            onClick={onOpenBuddyPicker}
            className="w-full flex items-center justify-between p-2 rounded-2xl bg-white hover:bg-[#FFF6EC] border border-[#FFB86B]/40 shadow-xs transition-all cursor-pointer group text-left"
            title="Click to switch cartoon companion"
          >
            <div className="flex items-center gap-2.5 overflow-hidden">
              <span className="text-2xl group-hover:scale-110 transition-transform shrink-0">
                {buddy.emoji}
              </span>
              <div className={`overflow-hidden ${!isOpen ? 'lg:hidden xl:block' : 'block'}`}>
                <div className="text-[10px] uppercase font-bold text-[#FFB86B]">AI Practice Buddy</div>
                <div className="text-xs font-black text-[#29324D] truncate">{buddy.name}</div>
              </div>
            </div>
            <div className={`text-[10px] font-bold text-[#29324D] bg-[#FFFBEA] border border-[#FFD866] px-2 py-0.5 rounded-full shrink-0 ${!isOpen ? 'lg:hidden xl:block' : 'block'}`}>
              Change 🔄
            </div>
          </button>

          {/* AI Companion Quick Action Chips */}
          <div className={`grid grid-cols-2 gap-1.5 ${!isOpen ? 'lg:hidden xl:grid' : 'grid'}`}>
            {onOpenAIChat && (
              <button
                type="button"
                onClick={() => {
                  playGentleChime('click');
                  onOpenAIChat();
                }}
                className="py-1.5 px-2 rounded-xl bg-[#5B5FEF] hover:bg-[#4E52E2] text-white font-black text-[11px] flex items-center justify-center gap-1 shadow-xs transition-all cursor-pointer"
                title="Open AI Chatbot Guide"
              >
                <MessageSquareHeart className="w-3.5 h-3.5" />
                <span>AI Chat 💬</span>
              </button>
            )}

            {onOpenOnboardingGuide && (
              <button
                type="button"
                onClick={() => {
                  playGentleChime('click');
                  onOpenOnboardingGuide();
                }}
                className="py-1.5 px-2 rounded-xl bg-[#5FC9A5] hover:bg-[#4BB592] text-white font-black text-[11px] flex items-center justify-center gap-1 shadow-xs transition-all cursor-pointer"
                title="Show Subtopic Guide & Tutorial"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Guide 🗺️</span>
              </button>
            )}
          </div>
        </div>

        {/* Navigation Menu Items (Vertical from Top to Bottom) */}
        <div className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
          <div className={`px-3 mb-2 text-[11px] font-black uppercase tracking-wider text-[#747B91] ${!isOpen ? 'lg:hidden xl:block' : 'block'}`}>
            Categories (பிரிவுகள் / श्रेणियां)
          </div>

          {menuItems.map((item) => {
            const isActive = activeCategory === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleItemClick(item.id)}
                className={`w-full p-3 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-3 transition-all border text-left cursor-pointer group ${
                  isActive 
                    ? 'bg-[#5B5FEF] text-white border-[#5B5FEF] shadow-xs' 
                    : 'bg-white hover:bg-[#EEF0FE] text-[#29324D] hover:text-[#5B5FEF] border-[#D9DCE5]'
                }`}
                title={item.title}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                  isActive ? 'bg-white/20' : 'bg-[#F7F5EF]'
                }`}>
                  {item.emoji}
                </div>

                <div className={`flex-1 min-w-0 ${!isOpen ? 'lg:hidden xl:block' : 'block'}`}>
                  <div className="truncate font-black">{item.title}</div>
                  <div className={`text-[10px] font-medium truncate ${isActive ? 'text-white/90' : 'text-[#747B91]'}`}>
                    {item.desc}
                  </div>
                </div>

                {isActive && (
                  <div className={`shrink-0 ${!isOpen ? 'lg:hidden xl:block' : 'block'}`}>
                    <ChevronRight className="w-4 h-4 text-white" />
                  </div>
                )}
              </button>
            );
          })}

          {/* 6. Emergency SOS Siren Button */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                playGentleChime('encourage');
                onTriggerEmergency();
              }}
              className="w-full p-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-xs sm:text-sm flex items-center gap-3 shadow-xs border border-red-500 cursor-pointer transition-all"
              title="Trigger Emergency Safety Siren Alarm"
            >
              <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-lg shrink-0">
                🚨
              </div>
              <div className={`flex-1 text-left ${!isOpen ? 'lg:hidden xl:block' : 'block'}`}>
                <div className="font-black uppercase tracking-wider">{t.categories.emergency}</div>
                <div className="text-[10px] text-red-100 font-medium">Instant Safety Siren</div>
              </div>
            </button>
          </div>
        </div>

        {/* Bottom Panel: Screen Time, Language, Stars & Switch Portal */}
        <div className="p-3 sm:p-4 border-t border-[#D9DCE5] bg-[#F7F5EF] space-y-2">
          {/* 45-Min Screen Time Indicator */}
          {onOpenScreenTimeModal && (
            <button
              type="button"
              onClick={onOpenScreenTimeModal}
              className={`w-full p-2.5 rounded-2xl border transition-all flex items-center justify-between text-left cursor-pointer ${
                isScreenTimeWarning
                  ? 'bg-[#FFF6EC] border-[#FFB86B] text-[#29324D]'
                  : 'bg-white hover:bg-[#EEF0FE] border-[#D9DCE5] text-[#29324D]'
              }`}
              title="45-Minute Screen Time Eye Protection"
            >
              <div className="flex items-center gap-2 overflow-hidden">
                <Eye className="w-4 h-4 text-[#5B5FEF] shrink-0" />
                <div className={`overflow-hidden ${!isOpen ? 'lg:hidden xl:block' : 'block'}`}>
                  <div className="text-[10px] font-black uppercase tracking-wider text-[#5B5FEF]">
                    45m Eye Timer
                  </div>
                  <div className="text-xs font-mono font-bold">
                    {String(minutesRemaining).padStart(2, '0')}:{String(secondsRemaining).padStart(2, '0')} min left
                  </div>
                </div>
              </div>
              <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                isScreenTimeWarning ? 'bg-[#FFB86B] text-white font-black' : 'bg-[#EEF0FE] text-[#5B5FEF]'
              } shrink-0 ${!isOpen ? 'lg:hidden xl:block' : 'block'}`}>
                Rest 👁️
              </div>
            </button>
          )}

          {/* Star Tokens summary */}
          <div className="flex items-center justify-between bg-white p-2 rounded-2xl border border-[#D9DCE5]">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#29324D]">
              <Sparkles className="w-3.5 h-3.5 text-[#FFB86B] fill-[#FFD866] shrink-0" />
              <span className={`${!isOpen ? 'lg:hidden xl:inline' : 'inline'}`}>Rewards</span>
            </div>
            <span className="text-xs font-black bg-[#FFFBEA] text-[#29324D] border border-[#FFD866] px-2 py-0.5 rounded-full">
              {starTokens} ⭐
            </span>
          </div>

          {/* Multilingual Selector */}
          <div className={`${!isOpen ? 'lg:hidden xl:block' : 'block'}`}>
            <LanguageSelector
              currentLanguage={language}
              onSelectLanguage={onSelectLanguage}
            />
          </div>

          {/* Switch to Parent & Therapist Portal */}
          <button
            type="button"
            onClick={onSwitchPortal}
            className="w-full py-2.5 px-3 rounded-2xl bg-white hover:bg-[#EEF0FE] text-[#29324D] hover:text-[#5B5FEF] border border-[#D9DCE5] font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
            title="Go to Parent & Therapist Portal"
          >
            <Users className="w-4 h-4 text-[#5B5FEF] shrink-0" />
            <span className={`${!isOpen ? 'lg:hidden xl:inline' : 'inline'}`}>
              {t.parentPortalTitle.split('&')[0]}
            </span>
          </button>
        </div>
      </aside>
    </>
  );
};


