export type AppLanguage = 'en' | 'ta' | 'hi';

export type ChildCategory = 
  | 'game_mode'
  | 'ai_buddy'
  | 'environment' 
  | 'daily_tasks' 
  | 'dos_and_donts' 
  | 'body_safety'
  | 'storytelling' 
  | 'fun_and_learn' 
  | 'drawing_puzzles'
  | 'explore_world'
  | 'job_assistant'
  | 'emergency';

export type GameLevelId = 
  | 'level_1_brush_teeth'
  | 'level_2_wash_hands'
  | 'level_3_bathing'
  | 'level_4_get_dressed'
  | 'level_5_eat_properly'
  | 'level_6_plate_sink'
  | 'level_7_clean_up'
  | 'level_8_pack_bag'
  | 'level_9_water_plants';

export interface GameLevelStepItem {
  id: string;
  stepNumber: number;
  iconEmoji: string;
  actionName: { en: string; ta: string; hi: string };
  visualHint: string;
  targetZoneId: string;
}

export interface GameLevelMeta {
  id: GameLevelId;
  levelNumber: number;
  title: { en: string; ta: string; hi: string };
  subtitle: { en: string; ta: string; hi: string };
  iconEmoji: string;
  themeGradient: string;
  badgeName: string;
  xpReward: number;
  mapX: number; // 0 to 100 percentage for path coordinate
  mapY: number; // 0 to 100 percentage for path coordinate
  totalSteps: number;
  completionTitle: { en: string; ta: string; hi: string };
}

export type BodySafetyLevelId = 1 | 2 | 3 | 4 | 5;

export interface BodySafetyZone {
  id: string;
  name: { en: string; ta: string; hi: string };
  type: 'safe_green' | 'permission_blue' | 'private_red';
  emoji: string;
  description: { en: string; ta: string; hi: string };
  ruleTip: { en: string; ta: string; hi: string };
}

export interface BodySafetySituationItem {
  id: string;
  title: { en: string; ta: string; hi: string };
  description: { en: string; ta: string; hi: string };
  isSafe: boolean;
  category: 'safe_touch' | 'unsafe_touch' | 'safe_care' | 'unsafe_secret' | 'personal_boundary' | 'stranger_alert';
  emoji: string;
  visualScene: string;
  whyExplanation: { en: string; ta: string; hi: string };
  correctActionText: { en: string; ta: string; hi: string };
}

export interface SayNoPracticePhrase {
  id: string;
  phrase: { en: string; ta: string; hi: string };
  phoneticTip: { en: string; ta: string; hi: string };
  gestureEmoji: string;
  voicePrompt: { en: string; ta: string; hi: string };
  meaning: { en: string; ta: string; hi: string };
}

export interface SafetyActionStep {
  stepNumber: number;
  id: 'recognize' | 'say_no' | 'move_away' | 'tell_adult';
  title: { en: string; ta: string; hi: string };
  actionPhrase: { en: string; ta: string; hi: string };
  emoji: string;
  color: string;
  description: { en: string; ta: string; hi: string };
  tip: { en: string; ta: string; hi: string };
}

export interface TrustedAdultItem {
  id: string;
  name: { en: string; ta: string; hi: string };
  role: { en: string; ta: string; hi: string };
  emoji: string;
  avatarBg: string;
  exampleScenario: { en: string; ta: string; hi: string };
}

export interface SafetyChallengeScenario {
  id: string;
  title: { en: string; ta: string; hi: string };
  situation: { en: string; ta: string; hi: string };
  visualEmoji: string;
  sceneTheme: string;
  learningObjectives: {
    code: string;
    description: { en: string; ta: string; hi: string };
  }[];
  verbalPrompt: { en: string; ta: string; hi: string };
  choices: {
    id: string;
    text: { en: string; ta: string; hi: string };
    emoji: string;
    isSafeHeroChoice: boolean;
    feedback: { en: string; ta: string; hi: string };
    objectiveScores: {
      bodyOwnership: boolean;
      firmRefusal: boolean;
      moveAway: boolean;
      tellAdult: boolean;
    };
  }[];
}

export type SkillCategory = 
  | 'asking_help' 
  | 'greeting' 
  | 'turn_taking' 
  | 'handling_frustration' 
  | 'personal_space'
  | 'following_rules'
  | 'sensory_regulation';

