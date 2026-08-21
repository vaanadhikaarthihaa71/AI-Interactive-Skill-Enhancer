import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  CheckCircle2,
  Circle,
  Sparkles,
  ShieldCheck,
  Award,
  Star,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Search,
  Check,
  X,
  AlertTriangle,
  Heart,
  Smile,
  Zap,
  Clock,
  Volume1,
  Layers,
  HelpCircle,
  Trophy,
  ExternalLink,
  Image as ImageIcon,
  Menu
} from 'lucide-react';
import { AppLanguage, CartoonBuddy } from '../types';
import {
  VOCATIONAL_JOBS,
  VocationalJobProfile,
  VocationalVisualSkill,
  VideoChapter,
  JobMaterial,
  WorkEtiquetteRule,
  StruggleCopingStrategy,
  JobReadinessQuiz
} from '../data/jobAssistantData';
import { TRANSLATIONS } from '../data/translations';
import { speakText, stopSpeaking, playGentleChime } from '../utils/audio';

interface JobAssistantViewProps {
  language: AppLanguage;
  buddy: CartoonBuddy;
  speechRate?: number;
  onEarnStars?: () => void;
  onToggleMenu?: () => void;
}

export const JobAssistantView: React.FC<JobAssistantViewProps> = ({
  language,
  buddy,
  speechRate = 0.85,
  onEarnStars,
  onToggleMenu,
}) => {
  const t = TRANSLATIONS[language];
  const ja = t.jobAssistantUI;

  // Selected Job ID
  const [selectedJobId, setSelectedJobId] = useState<string>('fabric_block_printing');
  const [activeTab, setActiveTab] = useState<
    'skills' | 'video' | 'materials' | 'guidelines' | 'etiquette' | 'struggles' | 'readinessQuiz'
  >('skills');
  const [selectedField, setSelectedField] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Audio speech states
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [activeSpeakingText, setActiveSpeakingText] = useState<string | null>(null);

  // Video player simulation state
  const [currentChapterIdx, setCurrentChapterIdx] = useState<number>(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);
  const [videoProgressSec, setVideoProgressSec] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [showCaptions, setShowCaptions] = useState<boolean>(true);

  // Practical checklist & quiz & visual skills states
  const [masteredSkills, setMasteredSkills] = useState<Record<string, Record<string, boolean>>>({});
  const [checkedMaterials, setCheckedMaterials] = useState<Record<string, Record<string, boolean>>>({});
  const [checkedSteps, setCheckedSteps] = useState<Record<string, Record<number, boolean>>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, Record<string, string>>>({});
  const [masteredJobs, setMasteredJobs] = useState<Set<string>>(new Set());

  // Current active job profile
  const currentJob: VocationalJobProfile = useMemo(() => {
    const found = VOCATIONAL_JOBS.find(j => j.id === selectedJobId);
    return found || VOCATIONAL_JOBS[0];
  }, [selectedJobId]);

  const currentChapter: VideoChapter = useMemo(() => {
    return currentJob.videoTutorial.chapters[currentChapterIdx] || currentJob.videoTutorial.chapters[0];
  }, [currentJob, currentChapterIdx]);

  // Filtered jobs list
  const filteredJobs = useMemo(() => {
    return VOCATIONAL_JOBS.filter(job => {
      const matchField = selectedField === 'All' || job.category === selectedField;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchField;

      const matchEn = job.title.toLowerCase().includes(q) || job.shortDesc.toLowerCase().includes(q);
      const matchTa = job.titleTa.toLowerCase().includes(q) || job.shortDescTa.toLowerCase().includes(q);
      const matchHi = job.titleHi.toLowerCase().includes(q) || job.shortDescHi.toLowerCase().includes(q);
      const matchCategory = job.category.toLowerCase().includes(q);

      return matchField && (matchEn || matchTa || matchHi || matchCategory);
    });
  }, [selectedField, searchQuery]);

  const jobCategories = [
    'All',
    'Artisan & Craft',
    'Agriculture & Nature',
    'Food & Culinary',
    'Digital & Office',
    'Packaging & Eco-Products'
  ];

  // Video progress timer simulation
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isPlayingVideo) {
      interval = setInterval(() => {
        setVideoProgressSec(prev => {
          if (prev >= 60) {
            // Auto advance chapter or loop
            if (currentChapterIdx < currentJob.videoTutorial.chapters.length - 1) {
              setCurrentChapterIdx(idx => idx + 1);
              return 0;
            } else {
              setIsPlayingVideo(false);
              return 60;
            }
          }
          return prev + 1;
        });
      }, 1000 / playbackSpeed);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlayingVideo, playbackSpeed, currentChapterIdx, currentJob]);

  // Stop audio on tab/job change
  useEffect(() => {
    stopSpeaking();
    setIsSpeaking(false);
    setActiveSpeakingText(null);
    setIsPlayingVideo(false);
    setVideoProgressSec(0);
    setCurrentChapterIdx(0);
  }, [selectedJobId, activeTab]);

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

  const toggleMaterialCheck = (matId: string) => {
    playGentleChime('click');
    setCheckedMaterials(prev => {
      const jobMats = prev[currentJob.id] || {};
      return {
        ...prev,
        [currentJob.id]: {
          ...jobMats,
          [matId]: !jobMats[matId]
        }
      };
    });
  };

  const toggleStepCheck = (stepNum: number) => {
    playGentleChime('click');
    setCheckedSteps(prev => {
      const jobSteps = prev[currentJob.id] || {};
      return {
        ...prev,
        [currentJob.id]: {
          ...jobSteps,
          [stepNum]: !jobSteps[stepNum]
        }
      };
    });
  };

  const handleSelectQuizOption = (quizId: string, optionId: string, isCorrect: boolean) => {
    if (isCorrect) {
      playGentleChime('success');
      if (onEarnStars) onEarnStars();
    } else {
      playGentleChime('hint');
    }

    setQuizAnswers(prev => {
      const jobAnswers = prev[currentJob.id] || {};
      return {
        ...prev,
        [currentJob.id]: {
          ...jobAnswers,
          [quizId]: optionId
        }
      };
    });

    // Check if all quizzes for this job are completed correctly
    const updatedAnswers = {
      ...(quizAnswers[currentJob.id] || {}),
      [quizId]: optionId
    };

    const allCorrect = currentJob.readinessQuiz.every(q => {
      const selected = updatedAnswers[q.id];
      const opt = q.options.find(o => o.id === selected);
      return opt?.isCorrect;
    });

    if (allCorrect) {
      setMasteredJobs(prev => new Set(prev).add(currentJob.id));
    }
  };

  const toggleSkillMastered = (skillId: string) => {
    playGentleChime('success');
    if (onEarnStars) onEarnStars();
    setMasteredSkills(prev => {
      const jobSkills = prev[currentJob.id] || {};
      return {
        ...prev,
        [currentJob.id]: {
          ...jobSkills,
          [skillId]: !jobSkills[skillId]
        }
      };
    });
  };

  const getVisualSkillTitle = (skill: VocationalVisualSkill) => {
    if (language === 'ta') return skill.titleTa;
    if (language === 'hi') return skill.titleHi;
    return skill.title;
  };

  const getVisualSkillDesc = (skill: VocationalVisualSkill) => {
    if (language === 'ta') return skill.descTa;
    if (language === 'hi') return skill.descHi;
    return skill.desc;
  };

  const getVisualSkillDifficulty = (skill: VocationalVisualSkill) => {
    if (language === 'ta') return skill.difficultyTa;
    if (language === 'hi') return skill.difficultyHi;
    return skill.difficulty;
  };

  const getVisualSkillProTip = (skill: VocationalVisualSkill) => {
    if (language === 'ta') return skill.proTipTa;
    if (language === 'hi') return skill.proTipHi;
    return skill.proTip;
  };

  const getVisualSkillTags = (skill: VocationalVisualSkill) => {
    if (language === 'ta') return skill.visualTagsTa || skill.visualTags;
    if (language === 'hi') return skill.visualTagsHi || skill.visualTags;
    return skill.visualTags;
  };

  const currentJobSkillsMasteredCount = useMemo(() => {
    const jobSkills = masteredSkills[currentJob.id] || {};
    return Object.values(jobSkills).filter(Boolean).length;
  }, [masteredSkills, currentJob]);

  const getJobTitle = (job: VocationalJobProfile) => {
    if (language === 'ta') return job.titleTa;
    if (language === 'hi') return job.titleHi;
    return job.title;
  };

  const getJobDesc = (job: VocationalJobProfile) => {
    if (language === 'ta') return job.shortDescTa;
    if (language === 'hi') return job.shortDescHi;
    return job.shortDesc;
  };

  const getJobCategory = (job: VocationalJobProfile) => {
    if (language === 'ta') return job.categoryTa;
    if (language === 'hi') return job.categoryHi;
    return job.category;
  };

  const getStrengths = (job: VocationalJobProfile) => {
    if (language === 'ta') return job.neurodivergentStrengthsTa;
    if (language === 'hi') return job.neurodivergentStrengthsHi;
    return job.neurodivergentStrengths;
  };

  const getChapterTitle = (ch: VideoChapter) => {
    if (language === 'ta') return ch.titleTa;
    if (language === 'hi') return ch.titleHi;
    return ch.title;
  };

  const getChapterKeyLearning = (ch: VideoChapter) => {
    if (language === 'ta') return ch.keyLearningTa;
    if (language === 'hi') return ch.keyLearningHi;
    return ch.keyLearning;
  };

  const getChapterNarration = (ch: VideoChapter) => {
    if (language === 'ta') return ch.narrationScriptTa;
    if (language === 'hi') return ch.narrationScriptHi;
    return ch.narrationScript;
  };

  const getChapterProTip = (ch: VideoChapter) => {
    if (language === 'ta') return ch.professionalTipTa;
    if (language === 'hi') return ch.professionalTipHi;
    return ch.professionalTip;
  };

  const currentJobMaterialsCheckedCount = useMemo(() => {
    const jobMats = checkedMaterials[currentJob.id] || {};
    return Object.values(jobMats).filter(Boolean).length;
  }, [checkedMaterials, currentJob]);

  // Navigate to Next/Prev Job
  const currentJobIndex = VOCATIONAL_JOBS.findIndex(j => j.id === currentJob.id);
  const handlePrevJob = () => {
    const prevIdx = (currentJobIndex - 1 + VOCATIONAL_JOBS.length) % VOCATIONAL_JOBS.length;
    setSelectedJobId(VOCATIONAL_JOBS[prevIdx].id);
  };
  const handleNextJob = () => {
    const nextIdx = (currentJobIndex + 1) % VOCATIONAL_JOBS.length;
    setSelectedJobId(VOCATIONAL_JOBS[nextIdx].id);
  };

  return (
    <div id="job-assistant-view" className="w-full max-w-6xl mx-auto px-2 sm:px-4 py-4 space-y-6">
      {/* Top Banner & Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-teal-800 via-indigo-900 to-slate-900 text-white rounded-3xl p-5 sm:p-7 shadow-xl relative overflow-hidden border border-teal-500/30"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-12 -mb-12 w-48 h-48 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 max-w-3xl">
            {onToggleMenu && (
              <button
                type="button"
                onClick={onToggleMenu}
                className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all shrink-0 mt-0.5"
                title="Open Categories Menu"
              >
                <Menu className="w-4 h-4 text-white" />
                <span className="hidden sm:inline">Menu</span>
              </button>
            )}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-500/20 border border-teal-300/30 text-teal-200 text-xs sm:text-sm font-semibold">
                <span>💼</span>
                <span>{ja.title}</span>
                <span className="bg-amber-400 text-slate-900 text-[11px] font-bold px-2 py-0.5 rounded-full">
                  {VOCATIONAL_JOBS.length} Tracks
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
                <span>{ja.title}</span>
              </h1>
              <p className="text-teal-100/90 text-sm sm:text-base max-w-3xl leading-relaxed">
                {ja.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              id="job-assistant-voice-intro"
              onClick={() => handleSpeak(`${ja.title}. ${ja.subtitle}`)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold shadow-md transition-all ${
                isSpeaking && activeSpeakingText === `${ja.title}. ${ja.subtitle}`
                  ? 'bg-amber-400 text-slate-950 scale-105 ring-2 ring-amber-300'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              {isSpeaking && activeSpeakingText === `${ja.title}. ${ja.subtitle}` ? (
                <>
                  <VolumeX className="w-4 h-4 text-slate-950 animate-pulse" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-teal-300" />
                  <span>{ja.listenGuideline}</span>
                </>
              )}
            </button>

            {onToggleMenu && (
              <button
                onClick={onToggleMenu}
                className="px-4 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-bold shadow-md transition-all"
              >
                ☰ Menu
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Field Filter & Quick Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="job-search-input"
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={ja.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 dark:text-slate-100 placeholder-slate-400"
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

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
            {jobCategories.map(cat => {
              const isSelected = selectedField === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    playGentleChime('click');
                    setSelectedField(cat);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-teal-700 text-white shadow-sm ring-2 ring-teal-400/40'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat === 'All' ? ja.allJobs : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Quick Job Selection Strip */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 pt-1 scrollbar-thin">
          {filteredJobs.map(job => {
            const isSelected = job.id === currentJob.id;
            const isMastered = masteredJobs.has(job.id);
            return (
              <button
                key={job.id}
                onClick={() => {
                  playGentleChime('click');
                  setSelectedJobId(job.id);
                }}
                className={`flex items-center gap-2.5 px-3.5 py-2 rounded-2xl text-xs font-bold transition-all flex-shrink-0 border text-left ${
                  isSelected
                    ? 'bg-teal-50 dark:bg-teal-950/50 border-teal-500 text-teal-900 dark:text-teal-200 shadow-md ring-2 ring-teal-400/30'
                    : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                <span className="text-lg">{job.emoji}</span>
                <div>
                  <div className="font-extrabold truncate max-w-[130px] sm:max-w-[160px]">
                    {getJobTitle(job)}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {getJobCategory(job)}
                  </div>
                </div>
                {isMastered && (
                  <span className="text-amber-500 font-bold ml-1 text-sm">⭐</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Active Job Detail Workspace */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Active Job Header Banner */}
        <div className={`p-5 sm:p-7 bg-gradient-to-r ${currentJob.badgeGradient} text-white relative`}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl sm:text-4xl shadow-inner border border-white/30 flex-shrink-0">
                {currentJob.emoji}
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white/25 text-[11px] font-bold tracking-wide uppercase text-white">
                  <span>{getJobCategory(currentJob)}</span>
                  {masteredJobs.has(currentJob.id) && (
                    <span className="bg-amber-300 text-slate-900 px-1.5 py-0.2 rounded-full text-[10px] font-extrabold flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-slate-900" /> Mastered
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight">
                  {getJobTitle(currentJob)}
                </h2>
                <p className="text-white/90 text-xs sm:text-sm max-w-2xl leading-relaxed">
                  {getJobDesc(currentJob)}
                </p>
              </div>
            </div>

            {/* Next / Previous Job Controls & Audio Speak */}
            <div className="flex items-center gap-2 self-end md:self-center">
              <button
                id="prev-job-btn"
                onClick={handlePrevJob}
                className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-all"
                title="Previous Job Track"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                id="next-job-btn"
                onClick={handleNextJob}
                className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-all"
                title="Next Job Track"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                onClick={() =>
                  handleSpeak(
                    `${getJobTitle(currentJob)}. ${getJobDesc(currentJob)}. Category: ${getJobCategory(currentJob)}.`
                  )
                }
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold shadow-sm transition-all"
              >
                <Volume2 className="w-4 h-4" />
                <span>Audio</span>
              </button>
            </div>
          </div>

          {/* Neurodivergent Strengths & Sensory Profile Badges */}
          <div className="mt-5 pt-4 border-t border-white/20 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {/* Strengths */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/15 space-y-2">
              <div className="font-extrabold flex items-center justify-between text-amber-200">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{ja.strengthsBadge}</span>
                </div>
                {currentJob.visualSkills && (
                  <button
                    onClick={() => {
                      playGentleChime('click');
                      setActiveTab('skills');
                    }}
                    className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 hover:bg-amber-300 text-[11px] font-black flex items-center gap-1 shadow-sm transition-all"
                  >
                    <ImageIcon className="w-3 h-3" />
                    <span>{ja.viewVisualSkills || 'Visual Skills 🖼️'} ({currentJob.visualSkills.length})</span>
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {getStrengths(currentJob).map((str, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-white/20 text-white text-[11px] font-medium"
                  >
                    ✓ {str}
                  </span>
                ))}
              </div>
            </div>

            {/* Sensory Environment Profile */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/15 space-y-1.5">
              <div className="font-extrabold flex items-center gap-1.5 text-teal-200">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{ja.sensoryEnvironmentBadge}</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                <div className="bg-white/20 rounded-lg p-1.5 text-center">
                  <div className="text-[10px] text-white/80">{ja.noiseLevelLabel}</div>
                  <div className="font-bold truncate">
                    {language === 'ta'
                      ? currentJob.sensoryEnvironment.noiseLevelTa
                      : language === 'hi'
                      ? currentJob.sensoryEnvironment.noiseLevelHi
                      : currentJob.sensoryEnvironment.noiseLevel}
                  </div>
                </div>
                <div className="bg-white/20 rounded-lg p-1.5 text-center">
                  <div className="text-[10px] text-white/80">{ja.motionPaceLabel}</div>
                  <div className="font-bold truncate">
                    {language === 'ta'
                      ? currentJob.sensoryEnvironment.motionPaceTa
                      : language === 'hi'
                      ? currentJob.sensoryEnvironment.motionPaceHi
                      : currentJob.sensoryEnvironment.motionPace}
                  </div>
                </div>
                <div className="bg-white/20 rounded-lg p-1.5 text-center">
                  <div className="text-[10px] text-white/80">{ja.tactileTypeLabel}</div>
                  <div className="font-bold truncate">
                    {language === 'ta'
                      ? currentJob.sensoryEnvironment.tactileTypeTa
                      : language === 'hi'
                      ? currentJob.sensoryEnvironment.tactileTypeHi
                      : currentJob.sensoryEnvironment.tactileType}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Workspace Navigation Tabs */}
        <div className="flex items-center gap-1 sm:gap-2 p-2 sm:p-3 bg-slate-100 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 overflow-x-auto scrollbar-none">
          <button
            onClick={() => {
              playGentleChime('click');
              setActiveTab('skills');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === 'skills'
                ? 'bg-teal-700 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>{ja.skillsTab || 'Skills Required 🖼️'}</span>
            {currentJob.visualSkills && (
              <span className="bg-amber-400 text-slate-900 text-[10px] px-1.5 py-0.2 rounded-full font-black">
                {currentJobSkillsMasteredCount}/{currentJob.visualSkills.length}
              </span>
            )}
          </button>

          <button
            onClick={() => {
              playGentleChime('click');
              setActiveTab('video');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === 'video'
                ? 'bg-teal-700 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <span>{ja.videoTutorialTab}</span>
          </button>

          <button
            onClick={() => {
              playGentleChime('click');
              setActiveTab('materials');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === 'materials'
                ? 'bg-teal-700 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <span>{ja.materialsTab}</span>
            <span className="bg-teal-800 text-teal-100 text-[10px] px-1.5 py-0.2 rounded-full font-extrabold">
              {currentJobMaterialsCheckedCount}/{currentJob.requiredMaterials.length}
            </span>
          </button>

          <button
            onClick={() => {
              playGentleChime('click');
              setActiveTab('guidelines');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === 'guidelines'
                ? 'bg-teal-700 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <span>{ja.guidelinesTab}</span>
          </button>

          <button
            onClick={() => {
              playGentleChime('click');
              setActiveTab('etiquette');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === 'etiquette'
                ? 'bg-teal-700 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <span>{ja.etiquetteTab}</span>
          </button>

          <button
            onClick={() => {
              playGentleChime('click');
              setActiveTab('struggles');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === 'struggles'
                ? 'bg-teal-700 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <span>{ja.strugglesTab}</span>
          </button>

          <button
            onClick={() => {
              playGentleChime('click');
              setActiveTab('readinessQuiz');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === 'readinessQuiz'
                ? 'bg-teal-700 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <span>{ja.readinessQuizTab}</span>
            {masteredJobs.has(currentJob.id) && (
              <span className="text-amber-300 text-xs">⭐</span>
            )}
          </button>
        </div>

        {/* Tab Content Container */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* TAB 0: SKILLS REQUIRED (VISUAL-FIRST) */}
          {activeTab === 'skills' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Visual Skills Header Banner */}
              <div className="bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/40 dark:to-emerald-950/40 p-4 sm:p-6 rounded-3xl border border-teal-200 dark:border-teal-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-600/15 text-teal-800 dark:text-teal-200 text-xs font-black">
                    <ImageIcon className="w-3.5 h-3.5 text-teal-600" />
                    <span>{ja.skillsTab || 'Skills Required 🖼️'}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-slate-100">
                    {getJobTitle(currentJob)}: {ja.skillsTabSubtitle || 'Visual Skills & Master Craft Competencies'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Explore these high-contrast visual skills designed for sensory comfort, exact motor precision, and boutique artisan craftsmanship.
                  </p>
                </div>

                {currentJob.visualSkills && (
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <div className="text-xs font-black text-teal-900 dark:text-teal-200">
                      {currentJobSkillsMasteredCount} / {currentJob.visualSkills.length} {ja.skillsMasteredCount || 'Skills Mastered'}
                    </div>
                    <div className="w-32 bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${(currentJobSkillsMasteredCount / currentJob.visualSkills.length) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Visual Skills Cards Grid */}
              {currentJob.visualSkills && currentJob.visualSkills.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {currentJob.visualSkills.map(skill => {
                    const isMastered = Boolean(masteredSkills[currentJob.id]?.[skill.id]);
                    const skillTitle = getVisualSkillTitle(skill);
                    const skillDesc = getVisualSkillDesc(skill);
                    const skillDiff = getVisualSkillDifficulty(skill);
                    const skillTip = getVisualSkillProTip(skill);
                    const skillTags = getVisualSkillTags(skill);

                    return (
                      <div
                        key={skill.id}
                        className={`rounded-3xl border overflow-hidden flex flex-col justify-between transition-all group duration-200 ${
                          isMastered
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-400 shadow-md ring-2 ring-emerald-400/20'
                            : 'bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 hover:border-teal-400 shadow-sm'
                        }`}
                      >
                        <div>
                          {/* Image Container with Visual Tags overlay */}
                          <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                            <img
                              src={skill.image}
                              alt={skill.visualAlt || skillTitle}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              loading="lazy"
                            />
                            {/* Gradient Overlay for Tag Readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30 pointer-events-none" />

                            {/* Difficulty Pill (Top Right) */}
                            <div className="absolute top-3 right-3 z-10">
                              <span className="px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-amber-300 text-[11px] font-extrabold border border-amber-300/30">
                                {skillDiff}
                              </span>
                            </div>

                            {/* Emoji & ID Badge (Top Left) */}
                            <div className="absolute top-3 left-3 z-10">
                              <span className="px-2.5 py-1 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-slate-900 dark:text-white text-xs font-black flex items-center gap-1 shadow-sm">
                                <span>{skill.emoji}</span>
                              </span>
                            </div>

                            {/* Visual Recognition Tags (Bottom) */}
                            <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap gap-1">
                              {skillTags.map((tag, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="px-2 py-0.5 rounded-lg bg-teal-900/90 backdrop-blur-md text-teal-100 text-[10px] font-bold border border-teal-400/30 shadow-xs"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Skill Card Body */}
                          <div className="p-4 sm:p-5 space-y-3">
                            <div className="space-y-1">
                              <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-slate-100 leading-tight">
                                {skillTitle}
                              </h4>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                {skillDesc}
                              </p>
                            </div>

                            {/* Artisan Pro Tip Box */}
                            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2">
                              <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                              <div>
                                <strong className="font-bold">{ja.proTipLabel}:</strong> {skillTip}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Interactive Footer Controls */}
                        <div className="p-4 pt-0 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-700/60 mt-2">
                          <button
                            onClick={() =>
                              handleSpeak(
                                `${skillTitle}. ${skillDesc}. Pro tip: ${skillTip}`
                              )
                            }
                            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-teal-100 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all"
                            title="Listen to skill guide"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{ja.listenGuideline}</span>
                          </button>

                          <button
                            onClick={() => toggleSkillMastered(skill.id)}
                            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold shadow-sm transition-all ${
                              isMastered
                                ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                                : 'bg-teal-700 hover:bg-teal-600 text-white'
                            }`}
                          >
                            {isMastered ? (
                              <>
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                                <span>{ja.skillMasteredStatus || 'Mastered ⭐'}</span>
                              </>
                            ) : (
                              <>
                                <Star className="w-3.5 h-3.5" />
                                <span>{ja.masterSkillAction || 'Mark Mastered'}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* Fallback for tracks without dedicated visual cards */
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {getStrengths(currentJob).map((str, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2 shadow-sm"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-3xl">✨</span>
                        <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
                          {str}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        Core autism strength utilized in {getJobTitle(currentJob)}.
                      </p>
                      <button
                        onClick={() => handleSpeak(`${str}. Core competency for ${getJobTitle(currentJob)}.`)}
                        className="mt-2 text-xs font-bold text-teal-700 dark:text-teal-400 flex items-center gap-1"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{ja.listenGuideline}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
          {/* TAB 1: VIDEO TUTORIAL STUDIO */}
          {activeTab === 'video' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Simulated Video Player Screen */}
              <div className="bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 text-white">
                {/* Video Stage Frame */}
                <div className={`relative aspect-video w-full bg-gradient-to-br ${currentJob.videoTutorial.visualPreviewTheme} flex flex-col items-center justify-center p-6 text-center overflow-hidden`}>
                  {/* Background Glows & Pattern */}
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" />
                  <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-red-600/90 text-white text-xs font-bold flex items-center gap-1 animate-pulse">
                      <span className="w-2 h-2 rounded-full bg-white" />
                      REC • HD Vocational Studio
                    </span>
                    <span className="px-3 py-1 rounded-full bg-black/50 text-white/90 text-xs font-medium backdrop-blur-md">
                      {currentChapter.duration}
                    </span>
                  </div>

                  {/* Visual Stage Center */}
                  <div className="relative z-10 max-w-xl space-y-3">
                    <motion.div
                      key={currentChapter.id}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-3xl bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-4xl sm:text-5xl shadow-2xl"
                    >
                      {currentChapter.emoji}
                    </motion.div>

                    <div className="space-y-1">
                      <div className="text-amber-300 text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                        Chapter {currentChapterIdx + 1}: {getChapterTitle(currentChapter)}
                      </div>
                      <h3 className="text-lg sm:text-2xl font-black text-white drop-shadow-md">
                        {currentJob.videoTutorial.videoTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/90 max-w-md mx-auto line-clamp-2">
                        {getChapterKeyLearning(currentChapter)}
                      </p>
                    </div>

                    {/* Central Play/Pause Big Trigger */}
                    <button
                      onClick={() => {
                        const newPlaying = !isPlayingVideo;
                        setIsPlayingVideo(newPlaying);
                        if (newPlaying) {
                          handleSpeak(getChapterNarration(currentChapter));
                        } else {
                          stopSpeaking();
                          setIsSpeaking(false);
                        }
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-sm sm:text-base shadow-xl transform active:scale-95 transition-all hover:scale-105"
                    >
                      {isPlayingVideo ? (
                        <>
                          <Pause className="w-5 h-5 fill-slate-950" />
                          <span>{ja.pauseVideo}</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-5 h-5 fill-slate-950" />
                          <span>{ja.playVideo}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Subtitle / Closed Caption Strip */}
                  {showCaptions && (
                    <div className="absolute bottom-16 left-4 right-4 z-20 bg-black/80 backdrop-blur-md text-teal-200 text-xs sm:text-sm p-3 rounded-2xl border border-teal-500/30 text-center font-medium shadow-lg">
                      <span className="text-white font-bold mr-1.5">🎙️ Narration:</span>
                      "{getChapterNarration(currentChapter)}"
                    </div>
                  )}

                  {/* Bottom Video Progress Scrub Bar */}
                  <div className="absolute bottom-0 left-0 right-0 z-30 p-3 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col gap-2">
                    {/* Progress Track */}
                    <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden cursor-pointer">
                      <div
                        className="bg-teal-400 h-full rounded-full transition-all duration-300"
                        style={{ width: `${(videoProgressSec / 60) * 100}%` }}
                      />
                    </div>

                    {/* Player Controls Bar */}
                    <div className="flex items-center justify-between text-xs text-white/90">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => {
                            setIsPlayingVideo(!isPlayingVideo);
                            if (!isPlayingVideo) handleSpeak(getChapterNarration(currentChapter));
                          }}
                          className="hover:text-teal-300"
                        >
                          {isPlayingVideo ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => {
                            setVideoProgressSec(0);
                            handleSpeak(getChapterNarration(currentChapter));
                          }}
                          className="hover:text-teal-300 flex items-center gap-1 text-[11px]"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{ja.replayChapter}</span>
                        </button>
                        <span className="text-[11px] text-white/70">
                          {Math.floor(videoProgressSec / 60)}:
                          {(videoProgressSec % 60).toString().padStart(2, '0')} /{' '}
                          {currentChapter.duration}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Speed Toggle */}
                        <button
                          onClick={() => {
                            const nextSpeed = playbackSpeed === 1.0 ? 1.25 : playbackSpeed === 1.25 ? 0.75 : 1.0;
                            setPlaybackSpeed(nextSpeed);
                          }}
                          className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[11px] font-bold"
                        >
                          {playbackSpeed}x Speed
                        </button>
                        {/* Captions Toggle */}
                        <button
                          onClick={() => setShowCaptions(!showCaptions)}
                          className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            showCaptions ? 'bg-teal-500 text-slate-950' : 'bg-white/10 text-white'
                          }`}
                        >
                          CC
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instructor & Chapter Information */}
              <div className="bg-teal-50 dark:bg-teal-950/40 p-4 sm:p-5 rounded-3xl border border-teal-200 dark:border-teal-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-teal-600" />
                    <span>{ja.instructorBadge}</span>
                  </div>
                  <div className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
                    {currentJob.videoTutorial.instructorName}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    {language === 'ta'
                      ? currentJob.videoTutorial.instructorRoleTa
                      : language === 'hi'
                      ? currentJob.videoTutorial.instructorRoleHi
                      : currentJob.videoTutorial.instructorRole}
                  </div>
                </div>

                <button
                  onClick={() =>
                    handleSpeak(
                      `${getChapterTitle(currentChapter)}. Narration: ${getChapterNarration(
                        currentChapter
                      )}. Professional tip: ${getChapterProTip(currentChapter)}`
                    )
                  }
                  className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-teal-700 hover:bg-teal-600 text-white font-bold text-xs sm:text-sm shadow-md"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{ja.listenGuideline}</span>
                </button>
              </div>

              {/* Chapter Selection Grid */}
              <div className="space-y-3">
                <h4 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-teal-600" />
                  <span>{ja.chaptersHeading}</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentJob.videoTutorial.chapters.map((ch, idx) => {
                    const isCurrent = idx === currentChapterIdx;
                    return (
                      <div
                        key={ch.id}
                        onClick={() => {
                          playGentleChime('click');
                          setCurrentChapterIdx(idx);
                          setVideoProgressSec(0);
                        }}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                          isCurrent
                            ? 'bg-teal-50/80 dark:bg-teal-950/60 border-teal-500 shadow-md ring-2 ring-teal-400/30'
                            : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:border-teal-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{ch.emoji}</span>
                            <div>
                              <div className="text-[11px] font-bold text-teal-700 dark:text-teal-400">
                                Chapter {idx + 1} • {ch.duration}
                              </div>
                              <div className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">
                                {getChapterTitle(ch)}
                              </div>
                            </div>
                          </div>
                          {isCurrent && (
                            <span className="px-2.5 py-0.5 rounded-full bg-teal-600 text-white text-[11px] font-bold animate-pulse">
                              Playing
                            </span>
                          )}
                        </div>

                        <div className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                          <strong className="text-slate-800 dark:text-slate-200">
                            {ja.keyLearningLabel}:
                          </strong>{' '}
                          {getChapterKeyLearning(ch)}
                        </div>

                        {/* Master Pro Tip */}
                        <div className="text-[11px] p-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200 flex items-start gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span>
                            <strong>{ja.proTipLabel}:</strong> {getChapterProTip(ch)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: REQUIRED MATERIALS CHECKLIST */}
          {activeTab === 'materials' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-teal-50 dark:bg-teal-950/40 p-4 sm:p-5 rounded-3xl border border-teal-200 dark:border-teal-800">
                <div>
                  <h3 className="text-lg font-extrabold text-teal-900 dark:text-teal-100 flex items-center gap-2">
                    <span>🧰</span>
                    <span>{ja.materialsNeededTitle}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-teal-800/80 dark:text-teal-200/80">
                    Prepare and check off each material before starting your artisan work.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="text-right text-xs">
                    <div className="font-extrabold text-teal-900 dark:text-teal-200">
                      {currentJobMaterialsCheckedCount} of {currentJob.requiredMaterials.length} Ready
                    </div>
                    <div className="w-28 bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden mt-1">
                      <div
                        className="bg-teal-600 h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${
                            (currentJobMaterialsCheckedCount / currentJob.requiredMaterials.length) * 100
                          }%`
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentJob.requiredMaterials.map(mat => {
                  const isChecked = Boolean(checkedMaterials[currentJob.id]?.[mat.id]);
                  const matName =
                    language === 'ta' ? mat.nameTa : language === 'hi' ? mat.nameHi : mat.name;
                  const matPurpose =
                    language === 'ta' ? mat.purposeTa : language === 'hi' ? mat.purposeHi : mat.purpose;
                  const matSafety =
                    language === 'ta' ? mat.safetyTipTa : language === 'hi' ? mat.safetyTipHi : mat.safetyTip;

                  return (
                    <div
                      key={mat.id}
                      onClick={() => toggleMaterialCheck(mat.id)}
                      className={`p-4 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                        isChecked
                          ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-500 shadow-sm'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-teal-400'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span className="text-3xl p-2 rounded-2xl bg-slate-100 dark:bg-slate-700/60">
                            {mat.emoji}
                          </span>
                          <div>
                            <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
                              {matName}
                            </h4>
                            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                              {matPurpose}
                            </p>
                          </div>
                        </div>

                        <div
                          className={`w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                            isChecked
                              ? 'bg-emerald-600 text-white shadow-md'
                              : 'border-2 border-slate-300 dark:border-slate-600 text-transparent'
                          }`}
                        >
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                      </div>

                      {matSafety && (
                        <div className="text-[11px] p-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 flex items-start gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span>
                            <strong>{ja.safetyFirstNote}:</strong> {matSafety}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* TAB 3: STEP-BY-STEP GUIDELINES */}
          {activeTab === 'guidelines' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <span>📋</span>
                <span>{ja.guidelinesTab}</span>
              </h3>

              <div className="space-y-4">
                {currentJob.stepByStepGuidelines.map(step => {
                  const isChecked = Boolean(checkedSteps[currentJob.id]?.[step.stepNumber]);
                  const stepTitle =
                    language === 'ta' ? step.titleTa : language === 'hi' ? step.titleHi : step.title;
                  const stepInstruction =
                    language === 'ta'
                      ? step.instructionTa
                      : language === 'hi'
                      ? step.instructionHi
                      : step.instruction;
                  const stepProCheck =
                    language === 'ta'
                      ? step.proCheckTa
                      : language === 'hi'
                      ? step.proCheckHi
                      : step.proCheck;
                  const stepTags =
                    language === 'ta'
                      ? step.visualTagsTa || step.visualTags
                      : language === 'hi'
                      ? step.visualTagsHi || step.visualTags
                      : step.visualTags;

                  return (
                    <div
                      key={step.stepNumber}
                      className={`p-4 sm:p-5 rounded-3xl border transition-all ${
                        isChecked
                          ? 'bg-teal-50/90 dark:bg-teal-950/40 border-teal-500 shadow-sm'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row items-start gap-4">
                        {/* Optional Step Visual Image */}
                        {step.image && (
                          <div className="w-full md:w-56 md:shrink-0 rounded-2xl overflow-hidden relative aspect-video md:aspect-[4/3] bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xs">
                            <img
                              src={step.image}
                              alt={step.visualAlt || stepTitle}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                            {stepTags && stepTags.length > 0 && (
                              <div className="absolute bottom-1.5 left-1.5 right-1.5 flex flex-wrap gap-1">
                                {stepTags.map((tg, tgIdx) => (
                                  <span
                                    key={tgIdx}
                                    className="px-1.5 py-0.5 rounded-md bg-slate-950/80 text-[9px] font-bold text-teal-200 backdrop-blur-xs"
                                  >
                                    {tg}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Step Details */}
                        <div className="flex-1 space-y-3 w-full">
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <span className="w-9 h-9 rounded-2xl bg-teal-600 text-white font-black flex items-center justify-center text-sm shadow-sm flex-shrink-0">
                                {step.stepNumber}
                              </span>
                              <div className="space-y-0.5">
                                <div className="flex items-center gap-2">
                                  <span className="text-xl">{step.emoji}</span>
                                  <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
                                    {stepTitle}
                                  </h4>
                                </div>
                                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                  {stepInstruction}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                              <button
                                onClick={() =>
                                  handleSpeak(
                                    `Step ${step.stepNumber}: ${stepTitle}. ${stepInstruction}. Professional quality check: ${stepProCheck}`
                                  )
                                }
                                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-teal-100 text-slate-700 dark:text-slate-200 text-xs font-bold"
                                title="Hear voice"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>

                              <button
                                onClick={() => toggleStepCheck(step.stepNumber)}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                  isChecked
                                    ? 'bg-teal-600 text-white shadow-sm'
                                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                                }`}
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>{isChecked ? 'Completed' : 'Mark Done'}</span>
                              </button>
                            </div>
                          </div>

                          {/* Pro Quality Check box */}
                          <div className="text-xs p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200 flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <strong>{ja.proCheck}:</strong> {stepProCheck}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* TAB 4: WORKPLACE ETIQUETTE & COMMUNICATION */}
          {activeTab === 'etiquette' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-indigo-50 dark:bg-indigo-950/40 p-4 sm:p-5 rounded-3xl border border-indigo-200 dark:border-indigo-800">
                <h3 className="text-lg font-extrabold text-indigo-950 dark:text-indigo-100 flex items-center gap-2">
                  <span>👔</span>
                  <span>{ja.etiquetteTitle}</span>
                </h3>
                <p className="text-xs sm:text-sm text-indigo-900/80 dark:text-indigo-200/80 mt-0.5">
                  Clear, sensory-safe social protocols for interacting with supervisors, teammates, and customers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentJob.etiquetteRules.map(eti => {
                  const etiTitle =
                    language === 'ta' ? eti.titleTa : language === 'hi' ? eti.titleHi : eti.title;
                  const goodHabit =
                    language === 'ta' ? eti.goodHabitTa : language === 'hi' ? eti.goodHabitHi : eti.goodHabit;
                  const avoidHabit =
                    language === 'ta' ? eti.avoidHabitTa : language === 'hi' ? eti.avoidHabitHi : eti.avoidHabit;

                  return (
                    <div
                      key={eti.id}
                      className="p-5 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{eti.emoji}</span>
                          <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
                            {etiTitle}
                          </h4>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 text-[10px] font-bold uppercase">
                          {eti.category}
                        </span>
                      </div>

                      {/* Best Practice (Do) */}
                      <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-xs space-y-1">
                        <div className="font-extrabold flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>{ja.doGoodHabit}</span>
                        </div>
                        <p>{goodHabit}</p>
                      </div>

                      {/* What to Avoid (Don't) */}
                      <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200 text-xs space-y-1">
                        <div className="font-extrabold flex items-center gap-1.5 text-rose-700 dark:text-rose-300">
                          <X className="w-3.5 h-3.5 stroke-[3]" />
                          <span>{ja.avoidHabit}</span>
                        </div>
                        <p>{avoidHabit}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* TAB 5: OVERCOMING STRUGGLES & SENSORY REGULATION */}
          {activeTab === 'struggles' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-amber-50 dark:bg-amber-950/40 p-4 sm:p-5 rounded-3xl border border-amber-200 dark:border-amber-800">
                <h3 className="text-lg font-extrabold text-amber-950 dark:text-amber-100 flex items-center gap-2">
                  <span>🛡️</span>
                  <span>{ja.overcomingStrugglesTitle}</span>
                </h3>
                <p className="text-xs sm:text-sm text-amber-900/80 dark:text-amber-200/80 mt-0.5">
                  Simple, empowering recovery steps whenever unexpected noise, spills, or sensory fatigue happen.
                </p>
              </div>

              <div className="space-y-4">
                {currentJob.struggleCoping.map(sc => {
                  const title =
                    language === 'ta'
                      ? sc.struggleTitleTa
                      : language === 'hi'
                      ? sc.struggleTitleHi
                      : sc.struggleTitle;
                  const calmText =
                    language === 'ta'
                      ? sc.calmPhrase.ta
                      : language === 'hi'
                      ? sc.calmPhrase.hi
                      : sc.calmPhrase.en;

                  return (
                    <div
                      key={sc.id}
                      className="p-5 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-3xl p-2 rounded-2xl bg-amber-100 dark:bg-amber-900/40">
                          {sc.emoji}
                        </span>
                        <div>
                          <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
                            {title}
                          </h4>
                          <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                            {ja.struggleStepsHeading}
                          </span>
                        </div>
                      </div>

                      {/* Step by step recovery */}
                      <div className="space-y-2">
                        {sc.solutionSteps.map((step, sIdx) => {
                          const sText =
                            language === 'ta' ? step.ta : language === 'hi' ? step.hi : step.en;
                          return (
                            <div
                              key={sIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-700/50"
                            >
                              <span className="w-5 h-5 rounded-full bg-teal-600 text-white font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                                {sIdx + 1}
                              </span>
                              <span>{sText}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Calm Affirmation Box */}
                      <div className="p-3.5 rounded-2xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white flex items-center justify-between gap-3 shadow-sm">
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                          <Heart className="w-4 h-4 fill-white flex-shrink-0" />
                          <span>"{calmText}"</span>
                        </div>
                        <button
                          onClick={() => handleSpeak(calmText)}
                          className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white"
                          title="Speak affirmation"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* TAB 6: JOB READINESS & SAFETY QUIZ */}
          {activeTab === 'readinessQuiz' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-teal-50 dark:bg-teal-950/40 p-4 sm:p-5 rounded-3xl border border-teal-200 dark:border-teal-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-extrabold text-teal-900 dark:text-teal-100 flex items-center gap-2">
                    <span>🎯</span>
                    <span>{ja.readinessQuizTitle}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-teal-800/80 dark:text-teal-200/80">
                    {ja.readinessQuizSubtitle}
                  </p>
                </div>

                {masteredJobs.has(currentJob.id) && (
                  <div className="px-3.5 py-1.5 rounded-2xl bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center gap-1.5 shadow-md">
                    <Trophy className="w-4 h-4 fill-slate-950" />
                    <span>{ja.masteredBadge}</span>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {currentJob.readinessQuiz.map((quiz, qIdx) => {
                  const qText =
                    language === 'ta' ? quiz.questionTa : language === 'hi' ? quiz.questionHi : quiz.question;
                  const selectedOptId = quizAnswers[currentJob.id]?.[quiz.id];

                  return (
                    <div
                      key={quiz.id}
                      className="p-5 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm sm:text-base flex items-start gap-2.5">
                          <span className="w-6 h-6 rounded-full bg-teal-700 text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                            Q{qIdx + 1}
                          </span>
                          <span>{qText}</span>
                        </h4>
                        <button
                          onClick={() => handleSpeak(qText)}
                          className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 hover:text-teal-600"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-2.5">
                        {quiz.options.map(opt => {
                          const isSelected = selectedOptId === opt.id;
                          const optText =
                            language === 'ta' ? opt.textTa : language === 'hi' ? opt.textHi : opt.text;
                          const optFeedback =
                            language === 'ta'
                              ? opt.feedbackTa
                              : language === 'hi'
                              ? opt.feedbackHi
                              : opt.feedback;

                          return (
                            <div key={opt.id} className="space-y-1.5">
                              <button
                                onClick={() =>
                                  handleSelectQuizOption(quiz.id, opt.id, opt.isCorrect)
                                }
                                className={`w-full p-3.5 rounded-2xl text-xs sm:text-sm font-bold text-left transition-all flex items-center justify-between border ${
                                  isSelected
                                    ? opt.isCorrect
                                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-100 shadow-sm'
                                      : 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-100'
                                    : 'bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 text-slate-800 dark:text-slate-200 hover:bg-slate-100'
                                }`}
                              >
                                <span>{optText}</span>
                                {isSelected && (
                                  <span className="ml-2">
                                    {opt.isCorrect ? (
                                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                    ) : (
                                      <X className="w-5 h-5 text-rose-600" />
                                    )}
                                  </span>
                                )}
                              </button>

                              {isSelected && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  className={`p-2.5 rounded-xl text-xs font-medium ${
                                    opt.isCorrect
                                      ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-900 dark:text-emerald-100'
                                      : 'bg-rose-100 dark:bg-rose-900/50 text-rose-900 dark:text-rose-100'
                                  }`}
                                >
                                  {optFeedback}
                                </motion.div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
