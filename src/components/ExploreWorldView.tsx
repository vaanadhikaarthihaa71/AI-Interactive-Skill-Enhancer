import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Sparkles,
  Volume2,
  VolumeX,
  CheckCircle2,
  RotateCcw,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  BookOpen,
  Award,
  Compass,
  Star,
  Landmark,
  Utensils,
  Cpu,
  Trees,
  HelpCircle,
  Trophy,
  Menu
} from 'lucide-react';
import { AppLanguage, CartoonBuddy } from '../types';
import { TN_DISTRICTS, DistrictInfo, DistrictQuizQuestion, UniquenessFeature } from '../data/tamilNaduDistricts';
import { TRANSLATIONS } from '../data/translations';
import { speakText, stopSpeaking, playGentleChime } from '../utils/audio';

interface ExploreWorldViewProps {
  language: AppLanguage;
  buddy: CartoonBuddy;
  speechRate?: number;
  onEarnStars?: () => void;
  onToggleMenu?: () => void;
}

export const ExploreWorldView: React.FC<ExploreWorldViewProps> = ({
  language,
  buddy,
  speechRate = 0.85,
  onEarnStars,
  onToggleMenu,
}) => {
  const t = TRANSLATIONS[language];
  const ew = t.exploreWorldUI;

  // Selected district ID (default to Kanchipuram)
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('kanchipuram');
  const [activeTab, setActiveTab] = useState<'uniqueness' | 'story' | 'quiz'>('uniqueness');
  const [selectedZone, setSelectedZone] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [activeSpeakingText, setActiveSpeakingText] = useState<string | null>(null);

  // Quiz state: map of questionId -> selectedOptionId
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [answeredFeedback, setAnsweredFeedback] = useState<Record<string, boolean>>({});
  const [completedDistricts, setCompletedDistricts] = useState<Set<string>>(new Set());

  // Current active district object
  const currentDistrict = useMemo(() => {
    const found = TN_DISTRICTS.find(d => d.id === selectedDistrictId);
    return found || TN_DISTRICTS[0];
  }, [selectedDistrictId]);

  // Filtered districts list
  const filteredDistricts = useMemo(() => {
    return TN_DISTRICTS.filter(d => {
      const matchZone = selectedZone === 'All' || d.zone === selectedZone;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchZone;

      const matchNameEn = d.name.toLowerCase().includes(q);
      const matchNameTa = d.nameTa.toLowerCase().includes(q);
      const matchNameHi = d.nameHi.toLowerCase().includes(q);
      const matchTagline = d.tagline.toLowerCase().includes(q) || d.taglineTa.toLowerCase().includes(q);
      const matchTemple = d.uniqueness.templeMonument.title.toLowerCase().includes(q);
      const matchFood = d.uniqueness.famousFood.title.toLowerCase().includes(q);
      const matchCraft = d.uniqueness.craftOrIndustry.title.toLowerCase().includes(q);

      return matchZone && (matchNameEn || matchNameTa || matchNameHi || matchTagline || matchTemple || matchFood || matchCraft);
    });
  }, [selectedZone, searchQuery]);

  const zones = ['All', 'North', 'South', 'Central', 'West', 'Coastal'];

  // Handle Voice Audio Reading
  const handleSpeak = (text: string) => {
    if (isSpeaking && activeSpeakingText === text) {
      stopSpeaking();
      setIsSpeaking(false);
      setActiveSpeakingText(null);
      return;
    }
    stopSpeaking();
    setIsSpeaking(true);
    setActiveSpeakingText(text);
    speakText(text, {
      lang: language,
      rate: speechRate,
      pitch: 1.0,
      onEnd: () => {
        setIsSpeaking(false);
        setActiveSpeakingText(null);
      },
      onError: () => {
        setIsSpeaking(false);
        setActiveSpeakingText(null);
      },
    });
  };

  const getDistrictName = (district: DistrictInfo) => {
    if (language === 'ta') return district.nameTa;
    if (language === 'hi') return district.nameHi;
    return district.name;
  };

  const getDistrictTagline = (district: DistrictInfo) => {
    if (language === 'ta') return district.taglineTa;
    if (language === 'hi') return district.taglineHi;
    return district.tagline;
  };

  const getUniquenessContent = (item: UniquenessFeature) => {
    let title = item.title;
    let desc = item.desc;
    let tags = item.visualTags || [];
    if (language === 'ta') {
      title = item.titleTa || item.title;
      desc = item.descTa || item.desc;
      tags = item.visualTagsTa || item.visualTags || [];
    } else if (language === 'hi') {
      title = item.titleHi || item.title;
      desc = item.descHi || item.desc;
      tags = item.visualTagsHi || item.visualTags || [];
    }
    return {
      title,
      desc,
      tags,
      image: item.image,
      visualAlt: item.visualAlt || title,
      emoji: item.emoji,
    };
  };

  const getStoryTitle = (district: DistrictInfo) => {
    if (language === 'ta') return district.story.titleTa;
    if (language === 'hi') return district.story.titleHi;
    return district.story.title;
  };

  const getStoryParagraph = (para: { en: string; ta: string; hi: string }) => {
    if (language === 'ta') return para.ta;
    if (language === 'hi') return para.hi;
    return para.en;
  };

  // Handle Quiz Option Selection
  const handleSelectQuizOption = (question: DistrictQuizQuestion, optionId: string) => {
    playGentleChime('click');
    const isCorrect = optionId === question.correctOptionId;
    setSelectedAnswers(prev => ({ ...prev, [question.id]: optionId }));
    setAnsweredFeedback(prev => ({ ...prev, [question.id]: isCorrect }));

    if (isCorrect) {
      playGentleChime('success');
      if (onEarnStars) {
        onEarnStars();
      }
      // Check if all questions in district are answered correctly
      const updatedAnswers = { ...selectedAnswers, [question.id]: optionId };
      const allCorrect = currentDistrict.quiz.every(q => updatedAnswers[q.id] === q.correctOptionId);
      if (allCorrect) {
        setCompletedDistricts(prev => new Set([...prev, currentDistrict.id]));
      }
    } else {
      playGentleChime('hint');
    }
  };

  // Reset current district quiz
  const handleResetQuiz = () => {
    playGentleChime('click');
    const updatedAnswers = { ...selectedAnswers };
    const updatedFeedback = { ...answeredFeedback };
    currentDistrict.quiz.forEach(q => {
      delete updatedAnswers[q.id];
      delete updatedFeedback[q.id];
    });
    setSelectedAnswers(updatedAnswers);
    setAnsweredFeedback(updatedFeedback);
  };

  // Switch to next/previous district
  const handleNavigateDistrict = (direction: 'next' | 'prev') => {
    stopSpeaking();
    setIsSpeaking(false);
    setActiveSpeakingText(null);
    const currentIndex = TN_DISTRICTS.findIndex(d => d.id === currentDistrict.id);
    let nextIndex = 0;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % TN_DISTRICTS.length;
    } else {
      nextIndex = (currentIndex - 1 + TN_DISTRICTS.length) % TN_DISTRICTS.length;
    }
    setSelectedDistrictId(TN_DISTRICTS[nextIndex].id);
    playGentleChime('click');
  };

  // Count correct quiz answers for current district
  const correctCount = currentDistrict.quiz.filter(q => selectedAnswers[q.id] === q.correctOptionId).length;
  const isDistrictQuizComplete = correctCount === currentDistrict.quiz.length && currentDistrict.quiz.length > 0;

  return (
    <div className="w-full space-y-6 max-w-6xl mx-auto pb-12">
      {/* 1. Header Banner with AI Buddy */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 rounded-3xl p-5 sm:p-7 text-white shadow-xl relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-10 w-40 h-40 rounded-full bg-amber-400/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 max-w-2xl">
            {onToggleMenu && (
              <button
                type="button"
                onClick={onToggleMenu}
                className="p-2.5 rounded-2xl bg-white/20 hover:bg-white/30 border border-white/30 text-white font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all shrink-0 mt-0.5"
                title="Open Categories Menu"
              >
                <Menu className="w-4 h-4 text-white" />
                <span className="hidden sm:inline">Menu</span>
              </button>
            )}
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-bold tracking-wide uppercase text-amber-300 border border-white/20">
                <Compass className="w-3.5 h-3.5" />
                <span>{ew.title}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-3">
                <span>{ew.title}</span>
              </h1>
              <p className="text-sm sm:text-base text-blue-100/95 font-medium leading-relaxed">
                {ew.subtitle}
              </p>
            </div>
          </div>

          {/* AI Buddy Companion Card */}
          <div className="flex items-center gap-3 bg-white/15 backdrop-blur-md p-3.5 rounded-2xl border border-white/25 shadow-sm shrink-0">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-400 flex items-center justify-center text-2xl shadow-md">
              {buddy.emoji}
            </div>
            <div>
              <div className="text-xs font-semibold text-amber-200 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>{ew.tutorGuide}</span>
              </div>
              <div className="text-sm font-black text-white">{buddy.name}</div>
              <div className="text-[11px] text-blue-100 font-medium">
                {completedDistricts.size} / {TN_DISTRICTS.length} {language === 'ta' ? 'மாவட்டங்கள் நிறைவு' : language === 'hi' ? 'जिले पूर्ण' : 'explored'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. District Horizontal Selector & Search Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200/90 space-y-4">
        {/* Search and Zone Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={ew.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-slate-800 placeholder-slate-400 rounded-2xl text-xs sm:text-sm font-semibold border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                ✕
              </button>
            )}
          </div>

          {/* Zone Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {zones.map(zone => (
              <button
                key={zone}
                onClick={() => {
                  setSelectedZone(zone);
                  playGentleChime('click');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedZone === zone
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {zone === 'All' ? ew.allDistricts : zone}
              </button>
            ))}
          </div>
        </div>

        {/* District Carousel / Grid Chips */}
        <div className="flex items-center gap-2.5 overflow-x-auto py-1 scrollbar-none">
          {filteredDistricts.map(district => {
            const isSelected = district.id === currentDistrict.id;
            const isDone = completedDistricts.has(district.id);
            return (
              <motion.button
                key={district.id}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  stopSpeaking();
                  setIsSpeaking(false);
                  setActiveSpeakingText(null);
                  setSelectedDistrictId(district.id);
                  playGentleChime('click');
                }}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap transition-all cursor-pointer border ${
                  isSelected
                    ? `bg-gradient-to-r ${district.badgeGradient} text-white shadow-md border-transparent scale-102`
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                }`}
              >
                <span className="text-base">{district.emoji}</span>
                <span>{getDistrictName(district)}</span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* 3. Main Selected District Showcase Card */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        {/* District Header Strip */}
        <div className={`p-5 sm:p-7 bg-gradient-to-r ${currentDistrict.badgeGradient} text-white relative`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="px-3 py-0.5 bg-white/20 backdrop-blur-md rounded-full text-xs font-black uppercase tracking-wider text-amber-200">
                  {currentDistrict.zone} Zone
                </span>
                {completedDistricts.has(currentDistrict.id) && (
                  <span className="px-3 py-0.5 bg-emerald-500/90 text-white rounded-full text-xs font-bold flex items-center gap-1">
                    <Trophy className="w-3 h-3" />
                    <span>{language === 'ta' ? 'முழு வெற்றி' : language === 'hi' ? 'पूर्ण' : 'Mastered'}</span>
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight flex items-center gap-3">
                <span>{currentDistrict.emoji}</span>
                <span>{getDistrictName(currentDistrict)}</span>
              </h2>
              <p className="text-sm sm:text-base text-white/90 font-medium max-w-2xl">
                {getDistrictTagline(currentDistrict)}
              </p>
            </div>

            {/* Actions: Narration Button & Prev/Next Switcher */}
            <div className="flex items-center gap-2 shrink-0">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const speechText = `${getDistrictName(currentDistrict)}. ${getDistrictTagline(currentDistrict)}.`;
                  handleSpeak(speechText);
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-md cursor-pointer ${
                  isSpeaking && activeSpeakingText?.includes(getDistrictName(currentDistrict))
                    ? 'bg-amber-400 text-slate-900 animate-pulse'
                    : 'bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-md'
                }`}
              >
                {isSpeaking && activeSpeakingText?.includes(getDistrictName(currentDistrict)) ? (
                  <>
                    <VolumeX className="w-4 h-4" />
                    <span>{language === 'ta' ? 'நிறுத்து' : language === 'hi' ? 'रोकें' : 'Stop Audio'}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" />
                    <span>{ew.listenStory}</span>
                  </>
                )}
              </motion.button>

              <div className="flex items-center gap-1 bg-black/20 p-1 rounded-2xl border border-white/20">
                <button
                  onClick={() => handleNavigateDistrict('prev')}
                  className="p-2 hover:bg-white/20 rounded-xl text-white transition-colors cursor-pointer"
                  title="Previous District"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleNavigateDistrict('next')}
                  className="p-2 hover:bg-white/20 rounded-xl text-white transition-colors cursor-pointer"
                  title="Next District"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs: Uniqueness, Illustrated Story, Fun Quiz */}
        <div className="flex border-b border-slate-200 bg-slate-50/70 p-2 gap-2">
          <button
            onClick={() => {
              setActiveTab('uniqueness');
              playGentleChime('click');
            }}
            className={`flex-1 py-3 px-4 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'uniqueness'
                ? 'bg-white text-blue-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>{ew.uniquenessTab}</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('story');
              playGentleChime('click');
            }}
            className={`flex-1 py-3 px-4 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'story'
                ? 'bg-white text-pink-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <BookOpen className="w-4 h-4 text-pink-500" />
            <span>{ew.storyTab}</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('quiz');
              playGentleChime('click');
            }}
            className={`flex-1 py-3 px-4 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'quiz'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Award className="w-4 h-4 text-emerald-500" />
            <span>{ew.quizTab}</span>
            {isDistrictQuizComplete && (
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            )}
          </button>
        </div>

        {/* Tab Content Panes */}
        <div className="p-5 sm:p-8">
          <AnimatePresence mode="wait">
            {/* TAB 1: UNIQUENESS & HIGHLIGHTS */}
            {activeTab === 'uniqueness' && (
              <motion.div
                key="uniqueness"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500" />
                    <span>{ew.uniquenessTitle}</span>
                  </h3>
                  <div className="text-xs font-semibold text-slate-500">
                    {language === 'ta' ? '4 முக்கிய சிறப்பம்சங்கள்' : language === 'hi' ? '4 मुख्य विशेषताएँ' : '4 Core Heritage Highlights'}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  {/* 1. Temple & Architecture */}
                  {(() => {
                    const content = getUniquenessContent(currentDistrict.uniqueness.templeMonument);
                    const isCardSpeaking = isSpeaking && activeSpeakingText === `${content.title}. ${content.desc}`;
                    return (
                      <div className="bg-white rounded-3xl overflow-hidden border-2 border-amber-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
                        <div>
                          {content.image ? (
                            <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-amber-50">
                              <img
                                src={content.image}
                                alt={content.visualAlt}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 bg-amber-600/90 backdrop-blur-md text-white rounded-full text-xs font-black shadow-md">
                                <Landmark className="w-3.5 h-3.5" />
                                <span>{ew.templeMonument}</span>
                              </div>
                              <div className="absolute top-3 right-3 text-2xl bg-white/90 backdrop-blur-md w-9 h-9 rounded-2xl flex items-center justify-center shadow-md">
                                {content.emoji}
                              </div>
                            </div>
                          ) : (
                            <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-500 to-orange-500 text-white flex items-center justify-between">
                              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-black">
                                <Landmark className="w-3.5 h-3.5 text-white" />
                                <span>{ew.templeMonument}</span>
                              </div>
                              <span className="text-2xl">{content.emoji}</span>
                            </div>
                          )}

                          <div className="p-5 sm:p-6 space-y-3">
                            {content.tags && content.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-0.5">
                                {content.tags.map((tag, idx) => (
                                  <span
                                    key={idx}
                                    className="px-2.5 py-1 bg-amber-50 text-amber-900 border border-amber-200/80 rounded-xl text-[11px] sm:text-xs font-bold"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}

                            <h4 className="text-base sm:text-lg font-black text-[#29324D] leading-snug">
                              {content.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-[#747B91] font-medium leading-relaxed">
                              {content.desc}
                            </p>
                          </div>
                        </div>

                        <div className="p-5 sm:p-6 pt-0 flex justify-end">
                          <button
                            onClick={() => handleSpeak(`${content.title}. ${content.desc}`)}
                            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              isCardSpeaking
                                ? 'bg-amber-500 text-white shadow-sm animate-pulse'
                                : 'bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200'
                            }`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span className="whitespace-nowrap">
                              {isCardSpeaking ? (language === 'ta' ? 'பேசுகிறது' : language === 'hi' ? 'बोल रहा है' : 'Playing') : ew.listenStory}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* 2. Famous Crafts & Industry */}
                  {(() => {
                    const content = getUniquenessContent(currentDistrict.uniqueness.craftOrIndustry);
                    const isCardSpeaking = isSpeaking && activeSpeakingText === `${content.title}. ${content.desc}`;
                    return (
                      <div className="bg-white rounded-3xl overflow-hidden border-2 border-blue-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
                        <div>
                          {content.image ? (
                            <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-blue-50">
                              <img
                                src={content.image}
                                alt={content.visualAlt}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 bg-blue-600/90 backdrop-blur-md text-white rounded-full text-xs font-black shadow-md">
                                <Cpu className="w-3.5 h-3.5" />
                                <span>{ew.craftIndustry}</span>
                              </div>
                              <div className="absolute top-3 right-3 text-2xl bg-white/90 backdrop-blur-md w-9 h-9 rounded-2xl flex items-center justify-center shadow-md">
                                {content.emoji}
                              </div>
                            </div>
                          ) : (
                            <div className="p-4 sm:p-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-between">
                              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-black">
                                <Cpu className="w-3.5 h-3.5 text-white" />
                                <span>{ew.craftIndustry}</span>
                              </div>
                              <span className="text-2xl">{content.emoji}</span>
                            </div>
                          )}

                          <div className="p-5 sm:p-6 space-y-3">
                            {content.tags && content.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-0.5">
                                {content.tags.map((tag, idx) => (
                                  <span
                                    key={idx}
                                    className="px-2.5 py-1 bg-blue-50 text-blue-900 border border-blue-200/80 rounded-xl text-[11px] sm:text-xs font-bold"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}

                            <h4 className="text-base sm:text-lg font-black text-[#29324D] leading-snug">
                              {content.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-[#747B91] font-medium leading-relaxed">
                              {content.desc}
                            </p>
                          </div>
                        </div>

                        <div className="p-5 sm:p-6 pt-0 flex justify-end">
                          <button
                            onClick={() => handleSpeak(`${content.title}. ${content.desc}`)}
                            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              isCardSpeaking
                                ? 'bg-blue-600 text-white shadow-sm animate-pulse'
                                : 'bg-blue-50 text-blue-900 hover:bg-blue-100 border border-blue-200'
                            }`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span className="whitespace-nowrap">
                              {isCardSpeaking ? (language === 'ta' ? 'பேசுகிறது' : language === 'hi' ? 'बोल रहा है' : 'Playing') : ew.listenStory}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* 3. Famous Traditional Food */}
                  {(() => {
                    const content = getUniquenessContent(currentDistrict.uniqueness.famousFood);
                    const isCardSpeaking = isSpeaking && activeSpeakingText === `${content.title}. ${content.desc}`;
                    return (
                      <div className="bg-white rounded-3xl overflow-hidden border-2 border-rose-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
                        <div>
                          {content.image ? (
                            <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-rose-50">
                              <img
                                src={content.image}
                                alt={content.visualAlt}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 bg-rose-600/90 backdrop-blur-md text-white rounded-full text-xs font-black shadow-md">
                                <Utensils className="w-3.5 h-3.5" />
                                <span>{ew.famousFood}</span>
                              </div>
                              <div className="absolute top-3 right-3 text-2xl bg-white/90 backdrop-blur-md w-9 h-9 rounded-2xl flex items-center justify-center shadow-md">
                                {content.emoji}
                              </div>
                            </div>
                          ) : (
                            <div className="p-4 sm:p-5 bg-gradient-to-r from-rose-500 to-red-500 text-white flex items-center justify-between">
                              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-black">
                                <Utensils className="w-3.5 h-3.5 text-white" />
                                <span>{ew.famousFood}</span>
                              </div>
                              <span className="text-2xl">{content.emoji}</span>
                            </div>
                          )}

                          <div className="p-5 sm:p-6 space-y-3">
                            {content.tags && content.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-0.5">
                                {content.tags.map((tag, idx) => (
                                  <span
                                    key={idx}
                                    className="px-2.5 py-1 bg-rose-50 text-rose-900 border border-rose-200/80 rounded-xl text-[11px] sm:text-xs font-bold"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}

                            <h4 className="text-base sm:text-lg font-black text-[#29324D] leading-snug">
                              {content.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-[#747B91] font-medium leading-relaxed">
                              {content.desc}
                            </p>
                          </div>
                        </div>

                        <div className="p-5 sm:p-6 pt-0 flex justify-end">
                          <button
                            onClick={() => handleSpeak(`${content.title}. ${content.desc}`)}
                            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              isCardSpeaking
                                ? 'bg-rose-600 text-white shadow-sm animate-pulse'
                                : 'bg-rose-50 text-rose-900 hover:bg-rose-100 border border-rose-200'
                            }`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span className="whitespace-nowrap">
                              {isCardSpeaking ? (language === 'ta' ? 'பேசுகிறது' : language === 'hi' ? 'बोल रहा है' : 'Playing') : ew.listenStory}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* 4. Nature, Wonders & Wildlife */}
                  {(() => {
                    const content = getUniquenessContent(currentDistrict.uniqueness.natureOrSpecial);
                    const isCardSpeaking = isSpeaking && activeSpeakingText === `${content.title}. ${content.desc}`;
                    return (
                      <div className="bg-white rounded-3xl overflow-hidden border-2 border-emerald-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
                        <div>
                          {content.image ? (
                            <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-emerald-50">
                              <img
                                src={content.image}
                                alt={content.visualAlt}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-600/90 backdrop-blur-md text-white rounded-full text-xs font-black shadow-md">
                                <Trees className="w-3.5 h-3.5" />
                                <span>{ew.natureSpecial}</span>
                              </div>
                              <div className="absolute top-3 right-3 text-2xl bg-white/90 backdrop-blur-md w-9 h-9 rounded-2xl flex items-center justify-center shadow-md">
                                {content.emoji}
                              </div>
                            </div>
                          ) : (
                            <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white flex items-center justify-between">
                              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-black">
                                <Trees className="w-3.5 h-3.5 text-white" />
                                <span>{ew.natureSpecial}</span>
                              </div>
                              <span className="text-2xl">{content.emoji}</span>
                            </div>
                          )}

                          <div className="p-5 sm:p-6 space-y-3">
                            {content.tags && content.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-0.5">
                                {content.tags.map((tag, idx) => (
                                  <span
                                    key={idx}
                                    className="px-2.5 py-1 bg-emerald-50 text-emerald-900 border border-emerald-200/80 rounded-xl text-[11px] sm:text-xs font-bold"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}

                            <h4 className="text-base sm:text-lg font-black text-[#29324D] leading-snug">
                              {content.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-[#747B91] font-medium leading-relaxed">
                              {content.desc}
                            </p>
                          </div>
                        </div>

                        <div className="p-5 sm:p-6 pt-0 flex justify-end">
                          <button
                            onClick={() => handleSpeak(`${content.title}. ${content.desc}`)}
                            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              isCardSpeaking
                                ? 'bg-emerald-600 text-white shadow-sm animate-pulse'
                                : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200'
                            }`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span className="whitespace-nowrap">
                              {isCardSpeaking ? (language === 'ta' ? 'பேசுகிறது' : language === 'hi' ? 'बोल रहा है' : 'Playing') : ew.listenStory}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Bottom CTA to read the illustrated story */}
                <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center text-lg font-bold">
                      📖
                    </div>
                    <div>
                      <div className="text-sm font-black text-slate-900">
                        {language === 'ta' ? 'இந்த மாவட்டத்தின் சித்திரக் கதையைப் படிக்கலாமா?' : language === 'hi' ? 'क्या आप इस जिले की सचित्र कहानी पढ़ना चाहते हैं?' : 'Ready to read the illustrated story adventure?'}
                      </div>
                      <div className="text-xs text-slate-600">
                        {language === 'ta' ? 'அழகிய படங்கள் மற்றும் குரல் விளக்கத்துடன்' : language === 'hi' ? 'सुंदर दृश्य और बोलकर सुनने की सुविधा के साथ' : 'With visual sensory scenes and friendly audio narration'}
                      </div>
                    </div>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setActiveTab('story');
                      playGentleChime('click');
                    }}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs sm:text-sm font-black flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>{ew.storyTab}</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* TAB 2: ILLUSTRATED STORY / IMAGE DESCRIPTION */}
            {activeTab === 'story' && (
              <motion.div
                key="story"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Story Title & Full Audio Playback */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                  <div>
                    <div className="text-xs font-extrabold uppercase text-pink-600 tracking-wider">
                      {ew.storyTitle} {getDistrictName(currentDistrict)}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                      {getStoryTitle(currentDistrict)}
                    </h3>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      const fullStory = currentDistrict.story.paragraphs
                        .map(p => getStoryParagraph(p))
                        .join(' ');
                      handleSpeak(`${getStoryTitle(currentDistrict)}. ${fullStory}`);
                    }}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-md cursor-pointer ${
                      isSpeaking
                        ? 'bg-amber-500 text-slate-900 animate-pulse'
                        : 'bg-pink-600 hover:bg-pink-700 text-white'
                    }`}
                  >
                    {isSpeaking ? (
                      <>
                        <VolumeX className="w-4 h-4" />
                        <span>{language === 'ta' ? 'நிறுத்து' : language === 'hi' ? 'रोकें' : 'Pause Narration'}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" />
                        <span>{language === 'ta' ? 'முழுக் கதையையும் கேட்க (Play)' : language === 'hi' ? 'पूरी कहानी सुनें (Play)' : 'Read Story Aloud'}</span>
                      </>
                    )}
                  </motion.button>
                </div>

                {/* Paragraphs with illustrated sensory cards */}
                <div className="space-y-4">
                  {currentDistrict.story.paragraphs.map((para, idx) => {
                    const text = getStoryParagraph(para);
                    const isParaSpeaking = isSpeaking && activeSpeakingText === text;
                    return (
                      <motion.div
                        key={idx}
                        whileHover={{ scale: 1.01 }}
                        className={`p-5 sm:p-6 rounded-3xl border-2 transition-all flex items-start gap-4 ${
                          isParaSpeaking
                            ? 'bg-pink-50 border-pink-400 shadow-md'
                            : 'bg-slate-50/90 hover:bg-white border-slate-200'
                        }`}
                      >
                        <div className="w-12 h-12 rounded-2xl bg-white shadow-xs border border-slate-200 flex items-center justify-center text-2xl shrink-0">
                          {para.emoji}
                        </div>
                        <div className="flex-1 space-y-2">
                          <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed">
                            {text}
                          </p>
                          <div className="flex justify-end">
                            <button
                              onClick={() => handleSpeak(text)}
                              className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                                isParaSpeaking
                                  ? 'bg-pink-600 text-white'
                                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                              }`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>{language === 'ta' ? 'இந்த வரி' : language === 'hi' ? 'यह वाक्य' : 'Speak'}</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Bottom navigation to Quiz */}
                <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-lg font-bold">
                      🎯
                    </div>
                    <div>
                      <div className="text-sm font-black text-slate-900">
                        {language === 'ta' ? 'கதையை படித்துவிட்டீர்களா? வினாடி வினாவை வெல்லலாமா?' : language === 'hi' ? 'कहानी समझ आ गई? अब प्रश्नोत्तरी का उत्तर दें!' : 'Finished the story? Let’s test your knowledge in the Quiz!'}
                      </div>
                      <div className="text-xs text-slate-600">
                        {language === 'ta' ? 'சரியான விடை அளித்து தங்க நட்சத்திரங்களை பெறுங்கள்' : language === 'hi' ? 'सही उत्तर देकर सुनहरे सितारे जीतें' : 'Answer fun questions and collect golden stars'}
                      </div>
                    </div>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setActiveTab('quiz');
                      playGentleChime('click');
                    }}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-black flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>{ew.quizTab}</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* TAB 3: FUN DISTRICT QUIZ */}
            {activeTab === 'quiz' && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Quiz Header & Star Score */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                  <div>
                    <div className="text-xs font-extrabold uppercase text-emerald-600 tracking-wider">
                      {ew.quizTitle}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                      {getDistrictName(currentDistrict)} {language === 'ta' ? 'வினாடி வினா' : language === 'hi' ? 'प्रश्नोत्तरी' : 'Quiz Challenge'}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-100 text-amber-900 rounded-full font-black text-xs sm:text-sm border border-amber-300">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span>{correctCount} / {currentDistrict.quiz.length} {language === 'ta' ? 'சரியானவை' : language === 'hi' ? 'सही' : 'Correct'}</span>
                    </div>

                    <button
                      onClick={handleResetQuiz}
                      className="p-2 hover:bg-slate-100 text-slate-600 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                      title="Reset Quiz"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span className="hidden sm:inline">{language === 'ta' ? 'மீண்டும் செய்' : language === 'hi' ? 'पुनः' : 'Reset'}</span>
                    </button>
                  </div>
                </div>

                {/* Questions List */}
                <div className="space-y-6">
                  {currentDistrict.quiz.map((question, qIdx) => {
                    const qText = language === 'ta' ? question.questionTa : language === 'hi' ? question.questionHi : question.question;
                    const selectedOptId = selectedAnswers[question.id];
                    const isAnswered = selectedOptId !== undefined;
                    const isCorrect = isAnswered && selectedOptId === question.correctOptionId;
                    const explanationText = language === 'ta' ? question.explanationTa : language === 'hi' ? question.explanationHi : question.explanation;

                    return (
                      <div
                        key={question.id}
                        className="bg-slate-50/90 rounded-3xl p-5 sm:p-7 border-2 border-slate-200 space-y-4"
                      >
                        {/* Question Title */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                              {language === 'ta' ? `கேள்வி ${qIdx + 1}` : language === 'hi' ? `प्रश्न ${qIdx + 1}` : `Question ${qIdx + 1}`}
                            </span>
                            <h4 className="text-base sm:text-lg font-black text-slate-900 pt-1">
                              {qText}
                            </h4>
                          </div>

                          <button
                            onClick={() => handleSpeak(qText)}
                            className="p-2 bg-white hover:bg-slate-100 rounded-xl border border-slate-200 text-slate-700 cursor-pointer shrink-0"
                            title="Listen Question"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Options Buttons */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {question.options.map(option => {
                            const optText = language === 'ta' ? option.textTa : language === 'hi' ? option.textHi : option.text;
                            const isThisSelected = selectedOptId === option.id;
                            const isThisCorrectOption = option.id === question.correctOptionId;

                            let buttonStyle = 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200';
                            if (isAnswered) {
                              if (isThisSelected && isCorrect) {
                                buttonStyle = 'bg-emerald-600 text-white border-emerald-500 shadow-md';
                              } else if (isThisSelected && !isCorrect) {
                                buttonStyle = 'bg-rose-500 text-white border-rose-400';
                              } else if (isThisCorrectOption) {
                                buttonStyle = 'bg-emerald-100 text-emerald-900 border-emerald-300 font-black';
                              } else {
                                buttonStyle = 'bg-slate-100 text-slate-400 border-slate-200 opacity-60';
                              }
                            }

                            return (
                              <motion.button
                                key={option.id}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => handleSelectQuizOption(question, option.id)}
                                className={`p-4 rounded-2xl border-2 text-left flex flex-col justify-between gap-2 transition-all cursor-pointer ${buttonStyle}`}
                              >
                                <span className="text-2xl">{option.emoji}</span>
                                <span className="text-xs sm:text-sm font-extrabold leading-snug">
                                  {optText}
                                </span>
                              </motion.button>
                            );
                          })}
                        </div>

                        {/* Feedback & Explanation Card */}
                        {isAnswered && (
                          <motion.div
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-4 rounded-2xl text-xs sm:text-sm font-medium border flex items-start gap-3 ${
                              isCorrect
                                ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                                : 'bg-amber-50 text-amber-900 border-amber-200'
                            }`}
                          >
                            <div className="text-xl shrink-0">
                              {isCorrect ? '🌟' : '💡'}
                            </div>
                            <div className="space-y-1">
                              <div className="font-black text-sm">
                                {isCorrect ? ew.correctAnswer : ew.tryAgainQuiz}
                              </div>
                              <p className="text-slate-700">{explanationText}</p>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Mastered Celebration Banner */}
                {isDistrictQuizComplete && (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-6 bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 rounded-3xl text-slate-900 shadow-xl border-3 border-white flex flex-col sm:flex-row items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 text-center sm:text-left">
                      <div className="w-14 h-14 rounded-2xl bg-white/30 backdrop-blur-md flex items-center justify-center text-3xl shadow-md shrink-0">
                        🏆
                      </div>
                      <div>
                        <h4 className="text-lg sm:text-xl font-black">
                          {ew.allQuizzesPassed}
                        </h4>
                        <p className="text-xs sm:text-sm font-semibold text-slate-800">
                          {language === 'ta' ? `நீங்கள் ${getDistrictName(currentDistrict)} மாவட்டத்தின் அனைத்து கேள்விகளையும் வெற்றிகரமாக முடித்துள்ளீர்கள்!` : language === 'hi' ? `आपने ${getDistrictName(currentDistrict)} जिले की पूरी प्रश्नोत्तरी सफलतापूर्वक पूरी की!` : `You have successfully mastered the heritage of ${getDistrictName(currentDistrict)}!`}
                        </p>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleNavigateDistrict('next')}
                      className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs sm:text-sm font-black flex items-center gap-2 shadow-lg cursor-pointer shrink-0"
                    >
                      <span>{ew.learnAnotherDistrict}</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
