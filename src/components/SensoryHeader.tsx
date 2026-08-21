import React, { useState } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Sparkles, 
  BarChart3, 
  Layers,
  Search,
  Plus,
  Loader2,
  TrendingUp,
  X,
  Users,
  ShieldAlert,
  Menu,
  MessageSquareHeart,
  Compass
} from 'lucide-react';
import { ContextEnvironment, SupportLevel, SkillCategory, CartoonBuddy, AppLanguage } from '../types';
import { CONTEXT_LABELS, PRESET_ENVIRONMENTS } from '../data/scenarios';
import { CARTOON_BUDDIES } from '../data/cartoonBuddies';
import { TRANSLATIONS } from '../data/translations';
import { LanguageSelector } from './LanguageSelector';
import { playGentleChime } from '../utils/audio';

interface SensoryHeaderProps {
  currentContext: ContextEnvironment;
  onSelectContext: (context: ContextEnvironment) => void;
  supportLevel: SupportLevel;
  onSelectSupportLevel: (level: SupportLevel) => void;
  starTokens: number;
  isCaregiverView: boolean;
  onToggleCaregiverView: () => void;
  isAudioMuted: boolean;
  onToggleAudioMute: () => void;
  selectedSkill: SkillCategory;
  onSelectSkill: (skill: SkillCategory) => void;
  skillTitle: string;
  onSearchCustomEnvironment: (query: string) => void;
  isGeneratingCustomEnv?: boolean;
  currentDifficultyScore?: number;
  selectedBuddy?: CartoonBuddy;
  onOpenBuddyPicker?: () => void;
  onSwitchPortal?: () => void;
  language: AppLanguage;
  onSelectLanguage: (lang: AppLanguage) => void;
  onTriggerEmergency?: () => void;
  onToggleMenu?: () => void;
  onOpenAIChat?: () => void;
  onOpenOnboardingGuide?: () => void;
}