export type ContextEnvironment = string;
export type PortalRole = 'child' | 'parent' | 'selector';

export interface CartoonBuddy {
  id: string;
  name: string;
  title: string;
  tagline: string;
  emoji: string;
  themeColor: string;
  accentBg: string;
  badgeBg: string;
  greetingPhrase: string;
  praisePhrase: string;
  encouragePhrase: string;
  hintPhrase: string;
  personality: string;
  // Multilingual buddy phrases
  translations?: {
    ta: {
      greetingPhrase: string;
      praisePhrase: string;
      encouragePhrase: string;
      hintPhrase: string;
    };
    hi: {
      greetingPhrase: string;
      praisePhrase: string;
      encouragePhrase: string;
      hintPhrase: string;
    };
  };
}

export interface EnvironmentInfo {
  id: string;
  title: string;
  emoji: string;
  themeColor: string;
  description: string;
  isCustom?: boolean;
}

export type SupportLevel = 1 | 2 | 3;

export interface ChoiceOption {
  id: string;
  text: string;
  isCorrect: boolean;
  visualIconName: string;
  visualEmoji: string;
  speechText: string;
  positiveFeedback: string;
  gentleRedirection: string;
}

export interface Scenario {
  id: string;
  skillId: SkillCategory;
  skillTitle: string;
  contextId: ContextEnvironment;
  contextTitle: string;
  contextIcon: string;
  contextColor: string;
  situationTitle: string;
  situationDescription: string;
  speechPrompt: string;
  characterName: string;
  characterRole: string;
  choices: [ChoiceOption, ChoiceOption];
  level1Support: {
    explicitGuidance: string;
    hintTitle: string;
    hintSteps: string[];
    visualCueEmoji: string;
  };
  level2Support: {
    subtleHint: string;
  };
  level3Support: {
    selfCheckPrompt: string;
  };
  difficultyScore?: number; // 1 (basic) to 3 (advanced)
}

export interface DailyTaskStep {
  stepNumber: number;
  title: { en: string; ta: string; hi: string };
  instruction: { en: string; ta: string; hi: string };
  emoji: string;
  tip: { en: string; ta: string; hi: string };
}

export interface DailyTaskItem {
  id: string;
  category: 'self_care' | 'eating' | 'toilet' | 'hygiene' | 'manners';
  title: { en: string; ta: string; hi: string };
  description: { en: string; ta: string; hi: string };
  iconEmoji: string;
  importance: { en: string; ta: string; hi: string };
  steps: DailyTaskStep[];
  interactivePractice: {
    question: { en: string; ta: string; hi: string };
    choices: {
      id: string;
      text: { en: string; ta: string; hi: string };
      emoji: string;
      isCorrect: boolean;
      feedback: { en: string; ta: string; hi: string };
    }[];
  };
}

export interface DoDontSlide {
  slideNumber: number;
  type: 'do' | 'dont' | 'compare';
  title: { en: string; ta: string; hi: string };
  shortRule: { en: string; ta: string; hi: string };
  visualCue: string;
  badgeText: { en: string; ta: string; hi: string };
  badgeColor: string;
  illustrationKey: string;
  audioText: { en: string; ta: string; hi: string };
}

export interface DoDontItem {
  id: string;
  levelNumber: number;
  title: { en: string; ta: string; hi: string };
  subtitle: { en: string; ta: string; hi: string };
  category: 'personal_space' | 'classroom_school' | 'mealtime_etiquette' | 'emotional_calm' | 'social_sharing' | 'road_public_safety' | 'safety_touch';
  iconEmoji: string;
  themeColor: string;
  isHighPrioritySafety?: boolean;
  slides: DoDontSlide[];
  doAction: {
    title: { en: string; ta: string; hi: string };
    description: { en: string; ta: string; hi: string };
    emoji: string;
  };
  dontAction: {
    title: { en: string; ta: string; hi: string };
    description: { en: string; ta: string; hi: string };
    emoji: string;
  };
  parentAlertTip: { en: string; ta: string; hi: string };
  interactiveCheck: {
    scenario: { en: string; ta: string; hi: string };
    choices: {
      id: string;
      text: { en: string; ta: string; hi: string };
      emoji: string;
      isCorrect: boolean;
      feedback: { en: string; ta: string; hi: string };
    }[];
    correctActionText?: { en: string; ta: string; hi: string };
    incorrectActionText?: { en: string; ta: string; hi: string };
  };
}

