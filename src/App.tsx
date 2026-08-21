/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { AnimatePresence } from 'motion/react';
import { 
  ContextEnvironment, 
  SupportLevel, 
  SkillCategory, 
  PracticeSessionRecord, 
  CaregiverSettings,
  Scenario,
  CartoonBuddy,
  PortalRole,
  AppLanguage,
  ChildCategory
} from './types';
import { SCENARIOS, INITIAL_PRACTICE_HISTORY, CONTEXT_LABELS } from './data/scenarios';
import { CARTOON_BUDDIES } from './data/cartoonBuddies';
import { TRANSLATIONS } from './data/translations';
import { SensoryHeader } from './components/SensoryHeader';
import { ScenarioCard } from './components/ScenarioCard';
import { CaregiverSidebar } from './components/CaregiverSidebar';
import { PortalSelector } from './components/PortalSelector';
import { ParentPortal } from './components/ParentPortal';
import { CartoonBuddyPicker } from './components/CartoonBuddyPicker';
import { ChildSidebarMenu } from './components/ChildSidebarMenu';
import { DailyTasksView } from './components/DailyTasksView';
import { DosAndDontsView } from './components/DosAndDontsView';
import { BodySafetyGameView } from './components/BodySafetyGameView';
import { ChildGameModeView } from './components/ChildGameMode/ChildGameModeView';
import { AIBuddyView } from './components/AIBuddyView';
import { StorytellingView } from './components/StorytellingView';
import { FunAndLearnView } from './components/FunAndLearnView';
import { DrawingAndPuzzlesView } from './components/DrawingAndPuzzlesView';
import { ExploreWorldView } from './components/ExploreWorldView';
import { JobAssistantView } from './components/JobAssistantView';
import { ScreenTimeModal } from './components/ScreenTimeModal';
import { EmergencyModal } from './components/EmergencyModal';
import { LanguageSelector } from './components/LanguageSelector';
import { ChildOnboardingGuide } from './components/ChildOnboardingGuide';
import { ChildAIBuddyChatModal } from './components/ChildAIBuddyChatModal';
import { SplashScreen } from './components/SplashScreen';
import { stopSpeaking, playGentleChime } from './utils/audio';
import { Sparkles, ArrowUpCircle, ShieldAlert, Menu, MessageSquareHeart, Bot } from 'lucide-react';

const STORAGE_KEY_PORTAL_ROLE = 'ise_portal_role_v1';
const STORAGE_KEY_HISTORY = 'ise_practice_history_v1';
const STORAGE_KEY_SETTINGS = 'ise_caregiver_settings_v1';
const STORAGE_KEY_STARS = 'ise_star_tokens_v1';
const STORAGE_KEY_CUSTOM_SCENARIOS = 'ise_custom_scenarios_v1';
const STORAGE_KEY_LANG = 'ise_language_v1';
const STORAGE_KEY_SCREEN_TIME = 'ise_screen_time_seconds_left';
const STORAGE_KEY_SEEN_ONBOARDING = 'ise_has_seen_onboarding_v1';

const DEFAULT_SCREEN_TIME_SECONDS = 45 * 60; // 45 Minutes Eye Protection Limit