export const SensoryHeader: React.FC<SensoryHeaderProps> = ({
  currentContext,
  onSelectContext,
  supportLevel,
  onSelectSupportLevel,
  starTokens,
  isCaregiverView,
  onToggleCaregiverView,
  isAudioMuted,
  onToggleAudioMute,
  skillTitle,
  onSearchCustomEnvironment,
  isGeneratingCustomEnv = false,
  selectedBuddy = CARTOON_BUDDIES[0],
  onOpenBuddyPicker,
  onSwitchPortal,
  language,
  onSelectLanguage,
  onTriggerEmergency,
  onToggleMenu,
  onOpenAIChat,
  onOpenOnboardingGuide,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const t = TRANSLATIONS[language];

  const levelMeta = {
    1: { name: t.levels.l1Short, color: 'bg-[#38A169]', difficultyLabel: 'Basic Task' },
    2: { name: t.levels.l2Short, color: 'bg-[#4A90E2]', difficultyLabel: 'Guided Task' },
    3: { name: t.levels.l3Short, color: 'bg-[#805AD5]', difficultyLabel: 'Independent Challenge' },
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    playGentleChime('click');
    onSearchCustomEnvironment(searchQuery.trim());
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const currentContextInfo = CONTEXT_LABELS[currentContext] || {
    title: currentContext.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    emoji: '🌟',
    bgBadge: 'bg-[#EBF8FF] text-[#2B6CB0] border-[#BEE3F8]',
  };

  return (
    <header className="w-full mb-6">
      {/* Top Sleek Navigation Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        {/* Eyebrow & Skill Title */}
        <div className="flex items-center gap-3">
          {onToggleMenu && (
            <button
              type="button"
              onClick={onToggleMenu}
              className="p-2.5 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 shadow-2xs text-slate-700 font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all shrink-0"
              title="Open Categories Menu"
            >
              <Menu className="w-4 h-4 text-blue-600" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          )}

          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs uppercase tracking-widest font-bold text-[#4A90E2]">
                {t.appName}
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#EBF8FF] text-[#2B6CB0] border border-[#BEE3F8] flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-[#4A90E2]" />
                {levelMeta[supportLevel].difficultyLabel}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1A202C] tracking-tight">
              {skillTitle || t.categories.environment}
            </h1>
          </div>
        </div>

        {/* Sleek Pill Badges and Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {/* Language Selector Pill */}
          <LanguageSelector
            currentLanguage={language}
            onSelectLanguage={onSelectLanguage}
          />

          {/* Cartoon Buddy Pill & Switcher */}
          {onOpenBuddyPicker && (
            <button
              onClick={onOpenBuddyPicker}
              className="bg-amber-50 hover:bg-amber-100 border border-amber-300 px-3.5 py-1.5 rounded-full shadow-xs flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-900 transition-all cursor-pointer"
              title="Change your cartoon practice companion"
            >
              <span className="text-lg">{selectedBuddy.emoji}</span>
              <span>{selectedBuddy.name}</span>
            </button>
          )}

          {/* Direct AI Chat & Guide Triggers */}
          {onOpenAIChat && (
            <button
              onClick={() => {
                playGentleChime('click');
                onOpenAIChat();
              }}
              className="bg-teal-600 hover:bg-teal-700 text-white px-3.5 py-1.5 rounded-full shadow-xs flex items-center gap-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer hover:scale-105"
              title="Open AI Character Chatbot & Mentor"
            >
              <MessageSquareHeart className="w-3.5 h-3.5" />
              <span>AI Chat 💬</span>
            </button>
          )}

          {onOpenOnboardingGuide && (
            <button
              onClick={() => {
                playGentleChime('click');
                onOpenOnboardingGuide();
              }}
              className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-full shadow-xs flex items-center gap-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer hover:scale-105"
              title="Explore Subtopic Adventure Map"
            >
              <Compass className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Guide 🗺️</span>
            </button>
          )}

          {/* Star Tokens Pill */}
          <div className="bg-white px-3.5 py-1.5 rounded-full shadow-xs border border-[#D1E1E6] flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#B7791F]">
            <Sparkles className="w-4 h-4 text-[#ECC94B] fill-[#ECC94B]" />
            <span>{starTokens} {t.actions.stars}</span>
          </div>

          {/* Audio Quick Mute */}
          <button
            onClick={() => {
              playGentleChime('click');
              onToggleAudioMute();
            }}
            title={isAudioMuted ? "Unmute Audio" : "Mute Audio"}
            className={`p-2 rounded-full border transition-all cursor-pointer ${
              isAudioMuted 
                ? 'bg-rose-50 border-rose-200 text-rose-600' 
                : 'bg-white border-[#D1E1E6] text-[#4A5568] hover:text-[#4A90E2] hover:bg-[#F7FAFC] shadow-xs'
            }`}
            aria-label={isAudioMuted ? "Unmute Audio" : "Mute Audio"}
          >
            {isAudioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#4A90E2]" />}
          </button>

          {/* Switch Portal Button */}
          {onSwitchPortal && (
            <button
              onClick={onSwitchPortal}
              className="py-1.5 px-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
              title="Return to portal selection"
            >
              <Users className="w-3.5 h-3.5" />
              <span>{t.switchPortal}</span>
            </button>
          )}

          {/* Caregiver Portal Direct Button */}
          <button
            onClick={() => {
              playGentleChime('click');
              onToggleCaregiverView();
            }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-bold text-xs sm:text-sm border border-blue-300 bg-blue-50 text-blue-800 hover:bg-blue-100 shadow-xs cursor-pointer transition-all"
            title="Open Parent & Therapist Portal"
          >
            <BarChart3 className="w-4 h-4 text-blue-600" />
            <span>{t.parentPortalTitle.split('&')[0]}</span>
          </button>
        </div>
      </div>

      {/* Interactive Environment Exploration & Search Bar */}
      <div className="bg-white/95 backdrop-blur-xs rounded-2xl p-3 sm:p-4 border border-[#D1E1E6] shadow-xs space-y-3">
        {/* Row 1: Search Input & Custom Environment Trigger */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <Search className="w-4 h-4 text-[#718096] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search or type any environment (e.g. Temple, Game Ground, Swimming Pool, Zoo...)"
              className="w-full pl-10 pr-24 py-2.5 bg-[#F7FAFC] border border-[#E2E8F0] focus:border-[#4A90E2] focus:bg-white rounded-xl text-xs sm:text-sm text-[#2D3748] placeholder-[#A0AEC0] outline-none transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-20 top-1/2 -translate-y-1/2 p-1 text-[#A0AEC0] hover:text-[#4A5568]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="submit"
              disabled={isGeneratingCustomEnv || !searchQuery.trim()}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#4A90E2] hover:bg-[#3182CE] disabled:opacity-50 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1 shadow-2xs cursor-pointer"
            >
              {isGeneratingCustomEnv ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span>Loading...</span>
                </>
              ) : (
                <span>Transform 🌟</span>
              )}
            </button>
          </form>

          {/* Quick Browse Dropdown Trigger */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="px-3.5 py-2.5 bg-[#F7FAFC] hover:bg-[#EDF2F7] text-[#4A5568] border border-[#E2E8F0] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4 text-[#4A90E2]" />
            <span>{isSearchOpen ? 'Hide Places' : 'Explore Places'}</span>
          </button>
        </div>

        {/* Extended Preset Environment Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5 scrollbar-none">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#718096] shrink-0">
            Presets:
          </span>
          <div className="flex gap-1.5 flex-nowrap shrink-0">
            {PRESET_ENVIRONMENTS.map(env => (
              <button
                key={env.id}
                onClick={() => {
                  playGentleChime('click');
                  onSelectContext(env.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border shrink-0 flex items-center gap-1.5 cursor-pointer ${
                  currentContext === env.id
                    ? 'bg-[#4A90E2] text-white border-[#4A90E2] shadow-xs'
                    : 'bg-[#F7FAFC] text-[#4A5568] border-[#EDF2F7] hover:bg-[#EBF3F5]'
                }`}
              >
                <span>{env.emoji}</span>
                <span>{env.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dropdown Environment Explorer (when opened) */}
        {isSearchOpen && (
          <div className="pt-2 border-t border-[#EDF2F7] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 animate-in fade-in duration-200">
            {PRESET_ENVIRONMENTS.map(env => (
              <button
                key={env.id}
                onClick={() => {
                  playGentleChime('click');
                  onSelectContext(env.id);
                  setIsSearchOpen(false);
                }}
                className={`p-2.5 rounded-xl text-left border transition-all flex items-start gap-2.5 cursor-pointer ${
                  currentContext === env.id
                    ? 'bg-[#EBF8FF] border-[#4A90E2] shadow-2xs'
                    : 'bg-[#F7FAFC] border-[#EDF2F7] hover:bg-white hover:border-[#CBD5E0]'
                }`}
              >
                <span className="text-2xl shrink-0 p-1 bg-white rounded-lg border border-[#EDF2F7]">
                  {env.emoji}
                </span>
                <div>
                  <div className="text-xs font-bold text-[#1A202C]">{env.title}</div>
                  <div className="text-[11px] text-[#718096] leading-tight">{env.description}</div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Row 2: Adaptive Support Level Fading Switcher */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2 border-t border-[#EDF2F7]">
          <div className="flex items-center gap-1.5 text-xs text-[#718096]">
            <Layers className="w-3.5 h-3.5 text-[#4A90E2]" />
            <span className="font-bold text-[#4A5568]">Adaptive Difficulty Support:</span>
            <span>Correct answers step up difficulty smoothly</span>
          </div>

          <div className="flex gap-1.5 w-full sm:w-auto">
            <button
              onClick={() => {
                playGentleChime('click');
                onSelectSupportLevel(1);
              }}
              className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                supportLevel === 1
                  ? 'bg-[#38A169] text-white border-[#38A169] shadow-xs'
                  : 'bg-[#F7FAFC] text-[#4A5568] border-[#EDF2F7] hover:bg-[#EBF3F5]'
              }`}
            >
              {t.levels.l1}
            </button>

            <button
              onClick={() => {
                playGentleChime('click');
                onSelectSupportLevel(2);
              }}
              className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                supportLevel === 2
                  ? 'bg-[#4A90E2] text-white border-[#4A90E2] shadow-xs'
                  : 'bg-[#F7FAFC] text-[#4A5568] border-[#EDF2F7] hover:bg-[#EBF3F5]'
              }`}
            >
              {t.levels.l2}
            </button>

            <button
              onClick={() => {
                playGentleChime('click');
                onSelectSupportLevel(3);
              }}
              className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                supportLevel === 3
                  ? 'bg-[#805AD5] text-white border-[#805AD5] shadow-xs'
                  : 'bg-[#F7FAFC] text-[#4A5568] border-[#EDF2F7] hover:bg-[#EBF3F5]'
              }`}
            >
              {t.levels.l3}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