// ----------------------------------------------------
// 10-15 VISUAL STORYTELLING TYPES (Duolingo Style)
// ----------------------------------------------------
export interface StoryScene {
  sceneNumber: number;
  title: { en: string; ta: string; hi: string };
  narration: { en: string; ta: string; hi: string };
  characterSpeech: { en: string; ta: string; hi: string };
  visualEmoji: string;
  sceneBgColor: string;
  visualTags: string[];
  actionPrompt: { en: string; ta: string; hi: string };
}

export interface StoryItem {
  id: string;
  storyNumber: number;
  title: { en: string; ta: string; hi: string };
  summary: { en: string; ta: string; hi: string };
  moralLesson: { en: string; ta: string; hi: string };
  coverEmoji: string;
  themeColor: string;
  characterBuddyId: string;
  scenes: StoryScene[];
  interactiveQuestion: {
    question: { en: string; ta: string; hi: string };
    choices: {
      id: string;
      text: { en: string; ta: string; hi: string };
      emoji: string;
      isCorrect: boolean;
      feedback: { en: string; ta: string; hi: string };
    }[];
  };
}

// ----------------------------------------------------
// FUN AND LEARN (Visual Image to Name Conversion)
// ----------------------------------------------------
export type FunLearnCategory = 'objects' | 'animals' | 'emotions' | 'fruits_veggies' | 'vehicles' | 'actions';

export interface VisualVocabCard {
  id: string;
  category: FunLearnCategory;
  imageEmoji: string;
  name: { en: string; ta: string; hi: string };
  phoneticOrSound: { en: string; ta: string; hi: string };
  realWorldContext: { en: string; ta: string; hi: string };
  color: string;
}

export interface VisualMatchQuestion {
  id: string;
  targetCard: VisualVocabCard;
  options: {
    name: { en: string; ta: string; hi: string };
    emoji: string;
    isCorrect: boolean;
  }[];
}

export interface PracticeSessionRecord {
  id: string;
  timestamp: number;
  scenarioId: string;
  skillId: SkillCategory;
  skillTitle: string;
  contextId: ContextEnvironment;
  contextTitle: string;
  supportLevel: SupportLevel;
  attempts: number;
  firstTryCorrect: boolean;
  hintUsed: boolean;
  selectedChoiceId: string;
  dateStr: string;
}

export interface CaregiverSettings {
  speechRate: number; // 0.75 to 1.1
  speechPitch: number;
  soundEffectsEnabled: boolean;
  fontSize: 'normal' | 'large' | 'extra-large';
  lockedLevel: SupportLevel | 'adaptive';
  childName: string;
  parentPhone?: string;
  parentName?: string;
  emergencyAddress?: string;
  highContrastMode: boolean;
  autoReadAloud: boolean;
  gentleCelebrations: boolean;
  difficultyAutoIncrease: boolean; // Auto-step difficulty on correct answers
  selectedBuddyId: string;
  language: AppLanguage;
  screenTimeLimitMinutes: number; // Default: 45 minutes
}

export interface SkillMasteryStat {
  skillId: SkillCategory;
  skillTitle: string;
  icon: string;
  totalAttempts: number;
  correctCount: number;
  accuracy: number;
  contextBreakdown: Record<ContextEnvironment, { attempts: number; correct: number; accuracy: number }>;
  hintsUsedCount: number;
  currentSuggestedLevel: SupportLevel;
}

export interface DayProgress {
  date: string;
  dayLabel: string;
  totalAttempts: number;
  correctCount: number;
  accuracy: number;
  hintsUsed: number;
  avgLevel: number;
  status: 'improved' | 'steady' | 'degraded';
  dominantSkill: string;
}

export interface NutritionCategory {
  id: string;
  title: string;
  icon: string;
  purpose: string;
  importanceForASD: string;
  recommendedFoods: {
    name: string;
    emoji: string;
    nutrient: string;
    sensoryTip: string;
    servingIdea: string;
  }[];
  foodsToLimit: {
    name: string;
    reason: string;
  }[];
}