export default function App() {
  // Multilingual Language state (defaults to 'en')
  const [language, setLanguage] = useState<AppLanguage>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG);
      if (saved === 'en' || saved === 'ta' || saved === 'hi') {
        return saved as AppLanguage;
      }
      return 'en';
    } catch {
      return 'en';
    }
  });

  // Short 2.5-second ISE Sensory Splash Screen before portal
  const [showSplash, setShowSplash] = useState<boolean>(true);

  // Dual-Portal Mode State: 'selector' (first screen), 'child', or 'parent'
  const [portalRole, setPortalRole] = useState<PortalRole>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PORTAL_ROLE);
      if (saved === 'child' || saved === 'parent' || saved === 'selector') {
        return saved as PortalRole;
      }
      return 'selector';
    } catch {
      return 'selector';
    }
  });

  // Interactive AI Character Onboarding & Game Guide State
  const [showOnboardingGuide, setShowOnboardingGuide] = useState<boolean>(() => {
    try {
      const seen = localStorage.getItem(STORAGE_KEY_SEEN_ONBOARDING);
      return !seen;
    } catch {
      return true;
    }
  });

  // AI Buddy Parental Chatbot Modal
  const [isAIBuddyChatOpen, setIsAIBuddyChatOpen] = useState(false);

  // Main Child Category: 'game_mode' (Adventure Game Map is Main Home Screen)
  const [childCategory, setChildCategory] = useState<ChildCategory>('game_mode');
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // 45-Minute Screen Time Safety & Eye Protection Timer
  const [screenTimeSecondsLeft, setScreenTimeSecondsLeft] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SCREEN_TIME);
      return saved ? parseInt(saved, 10) : DEFAULT_SCREEN_TIME_SECONDS;
    } catch {
      return DEFAULT_SCREEN_TIME_SECONDS;
    }
  });
  const [isScreenTimeModalOpen, setIsScreenTimeModalOpen] = useState(false);

  // Screen Time Countdown Interval in Child Portal
  useEffect(() => {
    if (portalRole !== 'child') return;

    const timer = setInterval(() => {
      setScreenTimeSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsScreenTimeModalOpen(true);
          try {
            localStorage.setItem(STORAGE_KEY_SCREEN_TIME, '0');
          } catch {}
          return 0;
        }
        const next = prev - 1;
        try {
          localStorage.setItem(STORAGE_KEY_SCREEN_TIME, String(next));
        } catch {}
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [portalRole]);

  const handleExtendScreenTime = (extraMinutes: number) => {
    setScreenTimeSecondsLeft((prev) => {
      const next = prev + extraMinutes * 60;
      try {
        localStorage.setItem(STORAGE_KEY_SCREEN_TIME, String(next));
      } catch {}
      return next;
    });
  };

  const handleResetScreenTime = () => {
    setScreenTimeSecondsLeft(DEFAULT_SCREEN_TIME_SECONDS);
    try {
      localStorage.setItem(STORAGE_KEY_SCREEN_TIME, String(DEFAULT_SCREEN_TIME_SECONDS));
    } catch {}
  };

  // Navigation & Session State
  const [currentContext, setCurrentContext] = useState<ContextEnvironment>('classroom');
  const [currentSkill, setCurrentSkill] = useState<SkillCategory>('asking_help');
  const [supportLevel, setSupportLevel] = useState<SupportLevel>(1);
  const [scenarioIndexOffset, setScenarioIndexOffset] = useState(0);

  // Dynamic Custom Scenarios Store
  const [customScenarios, setCustomScenarios] = useState<Scenario[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CUSTOM_SCENARIOS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isGeneratingCustomEnv, setIsGeneratingCustomEnv] = useState(false);
  const [levelUpMessage, setLevelUpMessage] = useState<string | null>(null);

  // Rewards & Stars
  const [starTokens, setStarTokens] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_STARS);
      return saved ? parseInt(saved, 10) : 12;
    } catch {
      return 12;
    }
  });

  // Practice History Telemetry
  const [history, setHistory] = useState<PracticeSessionRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_HISTORY);
      return saved ? JSON.parse(saved) : INITIAL_PRACTICE_HISTORY;
    } catch {
      return INITIAL_PRACTICE_HISTORY;
    }
  });

  // Caregiver Settings
  const [settings, setSettings] = useState<CaregiverSettings>(() => {
    const defaultSettings: CaregiverSettings = {
      speechRate: 0.85,
      speechPitch: 1.0,
      soundEffectsEnabled: true,
      fontSize: 'normal',
      lockedLevel: 'adaptive',
      childName: 'Alex',
      parentPhone: '+1 (555) 019-2834',
      parentName: 'Sarah Jenkins (Mother)',
      emergencyAddress: '124 Maple Street, Green Valley',
      highContrastMode: false,
      autoReadAloud: false,
      gentleCelebrations: true,
      difficultyAutoIncrease: true,
      selectedBuddyId: 'simba',
      language: 'en',
      screenTimeLimitMinutes: 45,
    };
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SETTINGS);
      return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [isAudioMuted, setIsAudioMuted] = useState(!settings.soundEffectsEnabled);
  const [isBuddyPickerOpen, setIsBuddyPickerOpen] = useState(false);

  const t = TRANSLATIONS[language];

  // Selected Cartoon Buddy
  const currentBuddy: CartoonBuddy = useMemo(() => {
    const found = CARTOON_BUDDIES.find(b => b.id === (settings.selectedBuddyId || 'simba'));
    return found || CARTOON_BUDDIES[0];
  }, [settings.selectedBuddyId]);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LANG, language);
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PORTAL_ROLE, portalRole);
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [portalRole]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STARS, starTokens.toString());
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [starTokens]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CUSTOM_SCENARIOS, JSON.stringify(customScenarios));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [customScenarios]);

  // Clean speech when unmounting or switching view
  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [portalRole, childCategory]);

  // Combined pool of preset and custom scenarios
  const allScenarios = useMemo(() => {
    return [...SCENARIOS, ...customScenarios];
  }, [customScenarios]);

  // Find scenarios matching current context
  const contextScenarios = useMemo(() => {
    return allScenarios.filter(s => s.contextId.toLowerCase() === currentContext.toLowerCase());
  }, [allScenarios, currentContext]);

  // Filter by skill or fall back to first scenario in context
  const activeScenario: Scenario = useMemo(() => {
    if (contextScenarios.length === 0) {
      return SCENARIOS[0];
    }
    const skillMatches = contextScenarios.filter(s => s.skillId === currentSkill);
    if (skillMatches.length > 0) {
      const idx = scenarioIndexOffset % skillMatches.length;
      return skillMatches[idx];
    }
    return contextScenarios[scenarioIndexOffset % contextScenarios.length];
  }, [contextScenarios, currentSkill, scenarioIndexOffset]);

  // Handle Search Custom Environment via Server API with safe Client-Side Fallback
  const handleSearchCustomEnvironment = async (query: string) => {
    setIsGeneratingCustomEnv(true);
    const sanitizedQuery = query.trim().toLowerCase();
    const targetDifficulty = supportLevel === 1 ? 1 : supportLevel === 2 ? 2 : 3;

    try {
      const response = await fetch('/api/generate-scenario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          environmentQuery: query,
          skillCategory: currentSkill,
          supportLevel: targetDifficulty,
          childName: settings.childName || 'Alex',
        }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const generatedScenario: Scenario = await response.json();
      
      setCustomScenarios(prev => [generatedScenario, ...prev.filter(s => s.id !== generatedScenario.id)]);
      setCurrentContext(generatedScenario.contextId);
      setSupportLevel(targetDifficulty as SupportLevel);
      setScenarioIndexOffset(0);
      playGentleChime('success');
    } catch (err) {
      console.warn('Using client-side adaptive scenario generator fallback:', err);
      
      const titleClean = query.charAt(0).toUpperCase() + query.slice(1);
      const isTemple = sanitizedQuery.includes('temple') || sanitizedQuery.includes('church') || sanitizedQuery.includes('worship') || sanitizedQuery.includes('கோவில்') || sanitizedQuery.includes('मंदिर');
      const isGameGround = sanitizedQuery.includes('game') || sanitizedQuery.includes('ground') || sanitizedQuery.includes('park') || sanitizedQuery.includes('court') || sanitizedQuery.includes('விளையாட்டு');
      const isPool = sanitizedQuery.includes('pool') || sanitizedQuery.includes('swim') || sanitizedQuery.includes('நீச்சல்');
      const isZoo = sanitizedQuery.includes('zoo') || sanitizedQuery.includes('animal') || sanitizedQuery.includes('விலங்கியல்');

      let emoji = '🌟';
      let prompt = `You are visiting the ${titleClean}. What is the most respectful and calm choice?`;
      let correctChoice = `Speak quietly, stay calm, and look around happily`;
      let redirectChoice = `Run very fast and shout loudly`;
      let hintTitle = `Calm Behavior in ${titleClean}`;
      let hintSteps = [`Take a slow deep breath`, `Use a calm walking pace`, `Smile and enjoy the experience`];

      if (isTemple) {
        emoji = '🛕';
        prompt = `You are entering the quiet, peaceful temple. What should you do?`;
        correctChoice = `Remove shoes calmly and walk in quietly with hands together`;
        redirectChoice = `Shout loudly and run past other people`;
        hintTitle = `Quiet Temple Manners`;
        hintSteps = [`Take off footwear at the entrance`, `Keep voices soft and respectful`, `Walk gently without rushing`];
      } else if (isGameGround) {
        emoji = '⚽';
        prompt = `You are at the game ground with friends. A game is already playing. What should you do?`;
        correctChoice = `Wait near the bench and ask: "Can I join next round?"`;
        redirectChoice = `Grab the ball immediately without asking`;
        hintTitle = `Taking Turns at the Game Ground`;
        hintSteps = [`Observe the game happily`, `Raise your hand politely to wave`, `Ask nicely to join next round`];
      } else if (isPool) {
        emoji = '🏊';
        prompt = `You arrive at the swimming pool. The water looks cool. What is the safe first step?`;
        correctChoice = `Wait for the coach or parent before walking to the steps`;
        redirectChoice = `Jump in immediately without checking for the lifeguard`;
        hintTitle = `Pool Safety Steps`;
        hintSteps = [`Stay near your caregiver or coach`, `Walk on dry, safe tiles`, `Enter water when allowed`];
      } else if (isZoo) {
        emoji = '🦁';
        prompt = `You are at the zoo looking at animals. What is the kindest way to observe?`;
        correctChoice = `Stand behind the safety railing and watch quietly`;
        redirectChoice = `Bang on the glass and throw snacks`;
        hintTitle = `Gentle Zoo Viewing`;
        hintSteps = [`Stay behind the barrier`, `Use quiet, gentle voices`, `Take photos or point with a smile`];
      }

      const clientGeneratedScenario: Scenario = {
        id: `custom_${Date.now()}`,
        skillId: currentSkill,
        skillTitle: `${titleClean} Practice`,
        contextId: `custom_${sanitizedQuery.replace(/[^a-z0-9]/g, '_')}`,
        contextTitle: titleClean,
        contextIcon: emoji,
        contextColor: 'bg-emerald-50 text-emerald-900',
        situationTitle: `${titleClean} Practice`,
        situationDescription: `Exploring and practicing positive behaviors at the ${titleClean}.`,
        speechPrompt: prompt,
        characterName: currentBuddy.name,
        characterRole: currentBuddy.title,
        difficultyScore: targetDifficulty,
        choices: [
          {
            id: 'c_correct',
            text: correctChoice,
            visualEmoji: emoji,
            visualIconName: 'Sparkles',
            isCorrect: true,
            positiveFeedback: `Outstanding choice! You handled being at the ${titleClean} so well!`,
            gentleRedirection: `Let's choose the safe, calm step for the ${titleClean}.`,
            speechText: correctChoice,
          },
          {
            id: 'c_incorrect',
            text: redirectChoice,
            visualEmoji: '🛑',
            visualIconName: 'HelpCircle',
            isCorrect: false,
            positiveFeedback: `Great try!`,
            gentleRedirection: `Remember: being calm and polite keeps everyone happy and safe.`,
            speechText: redirectChoice,
          }
        ],
        level1Support: {
          hintTitle,
          explicitGuidance: `Guidance: Look for the calm and safe option!`,
          visualCueEmoji: emoji,
          hintSteps
        },
        level2Support: {
          subtleHint: `Think about what keeps everyone calm and safe at the ${titleClean}.`
        },
        level3Support: {
          selfCheckPrompt: `Check: Which option shows independence and respect?`
        }
      };

      setCustomScenarios(prev => [clientGeneratedScenario, ...prev]);
      setCurrentContext(clientGeneratedScenario.contextId);
      setSupportLevel(targetDifficulty as SupportLevel);
      setScenarioIndexOffset(0);
      playGentleChime('success');
    } finally {
      setIsGeneratingCustomEnv(false);
    }
  };

  // Record practice attempt & dynamic difficulty step up
  const handleRecordAttempt = (isFirstTryCorrect: boolean, hintUsed: boolean, choiceId: string) => {
    const newRecord: PracticeSessionRecord = {
      id: `record_${Date.now()}`,
      timestamp: Date.now(),
      scenarioId: activeScenario.id,
      skillId: activeScenario.skillId,
      skillTitle: activeScenario.skillTitle,
      contextId: currentContext,
      contextTitle: activeScenario.contextTitle || activeScenario.contextId,
      supportLevel,
      attempts: isFirstTryCorrect ? 1 : 2,
      firstTryCorrect: isFirstTryCorrect,
      hintUsed,
      selectedChoiceId: choiceId,
      dateStr: new Date().toLocaleDateString(),
    };

    setHistory(prev => [newRecord, ...prev]);

    if (isFirstTryCorrect) {
      setStarTokens(prev => prev + 1);
    }

    // Dynamic Difficulty Auto-Increase logic
    if (settings.difficultyAutoIncrease) {
      if (isFirstTryCorrect && !hintUsed) {
        if (supportLevel === 1) {
          setSupportLevel(2);
          showLevelUpNotice(language === 'ta' ? 'அருமையான முன்னேற்றம்! 🚀 நிலை 2க்கு முன்னேறினீர்கள்' : language === 'hi' ? 'शानदार प्रगति! 🚀 स्तर 2 पर पहुँचे' : 'Great Progress! 🚀 Stepped up to Level 2: Guided Practice');
          playGentleChime('success');
        } else if (supportLevel === 2) {
          setSupportLevel(3);
          showLevelUpNotice(language === 'ta' ? 'அற்புதமான சாதனை! 🌟 நிலை 3 சுயமாக செய்யும் திறன்' : language === 'hi' ? 'उत्कृष्ट उपलब्धि! 🌟 स्तर 3 स्वतंत्र अभ्यास' : 'Mastery Achieved! 🌟 Progressed to Level 3: Independent Challenge');
          playGentleChime('success');
        }
      } else if (!isFirstTryCorrect || hintUsed) {
        if (supportLevel > 1) {
          setSupportLevel(1);
          showLevelUpNotice(language === 'ta' ? 'நிலை 1 வழிகாட்டல் வழங்கப்படுகிறது 💡' : language === 'hi' ? 'स्तर 1 मार्गदर्शन प्रदान किया गया 💡' : 'Support Scaffolding Activated 💡 Level 1 guidance provided');
        }
      }
    }
  };

  const showLevelUpNotice = (msg: string) => {
    setLevelUpMessage(msg);
    setTimeout(() => {
      setLevelUpMessage(null);
    }, 4000);
  };

  // Next Scenario Cycle
  const handleNextScenario = () => {
    const allSkills: SkillCategory[] = ['asking_help', 'greeting', 'turn_taking', 'handling_frustration', 'personal_space'];
    const currentIdx = allSkills.indexOf(currentSkill);
    const nextSkill = allSkills[(currentIdx + 1) % allSkills.length];
    setCurrentSkill(nextSkill);
    setScenarioIndexOffset(prev => prev + 1);
  };

  const handleRewardStar = () => {
    setStarTokens(prev => prev + 1);
  };

  // Caregiver recommendation direct jump
  const handleJumpToScenario = (context: ContextEnvironment, skill: SkillCategory, level: SupportLevel) => {
    setCurrentContext(context);
    setCurrentSkill(skill);
    setSupportLevel(level);
    setChildCategory('environment');
    setPortalRole('child');
  };

  const handleUpdateSettings = (newSettings: Partial<CaregiverSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
    if (newSettings.soundEffectsEnabled !== undefined) {
      setIsAudioMuted(!newSettings.soundEffectsEnabled);
    }
    if (newSettings.language !== undefined) {
      setLanguage(newSettings.language);
    }
  };

  const handleSelectBuddy = (buddy: CartoonBuddy) => {
    handleUpdateSettings({ selectedBuddyId: buddy.id });
    setIsBuddyPickerOpen(false);
  };

  const handleFinishSplash = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <>
      {/* 0. Initial Short ISE Splash Screen (Auto-transition after 2 seconds) */}
      <AnimatePresence>
        {showSplash && (
          <SplashScreen onFinish={handleFinishSplash} durationMs={2000} />
        )}
      </AnimatePresence>

      {/* 1. Initial / Selector Screen */}
      {portalRole === 'selector' && (
        <PortalSelector
          onSelectRole={(role) => {
            if (role === 'child') {
              setShowOnboardingGuide(true);
            }
            setPortalRole(role);
          }}
          selectedBuddyId={settings.selectedBuddyId || 'simba'}
          language={language}
          onSelectLanguage={setLanguage}
        />
      )}

      {/* 2. Parent & Therapist Portal */}
      {portalRole === 'parent' && (
        <ParentPortal
          history={history}
          settings={settings}
          onUpdateSettings={(updated) => handleUpdateSettings(updated)}
          onBackToPortalSelector={() => setPortalRole('selector')}
          onOpenChildPortal={() => {
            setShowOnboardingGuide(true);
            setPortalRole('child');
          }}
          language={language}
          onSelectLanguage={setLanguage}
        />
      )}

      {/* 3. Child Interactive Portal with Left-Side Vertical Menu Bar */}
      {portalRole === 'child' && (
        <div className="min-h-screen w-full bg-[#F7F5EF] text-[#29324D] flex flex-col justify-between selection:bg-[#EEF0FE] font-sans relative">
      {/* Dynamic Difficulty Level Toast Notification */}
      {levelUpMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#29324D] text-white px-5 py-3 rounded-2xl shadow-xl border border-white/20 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <ArrowUpCircle className="w-5 h-5 text-[#57B894] shrink-0" />
          <span className="text-xs sm:text-sm font-bold">{levelUpMessage}</span>
        </div>
      )}

      {/* Main Layout: Left Sidebar + Main Practice Workspace + Right Insights */}
      <div className="flex-1 flex flex-col lg:flex-row w-full min-h-screen">
        {/* LEFT-SIDE VERTICAL MENU BAR */}
        <ChildSidebarMenu
          activeCategory={childCategory}
          onSelectCategory={(cat) => setChildCategory(cat)}
          language={language}
          onSelectLanguage={setLanguage}
          onTriggerEmergency={() => setIsEmergencyOpen(true)}
          buddy={currentBuddy}
          onOpenBuddyPicker={() => setIsBuddyPickerOpen(true)}
          starTokens={starTokens}
          onSwitchPortal={() => setPortalRole('selector')}
          isOpen={isSidebarOpen}
          onToggleOpen={() => setIsSidebarOpen(prev => !prev)}
          screenTimeSecondsLeft={screenTimeSecondsLeft}
          onOpenScreenTimeModal={() => setIsScreenTimeModalOpen(true)}
          onOpenAIChat={() => setIsAIBuddyChatOpen(true)}
          onOpenOnboardingGuide={() => setShowOnboardingGuide(true)}
        />

        {/* CENTER MAIN CHILD WORKSPACE */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            {/* CATEGORY 0: CHILD GAME MODE (MAIN HOME SCREEN ADVENTURE MAP) */}
            {childCategory === 'game_mode' && (
              <ChildGameModeView
                language={language}
                buddy={currentBuddy}
                onOpenBuddyPicker={() => setIsBuddyPickerOpen(true)}
                onOpenMenu={() => setIsSidebarOpen(true)}
                onSelectOtherCategory={(cat) => setChildCategory(cat)}
              />
            )}

            {/* SEPARATE REAL-WORLD AI BUDDY CONVERSATION SECTION */}
            {childCategory === 'ai_buddy' && (
              <AIBuddyView
                language={language}
                onToggleMenu={() => setIsSidebarOpen(prev => !prev)}
                childName="Alex"
                speechRate={settings.speechRate}
              />
            )}

            {/* CATEGORY 1: ENVIRONMENTS */}
            {childCategory === 'environment' && (
              <>
                <SensoryHeader
                  currentContext={currentContext}
                  onSelectContext={setCurrentContext}
                  supportLevel={supportLevel}
                  onSelectSupportLevel={setSupportLevel}
                  starTokens={starTokens}
                  isCaregiverView={false}
                  onToggleCaregiverView={() => setPortalRole('parent')}
                  isAudioMuted={isAudioMuted}
                  onToggleAudioMute={() => setIsAudioMuted(prev => !prev)}
                  selectedSkill={currentSkill}
                  onSelectSkill={setCurrentSkill}
                  skillTitle={activeScenario.skillTitle || t.categories.environment}
                  onSearchCustomEnvironment={handleSearchCustomEnvironment}
                  isGeneratingCustomEnv={isGeneratingCustomEnv}
                  currentDifficultyScore={activeScenario.difficultyScore || supportLevel}
                  selectedBuddy={currentBuddy}
                  onOpenBuddyPicker={() => setIsBuddyPickerOpen(true)}
                  onSwitchPortal={() => setPortalRole('selector')}
                  language={language}
                  onSelectLanguage={setLanguage}
                  onTriggerEmergency={() => setIsEmergencyOpen(true)}
                  onToggleMenu={() => setIsSidebarOpen(prev => !prev)}
                  onOpenAIChat={() => setIsAIBuddyChatOpen(true)}
                  onOpenOnboardingGuide={() => setShowOnboardingGuide(true)}
                />

                {isGeneratingCustomEnv ? (
                  <div className="w-full bg-white rounded-[32px] sm:rounded-[40px] shadow-lg border border-[#D1E1E6] p-12 flex flex-col items-center justify-center text-center my-6 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#EBF8FF] flex items-center justify-center animate-bounce">
                      <Sparkles className="w-8 h-8 text-[#4A90E2]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1A202C]">Transforming Environment...</h3>
                    <p className="text-sm text-[#718096] max-w-md">
                      Creating a calm, sensory-friendly practice scenario tailored for your selected location with {currentBuddy.name}.
                    </p>
                  </div>
                ) : (
                  <ScenarioCard
                    scenario={activeScenario}
                    supportLevel={supportLevel}
                    buddy={currentBuddy}
                    onRecordAttempt={handleRecordAttempt}
                    onNextScenario={handleNextScenario}
                    onOpenBuddyPicker={() => setIsBuddyPickerOpen(true)}
                    speechRate={settings.speechRate}
                    isAudioMuted={isAudioMuted}
                  />
                )}
              </>
            )}

            {/* CATEGORY 2: DAILY LIVING TASKS (DOWNSTAIRS) */}
            {childCategory === 'daily_tasks' && (
              <DailyTasksView
                language={language}
                buddy={currentBuddy}
                onRewardStar={handleRewardStar}
                onOpenBuddyPicker={() => setIsBuddyPickerOpen(true)}
                speechRate={settings.speechRate}
                onToggleMenu={() => setIsSidebarOpen(prev => !prev)}
              />
            )}

            {/* CATEGORY 3: DO'S AND DON'TS (DOWNSTAIRS) */}
            {childCategory === 'dos_and_donts' && (
              <DosAndDontsView
                language={language}
                buddy={currentBuddy}
                onRewardStar={handleRewardStar}
                onOpenBuddyPicker={() => setIsBuddyPickerOpen(true)}
                speechRate={settings.speechRate}
                onToggleMenu={() => setIsSidebarOpen(prev => !prev)}
              />
            )}

            {/* CATEGORY: BODY SAFETY & PERSONAL BOUNDARIES GAME (5 LEVELS) */}
            {childCategory === 'body_safety' && (
              <BodySafetyGameView
                language={language}
                buddy={currentBuddy}
                onEarnStars={handleRewardStar}
                onOpenBuddyPicker={() => setIsBuddyPickerOpen(true)}
                speechRate={settings.speechRate}
                onToggleMenu={() => setIsSidebarOpen(prev => !prev)}
                childName="Alex"
              />
            )}

            {/* CATEGORY 4: VISUAL STORYTELLING (DUOLINGO-STYLE) */}
            {childCategory === 'storytelling' && (
              <StorytellingView
                language={language}
                buddy={currentBuddy}
                onRewardStar={handleRewardStar}
                onOpenBuddyPicker={() => setIsBuddyPickerOpen(true)}
                speechRate={settings.speechRate}
                onToggleMenu={() => setIsSidebarOpen(prev => !prev)}
              />
            )}

            {/* CATEGORY 5: FUN AND LEARN (VISUAL TO NAME CONVERSION) */}
            {childCategory === 'fun_and_learn' && (
              <FunAndLearnView
                language={language}
                buddy={currentBuddy}
                onRewardStar={handleRewardStar}
                onOpenBuddyPicker={() => setIsBuddyPickerOpen(true)}
                speechRate={settings.speechRate}
                onToggleMenu={() => setIsSidebarOpen(prev => !prev)}
              />
            )}

            {/* CATEGORY 6: DRAWING & PUZZLES (WHITEBOARD, STENCILS, CASTLE SHAPES & LOGIC) */}
            {childCategory === 'drawing_puzzles' && (
              <DrawingAndPuzzlesView
                language={language}
                buddy={currentBuddy}
                speechRate={settings.speechRate}
                onEarnStars={handleRewardStar}
                onToggleMenu={() => setIsSidebarOpen(prev => !prev)}
              />
            )}

            {/* CATEGORY 7: EXPLORE WORLD (TAMIL NADU DISTRICTS UNIQUENESS, STORIES & QUIZZES) */}
            {childCategory === 'explore_world' && (
              <ExploreWorldView
                language={language}
                buddy={currentBuddy}
                speechRate={settings.speechRate}
                onEarnStars={handleRewardStar}
                onToggleMenu={() => setIsSidebarOpen(prev => !prev)}
              />
            )}

            {/* CATEGORY 8: JOB ASSISTANT (VOCATIONAL ARTISAN SKILLS, VIDEOS, TOOLS & ETIQUETTE) */}
            {childCategory === 'job_assistant' && (
              <JobAssistantView
                language={language}
                buddy={currentBuddy}
                speechRate={settings.speechRate}
                onEarnStars={handleRewardStar}
                onToggleMenu={() => setIsSidebarOpen(prev => !prev)}
              />
            )}
          </div>
        </main>

        {/* RIGHT CAREGIVER INSIGHTS QUICK SIDEBAR */}
        <div className="p-4 lg:p-6 lg:border-l border-[#D1E1E6] bg-white/50 lg:w-72 xl:w-80 shrink-0">
          <CaregiverSidebar
            history={history}
            supportLevel={supportLevel}
            onOpenFullDashboard={() => setPortalRole('parent')}
            onJumpToScenario={handleJumpToScenario}
          />
        </div>
      </div>

      {/* Floating AI Character Buddy Chat Trigger (Always Accessible) */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => {
            playGentleChime('click');
            setIsAIBuddyChatOpen(true);
          }}
          className="group flex items-center gap-2.5 p-3 sm:px-5 sm:py-3.5 bg-[#5B5FEF] hover:bg-[#4E52E2] text-white rounded-full shadow-lg border-2 border-white transition-all hover:scale-105 cursor-pointer active:scale-95"
          title={`Talk to AI ${currentBuddy.name}`}
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">
            {currentBuddy.emoji}
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-[10px] uppercase font-bold text-white/80 leading-none">AI Guide</span>
            <span className="text-xs font-black leading-tight">Chat with {currentBuddy.name} 💬</span>
          </div>
        </button>
      </div>

      {/* 1. INTERACTIVE AI CHARACTER ONBOARDING & GAME TUTORIAL GUIDE */}
      {showOnboardingGuide && (
        <ChildOnboardingGuide
          currentBuddy={currentBuddy}
          onSelectBuddy={(buddy) => {
            handleUpdateSettings({ selectedBuddyId: buddy.id });
          }}
          onSelectCategory={(cat) => setChildCategory(cat)}
          onOpenChatModal={() => setIsAIBuddyChatOpen(true)}
          onCompleteOnboarding={() => {
            setShowOnboardingGuide(false);
            try {
              localStorage.setItem(STORAGE_KEY_SEEN_ONBOARDING, 'true');
            } catch {}
          }}
          language={language}
          speechRate={settings.speechRate}
        />
      )}

      {/* 2. AI CHARACTER PARENTAL CHATBOT MODAL */}
      <ChildAIBuddyChatModal
        isOpen={isAIBuddyChatOpen}
        onClose={() => setIsAIBuddyChatOpen(false)}
        buddy={currentBuddy}
        currentCategory={childCategory}
        onNavigateCategory={(cat) => setChildCategory(cat)}
        language={language}
        speechRate={settings.speechRate}
        childName={settings.childName || 'Champion'}
      />

      {/* Cartoon Buddy Picker Modal */}
      {isBuddyPickerOpen && (
        <CartoonBuddyPicker
          selectedBuddyId={settings.selectedBuddyId || 'simba'}
          onSelectBuddy={handleSelectBuddy}
          onClose={() => setIsBuddyPickerOpen(false)}
          isModal={true}
        />
      )}

      {/* 4. EMERGENCY SIREN ALARM MODAL */}
      <EmergencyModal
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
        settings={settings}
        language={language}
      />

      {/* 5. 45-MINUTE SCREEN TIME & EYE CARE REST MODAL */}
      <ScreenTimeModal
        isOpen={isScreenTimeModalOpen}
        onClose={() => setIsScreenTimeModalOpen(false)}
        secondsRemaining={screenTimeSecondsLeft}
        onExtendMinutes={handleExtendScreenTime}
        onResetTimer={handleResetScreenTime}
        language={language}
      />

      {/* Sensory Footer */}
      <footer className="w-full py-4 px-6 text-center text-xs text-[#747B91] border-t border-[#D9DCE5] bg-[#F7F5EF] flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl mx-auto">
        <p>{t.appName} • {t.appTagline}</p>
        <div className="flex items-center gap-4">
          <LanguageSelector
            currentLanguage={language}
            onSelectLanguage={setLanguage}
          />
          <span>•</span>
          <button 
            onClick={() => setIsBuddyPickerOpen(true)} 
            className="text-[#5B5FEF] hover:underline font-bold cursor-pointer"
          >
            {t.changeBuddy} ({currentBuddy.name} {currentBuddy.emoji})
          </button>
          <span>•</span>
          <button 
            onClick={() => setPortalRole('selector')} 
            className="text-[#29324D] hover:underline font-bold cursor-pointer"
          >
            {t.switchPortal}
          </button>
        </div>
      </footer>
    </div>
    )}
  </>
  );
}
