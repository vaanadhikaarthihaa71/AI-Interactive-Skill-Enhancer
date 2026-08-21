import { AppLanguage } from '../types';

export interface Translations {
  appName: string;
  appTagline: string;
  choosePortal: string;
  portalSubtitle: string;
  childPortalTitle: string;
  childPortalSubtitle: string;
  childPortalDesc: string;
  parentPortalTitle: string;
  parentPortalSubtitle: string;
  parentPortalDesc: string;
  enterChild: string;
  enterParent: string;
  switchPortal: string;
  changeBuddy: string;
  pickBuddyTitle: string;
  pickBuddySubtitle: string;
  categories: {
    aiBuddy: string;
    aiBuddyDesc: string;
    environment: string;
    environmentDesc: string;
    dailyTasks: string;
    dailyTasksDesc: string;
    dosAndDonts: string;
    dosAndDontsDesc: string;
    bodySafety: string;
    bodySafetyDesc: string;
    storytelling: string;
    storytellingDesc: string;
    funAndLearn: string;
    funAndLearnDesc: string;
    drawingPuzzles: string;
    drawingPuzzlesDesc: string;
    exploreWorld: string;
    exploreWorldDesc: string;
    jobAssistant: string;
    jobAssistantDesc: string;
    emergency: string;
    emergencyDesc: string;
  };
  levels: {
    l1: string;
    l2: string;
    l3: string;
    l1Short: string;
    l2Short: string;
    l3Short: string;
  };
  actions: {
    listen: string;
    next: string;
    hint: string;
    tryAgain: string;
    stepUp: string;
    back: string;
    hearVoice: string;
    close: string;
    stars: string;
    continue: string;
    replay: string;
    startStory: string;
  };
  emergency: {
    triggerBtn: string;
    activeTitle: string;
    sirenPlaying: string;
    soundAlarm: string;
    stopAlarm: string;
    voiceBroadcast: string;
    spokenHelpMessage: string;
    instructionsForNearby: string;
    step1: string;
    step2: string;
    step3: string;
    contactCaregiver: string;
    callParent: string;
    childDetails: string;
    dismiss: string;
  };
  dailyTasksUI: {
    stepByStep: string;
    practiceQuestion: string;
    celebration: string;
    tryStep: string;
    mastered: string;
    slideDeckMode: string;
    overviewMode: string;
    swipeUpForNext: string;
    swipeDownForPrev: string;
    stepOfTotal: string;
    listenStep: string;
    visualActionGuide: string;
    calmTip: string;
    takeStarQuiz: string;
    firstSlide: string;
    previousSlide: string;
    nextSlide: string;
  };
  dosAndDontsUI: {
    levelBadge: string;
    levelProgress: string;
    slideOfTotal: string;
    swipeNextPrompt: string;
    nextSlideBtn: string;
    prevSlideBtn: string;
    doActionBadge: string;
    dontActionBadge: string;
    comparisonBadge: string;
    practiceQuizBadge: string;
    levelCompleteTitle: string;
    levelCompleteDesc: string;
    nextLevelAction: string;
    reviewLevelAction: string;
    allLevelsMastered: string;
    listenSlide: string;
    doHeading: string;
    dontHeading: string;
    whyMatters: string;
    parentAlert: string;
    practiceSafety: string;
    ruleLearned: string;
  };
  storytellingUI: {
    title: string;
    subtitle: string;
    duolingoTree: string;
    sceneLabel: string;
    characterSpeaking: string;
    moralLesson: string;
    reflectionQuestion: string;
    storyComplete: string;
    nextScene: string;
    previousScene: string;
    selectStory: string;
  };
  funLearnUI: {
    title: string;
    subtitle: string;
    convertVisualToName: string;
    seeAndSay: string;
    matchGame: string;
    tapToHearName: string;
    whichNameMatches: string;
    greatJob: string;
    categoryFilter: string;
    phoneticSound: string;
  };
  drawingPuzzlesUI: {
    title: string;
    subtitle: string;
    tabWhiteboard: string;
    tabStencils: string;
    tabDragDrop: string;
    tabLogicPuzzles: string;
    toolsHeading: string;
    crayonsAndColors: string;
    brushSize: string;
    eraser: string;
    clearCanvas: string;
    saveDrawing: string;
    undo: string;
    shapesHeading: string;
    addCircle: string;
    addSquare: string;
    addTriangle: string;
    addStar: string;
    stampsHeading: string;
    selectStencil: string;
    tapToColor: string;
    castleRoofPrompt: string;
    flowerGardenPrompt: string;
    dragDropPrompt: string;
    resetPuzzle: string;
    puzzleSolved: string;
    tutorGuide: string;
    tutorVisualHint: string;
    patternPrompt: string;
    sortingPrompt: string;
    shadowPrompt: string;
    sequencePrompt: string;
    wellDoneStar: string;
  };
  screenTimeUI: {
    eyeCareBadge: string;
    minutesLeft: string;
    timeUpTitle: string;
    timeUpMessage: string;
    takeBreakTip: string;
    calmEyeExercise: string;
    parentUnlock: string;
    continuePlaying: string;
    screenLimitAlert: string;
  };
  onboardingUI: {
    selectBuddyTitle: string;
    selectBuddySubtitle: string;
    meetGuideTitle: string;
    meetGuideSubtitle: string;
    subtopicSelectTitle: string;
    subtopicSelectSubtitle: string;
    startAdventure: string;
    talkToAiBuddy: string;
    howToPlay: string;
    changeBuddyLater: string;
  };
  aiBuddyChatUI: {
    title: string;
    subtitle: string;
    askPlaceholder: string;
    send: string;
    calmPrompt: string;
    guidePrompt: string;
    menuPrompt: string;
    jokePrompt: string;
    storyPrompt: string;
    jumpToCategory: string;
    parentNote: string;
    speakingNow: string;
    breatheWithMe: string;
  };
  aiBuddyVoiceUI: {
    title: string;
    subtitle: string;
    mentorName: string;
    tapToSpeak: string;
    listening: string;
    processing: string;
    speaking: string;
    replayAudio: string;
    startOver: string;
    soundOn: string;
    soundOff: string;
    encouragingNote: string;
    micPermissionTip: string;
    speechNotSupportedTip: string;
    exampleGreeting: string;
    trySayingPrompt: string;
    restartBtn: string;
  };
  exploreWorldUI: {
    title: string;
    subtitle: string;
    selectDistrictPrompt: string;
    allDistricts: string;
    filterZone: string;
    searchPlaceholder: string;
    uniquenessTitle: string;
    templeMonument: string;
    craftIndustry: string;
    famousFood: string;
    natureSpecial: string;
    storyTab: string;
    quizTab: string;
    uniquenessTab: string;
    storyTitle: string;
    storyNarration: string;
    listenStory: string;
    quizTitle: string;
    quizSubtitle: string;
    correctAnswer: string;
    tryAgainQuiz: string;
    allQuizzesPassed: string;
    districtScore: string;
    learnAnotherDistrict: string;
    tutorGuide: string;
  };
  jobAssistantUI: {
    title: string;
    subtitle: string;
    selectJobPrompt: string;
    allJobs: string;
    filterCategory: string;
    searchPlaceholder: string;
    strengthsBadge: string;
    sensoryEnvironmentBadge: string;
    noiseLevelLabel: string;
    motionPaceLabel: string;
    tactileTypeLabel: string;
    skillsTab: string;
    skillsTabSubtitle: string;
    skillsMasteredCount: string;
    masterSkillAction: string;
    skillMasteredStatus: string;
    viewVisualSkills: string;
    videoTutorialTab: string;
    materialsTab: string;
    guidelinesTab: string;
    etiquetteTab: string;
    strugglesTab: string;
    readinessQuizTab: string;
    videoPlayerTitle: string;
    chaptersHeading: string;
    playVideo: string;
    pauseVideo: string;
    replayChapter: string;
    keyLearningLabel: string;
    proTipLabel: string;
    instructorBadge: string;
    materialsNeededTitle: string;
    safetyFirstNote: string;
    etiquetteTitle: string;
    doGoodHabit: string;
    avoidHabit: string;
    overcomingStrugglesTitle: string;
    struggleStepsHeading: string;
    calmAffirmation: string;
    readinessQuizTitle: string;
    readinessQuizSubtitle: string;
    proCheck: string;
    listenGuideline: string;
    earnArtisanStar: string;
    allJobsPracticed: string;
    masteredBadge: string;
    practiceNow: string;
    tutorGuide: string;
  };
  bodySafetyUI: {
    title: string;
    subtitle: string;
    level1Title: string;
    level1Desc: string;
    level2Title: string;
    level2Desc: string;
    level3Title: string;
    level3Desc: string;
    level4Title: string;
    level4Desc: string;
    level5Title: string;
    level5Desc: string;
    courageMeter: string;
    speakPhrasePrompt: string;
    voiceRecognized: string;
    tryVoiceAgain: string;
    levelCompleted: string;
    safetyCertificate: string;
    certificateSubtitle: string;
    playLevel: string;
    backToMap: string;
    nextLevel: string;
    safeChoice: string;
    unsafeChoice: string;
    bubbleShieldGame: string;
    bubbleShieldDesc: string;
    trustedAdultsHeading: string;
    trustedAdultsDesc: string;
    fourStepInfographic: string;
    predefinedObjectives: string;
    viewCertificate: string;
    startAdventure: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, Translations> = {
  en: {
    appName: "Interactive Skills Enhancer (ISE)",
    appTagline: "Sensory-Friendly ASD & ID Skills Practice",
    choosePortal: "Choose Your Portal",
    portalSubtitle: "Please select who is using the application today.",
    childPortalTitle: "Child Portal",
    childPortalSubtitle: "Guided by 10 Cartoon Companions",
    childPortalDesc: "Explore 6 fun skill categories: Environments, Daily Living Tasks, Do's & Don'ts, Visual Storytelling, Fun & Learn, and Safety Emergency Alarm.",
    parentPortalTitle: "Parent & Therapist Portal",
    parentPortalSubtitle: "Analytics, Techniques & Nutrition",
    parentPortalDesc: "Track 7-day skill trajectories, export behavior strategies, and explore gut-brain nutrition plans.",
    enterChild: "Enter Child Portal",
    enterParent: "Enter Caregiver Portal",
    switchPortal: "Switch Portal",
    changeBuddy: "Change Buddy",
    pickBuddyTitle: "Pick Your Practice Buddy",
    pickBuddySubtitle: "Choose from 10 friendly cartoon companions to guide your adventures!",
    categories: {
      aiBuddy: "AI Buddy",
      aiBuddyDesc: "Real-world natural voice conversation with friendly AI mentor",
      environment: "Environments",
      environmentDesc: "Explore places & adaptive settings",
      dailyTasks: "Daily Living Tasks",
      dailyTasksDesc: "Potty training, eating with cutlery & self-care",
      dosAndDonts: "Do's & Don'ts",
      dosAndDontsDesc: "Safe touch, boundaries & social rules",
      bodySafety: "Body Safety & Boundaries Game",
      bodySafetyDesc: "5-Level interactive safety adventure with voice courage & boundaries",
      storytelling: "Visual Storytelling",
      storytellingDesc: "12 interactive Duolingo-style illustrated stories",
      funAndLearn: "Fun & Learn",
      funAndLearnDesc: "Convert visual images directly into words & names",
      drawingPuzzles: "Drawing & Puzzles",
      drawingPuzzlesDesc: "Interactive whiteboard, stencil coloring, shape builder & logic puzzles",
      exploreWorld: "Explore World",
      exploreWorldDesc: "Discover Tamil Nadu districts, unique heritage, stories & fun quizzes",
      jobAssistant: "Job Assistant",
      jobAssistantDesc: "Vocational skills, step-by-step video tutorials, materials checklist & professional etiquette",
      emergency: "Emergency SOS",
      emergencyDesc: "Loud siren alarm for autism child safety",
    },
    levels: {
      l1: "Level 1: Supported 💡",
      l2: "Level 2: Guided 🔍",
      l3: "Level 3: Independent 🌟",
      l1Short: "L1: Supported",
      l2Short: "L2: Guided",
      l3Short: "L3: Independent",
    },
    actions: {
      listen: "Listen Aloud",
      next: "Next Practice",
      hint: "Need a Hint?",
      tryAgain: "Let's Think Together",
      stepUp: "Level Up!",
      back: "Go Back",
      hearVoice: "Hear Voice",
      close: "Close",
      stars: "Stars",
      continue: "Continue",
      replay: "Replay Audio",
      startStory: "Start Story",
    },
    emergency: {
      triggerBtn: "EMERGENCY ALARM",
      activeTitle: "EMERGENCY ASSISTANCE ACTIVE",
      sirenPlaying: "Siren is sounding to alert nearby helpers",
      soundAlarm: "Start Siren Alarm 🚨",
      stopAlarm: "Stop Siren Alarm 🛑",
      voiceBroadcast: "Broadcast Voice Alert 🔊",
      spokenHelpMessage: "Help! I am a child with autism. I need assistance. Please contact my parents immediately.",
      instructionsForNearby: "Instructions for Nearby People & Helpers:",
      step1: "1. Speak gently in a calm, soothing voice. Avoid shouting.",
      step2: "2. Do not hold tightly or crowd. Give sensory comfort and personal space.",
      step3: "3. Contact the parent/caregiver immediately using the phone number below.",
      contactCaregiver: "Parent / Caregiver Emergency Contact",
      callParent: "Call Parent / Guardian",
      childDetails: "Child Identity & Safety Info",
      dismiss: "I Am Safe Now (Close Alarm)",
    },
    dailyTasksUI: {
      stepByStep: "Step-by-Step Guide",
      practiceQuestion: "Practice Question",
      celebration: "You mastered this step!",
      tryStep: "Let's review this step together.",
      mastered: "Daily Task Mastered! 🌟",
      slideDeckMode: "Slide Mode (One-by-One)",
      overviewMode: "All Steps Overview",
      swipeUpForNext: "Swipe Up / Click Next for Next Step",
      swipeDownForPrev: "Swipe Down / Click Previous",
      stepOfTotal: "Step {current} of {total}",
      listenStep: "Listen to Step 🔊",
      visualActionGuide: "Visual Picture Guide",
      calmTip: "Calming Tip for You",
      takeStarQuiz: "Take Star Quiz ⭐",
      firstSlide: "Start from Step 1",
      previousSlide: "Previous Step ⬆️",
      nextSlide: "Next Step ⬇️",
    },
    dosAndDontsUI: {
      levelBadge: "Level {level}",
      levelProgress: "Level {current} of {total}",
      slideOfTotal: "Slide {current} of {total}",
      swipeNextPrompt: "Swipe Up / Click Next for Next Slide ⬇️",
      nextSlideBtn: "Next Slide ⬇️",
      prevSlideBtn: "Previous Slide ⬆️",
      doActionBadge: "WHAT TO DO ✅",
      dontActionBadge: "WHAT NOT TO DO 🛑",
      comparisonBadge: "COMPARE & REMEMBER 💡",
      practiceQuizBadge: "PRACTICE QUIZ ⭐",
      levelCompleteTitle: "Level {level} Mastered! 🌟",
      levelCompleteDesc: "Awesome job! You learned the safe and respectful behaviors for this level.",
      nextLevelAction: "Proceed to Next Level 🚀",
      reviewLevelAction: "Review Slides Again 🔄",
      allLevelsMastered: "Amazing! You completed all behavior levels! 🏆",
      listenSlide: "Listen to Rule 🔊",
      doHeading: "WHAT TO DO (Safe & Good)",
      dontHeading: "WHAT NOT TO DO (Avoid / Unsafe)",
      whyMatters: "Why This Rule Is Important:",
      parentAlert: "Important Caregiver Rule:",
      practiceSafety: "Interactive Safety Check",
      ruleLearned: "Safety Rule Mastered! 🛡️",
    },
    storytellingUI: {
      title: "Visual Stories for Real Life",
      subtitle: "Learn emotional regulation, sharing, and calm habits through character-guided picture stories!",
      duolingoTree: "Story Progress Quest",
      sceneLabel: "Scene",
      characterSpeaking: "is speaking:",
      moralLesson: "Real-Life Learning Takeaway:",
      reflectionQuestion: "Story Reflection Question",
      storyComplete: "Story Completed! You earned 2 Star Tokens! ⭐⭐",
      nextScene: "Next Scene ➡️",
      previousScene: "⬅️ Previous",
      selectStory: "Choose a Story to Begin",
    },
    funLearnUI: {
      title: "Fun & Learn: Visual to Words",
      subtitle: "Autistic minds learn best with clear pictures. Tap any image to see, hear, and master its name!",
      convertVisualToName: "Visual-to-Name Matcher",
      seeAndSay: "See, Hear & Say Flashcards",
      matchGame: "Picture & Name Quiz",
      tapToHearName: "Tap any picture to hear its correct name spoken clearly",
      whichNameMatches: "Which name matches this picture?",
      greatJob: "Spot on! That picture matches perfectly!",
      categoryFilter: "Explore Categories",
      phoneticSound: "Clear Speech Sound:",
    },
    drawingPuzzlesUI: {
      title: "Drawing, Coloring & Logic Puzzles",
      subtitle: "Sensory whiteboard canvas, tap-to-color stencils, drag-and-drop shape castle builder & logic brain puzzles!",
      tabWhiteboard: "🎨 Magic Whiteboard",
      tabStencils: "🖍️ Picture Coloring",
      tabDragDrop: "🏰 Shape Castle Builder",
      tabLogicPuzzles: "🧠 Logic & Brain Puzzles",
      toolsHeading: "Sensory Art Tools",
      crayonsAndColors: "Crayons & Colors",
      brushSize: "Brush Size",
      eraser: "Eraser",
      clearCanvas: "Clear Canvas",
      saveDrawing: "Save Masterpiece 🌟",
      undo: "Undo",
      shapesHeading: "Pop Shapes on Canvas",
      addCircle: "Circle 🟡",
      addSquare: "Square 🟦",
      addTriangle: "Triangle 🔺",
      addStar: "Star ⭐",
      stampsHeading: "Cute Stickers & Stamps",
      selectStencil: "Pick a Picture Stencil to Color",
      tapToColor: "Select a color below and tap any section to pop bright colors!",
      castleRoofPrompt: "Pop the roof with a bright crayon and add windows!",
      flowerGardenPrompt: "Color the petals and gentle green leaves!",
      dragDropPrompt: "Drag each puzzle piece to its matching outline!",
      resetPuzzle: "Try Again",
      puzzleSolved: "Hooray! Puzzle Solved! You earned 10 Stars! ⭐",
      tutorGuide: "AI Tutor Companion",
      tutorVisualHint: "Visual Aid & Tutor Guidance",
      patternPrompt: "What comes next in this pattern?",
      sortingPrompt: "Sort each item into its matching color bin!",
      shadowPrompt: "Match each cute animal with its dark shadow silhouette!",
      sequencePrompt: "Put the steps in correct natural order!",
      wellDoneStar: "Sensory Star Awarded!",
    },
    screenTimeUI: {
      eyeCareBadge: "Eye Health Timer (45m Limit)",
      minutesLeft: "min eye time left",
      timeUpTitle: "45-Minute Eye Rest Break 👁️✨",
      timeUpMessage: "Great job practicing! To prevent eye strain and sensory fatigue, let's take a calm rest from the screen.",
      takeBreakTip: "Look at a tree outside, close your eyes gently, or drink a cup of fresh water.",
      calmEyeExercise: "Breathe in slowly... Blink gently 5 times...",
      parentUnlock: "Parent / Caregiver Passcode",
      continuePlaying: "Add 15 Minutes (Caregiver)",
      screenLimitAlert: "Screen Time Guard Active",
    },
    onboardingUI: {
      selectBuddyTitle: "Who is your favorite cartoon buddy today?",
      selectBuddySubtitle: "Tap your best friend to become your AI guide & loving companion!",
      meetGuideTitle: "Meet Your AI Guide & Parent Mentor!",
      meetGuideSubtitle: "I am here to guide you, protect you, and have fun together step-by-step!",
      subtopicSelectTitle: "Which adventure would you like to explore today?",
      subtopicSelectSubtitle: "Choose any subtopic below to begin our fun practice!",
      startAdventure: "Start Adventure 🚀",
      talkToAiBuddy: "Chat with AI Buddy 💬",
      howToPlay: "Game & Practice Guide 🎮",
      changeBuddyLater: "You can change your buddy or open this guide anytime from the top bar!",
    },
    aiBuddyChatUI: {
      title: "AI Character Buddy & Guide",
      subtitle: "Your caring parental mentor is here to help you shine!",
      askPlaceholder: "Type a message or tap a quick question...",
      send: "Send",
      calmPrompt: "🎈 I feel overwhelmed / Calm breath",
      guidePrompt: "🧭 Guide me what to do next",
      menuPrompt: "🗺️ Explain all subtopics",
      jokePrompt: "😄 Tell me a happy joke",
      storyPrompt: "📖 Tell me a short story",
      jumpToCategory: "Jump into this activity! 🚀",
      parentNote: "Parent & Therapist Safe Mode: All AI responses are sensory-safe, calm, and positive.",
      speakingNow: "Speaking aloud...",
      breatheWithMe: "Balloon Breathing Exercise",
    },
    aiBuddyVoiceUI: {
      title: "AI Buddy",
      subtitle: "Everyday conversation with your friendly mentor",
      mentorName: "Maya",
      tapToSpeak: "Tap to Speak",
      listening: "Listening...",
      processing: "Thinking...",
      speaking: "Speaking...",
      replayAudio: "Hear Again",
      startOver: "New Conversation",
      soundOn: "Sound On",
      soundOff: "Muted",
      encouragingNote: "Speak whenever you are ready. Maya loves chatting with you!",
      micPermissionTip: "Please allow microphone access to talk with Maya.",
      speechNotSupportedTip: "Microphone recognition is not supported in this browser. Try Chrome or Edge.",
      exampleGreeting: "Hi! How are you today? 😊",
      trySayingPrompt: "Try saying:",
      restartBtn: "Start Fresh 🔄",
    },
    exploreWorldUI: {
      title: "Explore Tamil Nadu Districts 🗺️",
      subtitle: "Discover the glorious heritage, temples, crafts, foods, stories & interactive quizzes of every district!",
      selectDistrictPrompt: "Select a district to uncover its special uniqueness:",
      allDistricts: "All Districts",
      filterZone: "Filter Zone",
      searchPlaceholder: "Search district by name (e.g. Kanchipuram, Madurai)...",
      uniquenessTitle: "District Highlights & Heritage",
      templeMonument: "Temples & Architecture",
      craftIndustry: "Famous Crafts & Industry",
      famousFood: "Iconic Traditional Foods",
      natureSpecial: "Nature, Wonders & Wildlife",
      storyTab: "Illustrated Story 📖",
      quizTab: "Fun District Quiz 🎯",
      uniquenessTab: "Uniqueness & Highlights 🌟",
      storyTitle: "The Magical Story of",
      storyNarration: "Story Narration & Visual Description",
      listenStory: "Listen Aloud (Speech)",
      quizTitle: "District Knowledge Quiz",
      quizSubtitle: "Test what you discovered and collect shiny gold stars!",
      correctAnswer: "Spot On! Fantastic Answer! ⭐",
      tryAgainQuiz: "Let's think together and choose again!",
      allQuizzesPassed: "Superstar Explorer! You mastered this district! 🏆",
      districtScore: "District Quiz Score",
      learnAnotherDistrict: "Explore Another District 🗺️",
      tutorGuide: "AI Explorer Mentor",
    },
    jobAssistantUI: {
      title: "Artisan & Vocational Job Assistant 💼🎨",
      subtitle: "Empower autistic artisans and learners to master real-world jobs with step-by-step video chapters, tool checklists, professional etiquette & struggle-coping guides!",
      selectJobPrompt: "Select a job role to start your professional mastery journey:",
      allJobs: "All Job Tracks",
      filterCategory: "Filter by Field",
      searchPlaceholder: "Search job role or craft (e.g. Block Printing, Candle, Nursery, Bakery)...",
      strengthsBadge: "Neurodivergent Strengths",
      sensoryEnvironmentBadge: "Sensory Environment Profile",
      noiseLevelLabel: "Noise Level",
      motionPaceLabel: "Pace & Rhythm",
      tactileTypeLabel: "Tactile Materials",
      skillsTab: "Skills Required 🖼️",
      skillsTabSubtitle: "Visual-first practical competencies & master craft techniques with sensory tips",
      skillsMasteredCount: "Skills Mastered",
      masterSkillAction: "Mark Skill Mastered",
      skillMasteredStatus: "Mastered ⭐",
      viewVisualSkills: "Visual Skills 🖼️",
      videoTutorialTab: "Video Tutorial 🎬",
      materialsTab: "Required Materials 🧰",
      guidelinesTab: "Step Guidelines 📋",
      etiquetteTab: "Workplace Etiquette 👔",
      strugglesTab: "Overcoming Struggles 🛡️",
      readinessQuizTab: "Readiness Quiz 🎯",
      videoPlayerTitle: "Interactive Training Video Studio",
      chaptersHeading: "Video Chapters & Learning Modules",
      playVideo: "Play Chapter Video",
      pauseVideo: "Pause Video",
      replayChapter: "Replay Chapter ↺",
      keyLearningLabel: "Key Learning Takeaway",
      proTipLabel: "Master Artisan Professional Tip",
      instructorBadge: "Lead Artisan Mentor",
      materialsNeededTitle: "Required Materials & Equipment Checklist",
      safetyFirstNote: "Safety & Care Protocol",
      etiquetteTitle: "Professional Workplace Etiquette & Communication",
      doGoodHabit: "Professional Best Practice (Do)",
      avoidHabit: "What to Avoid (Don't)",
      overcomingStrugglesTitle: "Overcoming Struggles & Sensory Regulation at Work",
      struggleStepsHeading: "Calm Step-by-Step Recovery",
      calmAffirmation: "Artisan Confidence Affirmation",
      readinessQuizTitle: "Job Readiness & Safety Check",
      readinessQuizSubtitle: "Verify your practical understanding and collect artisan gold stars!",
      proCheck: "Professional Quality Check",
      listenGuideline: "Listen Aloud",
      earnArtisanStar: "Collect Artisan Star ⭐",
      allJobsPracticed: "Superstar Artisan! You mastered all readiness checks for this job role! 🏆",
      masteredBadge: "Job Ready Artisan ✨",
      practiceNow: "Start Job Training 🚀",
      tutorGuide: "AI Vocational Career Coach",
    },
    bodySafetyUI: {
      title: "Body Safety & Personal Boundaries Game",
      subtitle: "5-Level Interactive Adventure: Learn Boundaries, Say No with Courage & Stay Safe",
      level1Title: "Level 1 — My Body Belongs to Me",
      level1Desc: "Learn that your body belongs to you, personal space bubbles, and the swimsuit rule.",
      level2Title: "Level 2 — Safe & Unsafe Situations",
      level2Desc: "Practice recognizing simple fictional situations and choosing a safe response.",
      level3Title: "Level 3 — Saying No",
      level3Desc: "Practice speaking up with courage: “No.” “Please stop.” “I don’t like that.”",
      level4Title: "Level 4 — Move Away & Get Help",
      level4Desc: "Master the 4-step safety rule: Recognize → Say No → Move Away → Tell a Trusted Adult.",
      level5Title: "Level 5 — Final Safety Challenge",
      level5Desc: "Answer age-appropriate fictional scenarios evaluated on predefined learning objectives.",
      courageMeter: "Courage Voice Gauge",
      speakPhrasePrompt: "Tap the mic or sound button to practice saying it loud & brave!",
      voiceRecognized: "Brave voice detected! You spoke with wonderful courage! 🌟",
      tryVoiceAgain: "Good effort! Try pressing the mic and saying the words clearly.",
      levelCompleted: "Level Passed! Star Badge Earned! ⭐",
      safetyCertificate: "Official Certified Body Safety Champion",
      certificateSubtitle: "Awarded for mastering personal body ownership, courage refusal, and the 4-step safety action rule.",
      playLevel: "Play Level",
      backToMap: "Level Map 🗺️",
      nextLevel: "Next Level 🚀",
      safeChoice: "Safe & Respectful 🟢",
      unsafeChoice: "Unsafe / Forbidden 🔴",
      bubbleShieldGame: "Boundary Bubble Shield Mini-Game",
      bubbleShieldDesc: "Keep your personal boundary bubble bright by popping away bad secrets and unwanted touches!",
      trustedAdultsHeading: "My Trusted Adults Circle 👨‍👩‍👧",
      trustedAdultsDesc: "These caring protectors will always listen and help. There are NO bad secrets!",
      fourStepInfographic: "The 4-Step Safety Action Rule",
      predefinedObjectives: "Predefined Learning Objectives Checklist",
      viewCertificate: "View Safety Champion Certificate 🎓",
      startAdventure: "Start Safety Quest 🛡️",
    },
  },

  ta: {
    appName: "இன்டராக்டிவ் திறன் மேம்பாட்டாளர் (ISE)",
    appTagline: "ஆட்டிசம் குழந்தைகளுக்கான அமைதியான கற்றல் செயலி",
    choosePortal: "உங்கள் தளத்தை தேர்வு செய்யவும்",
    portalSubtitle: "இன்று செயலியை யார் பயன்படுத்துகிறார்கள் என்பதை தேர்ந்தெடுக்கவும்.",
    childPortalTitle: "குழந்தைகள் தளம்",
    childPortalSubtitle: "10 கார்ட்டூன் நண்பர்களுடன் வழிகாட்டல்",
    childPortalDesc: "சுற்றுச்சூழல், தினசரி பணிகள், செய்ய & செய்யக்கூடாதவை, சித்திரக் கதைகள், விளையாடி கற்போம் மற்றும் அவசர அலாரம் ஆகிய 6 பிரிவுகளை அணுகவும்.",
    parentPortalTitle: "பெற்றோர் & மருத்துவர் தளம்",
    parentPortalSubtitle: "முன்னேற்ற வரைபடம் & ஊட்டச்சத்து வழிகாட்டி",
    parentPortalDesc: "7-நாள் பயிற்சி முன்னேற்றத்தை காணவும், பயனுள்ள உத்திகளை பகிரவும், மற்றும் ஆட்டிச ஊட்டச்சத்து வழிகாட்டலை பெறவும்.",
    enterChild: "குழந்தைகள் தளத்திற்குள் நுழையவும்",
    enterParent: "பெற்றோர் தளத்திற்குள் நுழையவும்",
    switchPortal: "தளத்தை மாற்றுக",
    changeBuddy: "நண்பரை மாற்று",
    pickBuddyTitle: "உங்கள் கார்ட்டூன் நண்பரை தேர்வு செய்யுங்கள்",
    pickBuddySubtitle: "உங்களுக்கு வழிகாட்ட 10 அன்பான கார்ட்டூன் தோழர்களில் ஒருவரை தேர்வு செய்யுங்கள்!",
    categories: {
      aiBuddy: "AI தோழி (AI Buddy)",
      aiBuddyDesc: "இயற்கையான குரல் உரையாடல் அனுபவம்",
      environment: "சுற்றுச்சூழல்",
      environmentDesc: "இடங்கள் மற்றும் சமூக சூழ்நிலைகள்",
      dailyTasks: "தினசரி பணிகள்",
      dailyTasksDesc: "டாய்லெட் பயிற்சி, ஸ்பூன்/ஃபோர்க் உணவு & சுய பராமரிப்பு",
      dosAndDonts: "செய்ய & செய்யக்கூடாதவை",
      dosAndDontsDesc: "பாதுகாப்பான தொடுதல், எல்லைகள் & பாதுகாப்பு",
      bodySafety: "உடல் பாதுகாப்பு & எல்லைகள் விளையாட்டு",
      bodySafetyDesc: "5-நிலை உடல் பாதுகாப்பு, குரல் பயிற்சி மற்றும் விழிப்புணர்வு விளையாட்டு",
      storytelling: "சித்திரக் கதைகள்",
      storytellingDesc: "கார்ட்டூன் நண்பர்கள் பேசும் 12 சித்திரக் கதைகள்",
      funAndLearn: "விளையாடி கற்போம்",
      funAndLearnDesc: "படங்களை பார்த்து பெயர்களை நேரடியாக கற்றல்",
      drawingPuzzles: "ஓவியம் & புதிர்கள்",
      drawingPuzzlesDesc: "மேஜிக் வைட்போர்டு, வண்ணமயமான உருவங்கள், கோட்டை வடிவங்கள் & லாஜிக் புதிர்கள்",
      exploreWorld: "உலகை அறிவோம் (Explore World)",
      exploreWorldDesc: "தமிழ்நாடு மாவட்டங்களின் தனிச்சிறப்பு, கோவில்கள், கைவினை, கதைகள் & வினாடி வினா",
      jobAssistant: "தொழில் உதவியாளர் (Job Assistant)",
      jobAssistantDesc: "கைவினைஞர்களுக்கான தொழிற்பயிற்சி, வீடியோ அத்தியாயங்கள், உபகரணங்கள் & வழிகாட்டல்",
      emergency: "அவசர அலாரம்",
      emergencyDesc: "ஆட்டிசம் குழந்தைகளுக்கான அவசர சைரன் அலாரம்",
    },
    levels: {
      l1: "நிலை 1: வழிகாட்டல் 💡",
      l2: "நிலை 2: துணை நிலை 🔍",
      l3: "நிலை 3: சுயமாக செய்தல் 🌟",
      l1Short: "நிலை 1",
      l2Short: "நிலை 2",
      l3Short: "நிலை 3",
    },
    actions: {
      listen: "கேட்கவும்",
      next: "அடுத்த பயிற்சி",
      hint: "உதவி குறிப்பு",
      tryAgain: "மீண்டும் சிந்திப்போம்",
      stepUp: "அடுத்த நிலை!",
      back: "பின்செல்க",
      hearVoice: "குரலைக் கேள்",
      close: "மூடு",
      stars: "நட்சத்திரங்கள்",
      continue: "தொடரவும்",
      replay: "மீண்டும் கேள்",
      startStory: "கதையை தொடங்கு",
    },
    emergency: {
      triggerBtn: "அவசர எச்சரிக்கை அலாரம்",
      activeTitle: "அவசர உதவி அலாரம் இயக்கத்தில் உள்ளது",
      sirenPlaying: "அருகில் உள்ளவர்களுக்கு எச்சரிக்கை சைரன் ஒலிக்கிறது",
      soundAlarm: "சைரன் அலாரத்தை இயக்கு 🚨",
      stopAlarm: "சைரன் அலாரத்தை நிறுத்து 🛑",
      voiceBroadcast: "குரல் வழி எச்சரிக்கை 🔊",
      spokenHelpMessage: "உதவி தேவை! நான் ஆட்டிசம் உள்ள குழந்தை. எனக்கு உதவி செய்யுங்கள். தயவுசெய்து என் பெற்றோரை தொடர்பு கொள்ளுங்கள்.",
      instructionsForNearby: "அருகில் உள்ளவர்களுக்கான வழிகாட்டுதல்கள்:",
      step1: "1. அமைதியான மற்றும் கனிவான குரலில் பேசுங்கள். சத்தமாக கத்த வேண்டாம்.",
      step2: "2. இறுக்கமாக பிடிக்க வேண்டாம். அமைதியான சூழலையும் இடைவெளியையும் கொடுங்கள்.",
      step3: "3. கீழே கொடுக்கப்பட்டுள்ள தொலைபேசி எண்ணை அழைத்து உடனே பெற்றோரை தொடர்பு கொள்ளவும்.",
      contactCaregiver: "பெற்றோர் / பாதுகாவலர் அவசர தொடர்பு எண்",
      callParent: "பெற்றோரை அழைக்கவும்",
      childDetails: "குழந்தையின் விபரம் & பாதுகாப்பு குறிப்பு",
      dismiss: "நான் இப்போது பாதுகாப்பாக உள்ளேன் (அலாரத்தை மூடு)",
    },
    dailyTasksUI: {
      stepByStep: "படி படியான வழிகாட்டி",
      practiceQuestion: "பயிற்சி வினா",
      celebration: "நீங்கள் இந்த படியை சிறப்பாக கற்றுக்கொண்டீர்கள்!",
      tryStep: "இந்த படியை நாம் ஒன்றாக மீண்டும் பார்க்கலாம்.",
      mastered: "தினசரி பணி நிறைவு பெற்றது! 🌟",
      slideDeckMode: "ஸ்லைடு முறை (ஒன்றன் பின் ஒன்றாக)",
      overviewMode: "அனைத்து படிகள் பார்வை",
      swipeUpForNext: "அடுத்த படிக்கு மேலே ஸ்வைப் செய்யவும் / அடுத்தது தொடவும்",
      swipeDownForPrev: "முந்தைய படிக்கு கீழே ஸ்வைப் செய்யவும்",
      stepOfTotal: "படி {current} / {total}",
      listenStep: "குரலில் கேட்க 🔊",
      visualActionGuide: "செயல் விளக்க சித்திரம்",
      calmTip: "அமைதிக்கான பயனுள்ள குறிப்பு",
      takeStarQuiz: "நட்சத்திர வினாடி வினா ⭐",
      firstSlide: "படி 1-லிருந்து தொடங்கு",
      previousSlide: "முந்தைய படி ⬆️",
      nextSlide: "அடுத்த படி ⬇️",
    },
    dosAndDontsUI: {
      levelBadge: "நிலை {level}",
      levelProgress: "நிலை {current} / {total}",
      slideOfTotal: "ஸ்லைடு {current} / {total}",
      swipeNextPrompt: "அடுத்த ஸ்லைடுக்கு மேலே ஸ்வைப் செய்யவும் அல்லது அடுத்தது தொடவும் ⬇️",
      nextSlideBtn: "அடுத்த ஸ்லைடு ⬇️",
      prevSlideBtn: "முந்தைய ஸ்லைடு ⬆️",
      doActionBadge: "செய்ய வேண்டியவை ✅",
      dontActionBadge: "செய்யக்கூடாதவை 🛑",
      comparisonBadge: "ஒப்பிட்டு நினைவில் வைக்கவும் 💡",
      practiceQuizBadge: "பயிற்சி வினாடி வினா ⭐",
      levelCompleteTitle: "நிலை {level} நிறைவுற்றது! 🌟",
      levelCompleteDesc: "அற்புதம்! இந்த நிலையின் அனைத்து நற்பண்புகளையும் பாதுகாப்பான விதிகளையும் கற்றுக்கொண்டீர்கள்.",
      nextLevelAction: "அடுத்த நிலைக்கு செல்லவும் 🚀",
      reviewLevelAction: "மீண்டும் ஸ்லைடுகளை பார்க்க 🔄",
      allLevelsMastered: "சிறப்பு! அனைத்து நடத்தை விதிகளையும் வெற்றிகரமாக கற்றுவிட்டீர்கள்! 🏆",
      listenSlide: "விதியை குரலில் கேட்க 🔊",
      doHeading: "செய்ய வேண்டியவை (பாதுகாப்பானது & நற்பண்பு)",
      dontHeading: "செய்யக்கூடாதவை (தவிர்க்க / ஆபத்தானது)",
      whyMatters: "இந்த விதி ஏன் முக்கியமானது:",
      parentAlert: "பெற்றோரிடம் கூற வேண்டிய அவசியமான விதி:",
      practiceSafety: "பாதுகாப்பு பயிற்சி சோதனை",
      ruleLearned: "பாதுகாப்பு விதி வெற்றிகரமாக கற்கப்பட்டது! 🛡️",
    },
    storytellingUI: {
      title: "வாழ்வியல் சித்திரக் கதைகள்",
      subtitle: "கார்ட்டூன் தோழர்களின் எளிய குரல் கதைகள் மூலம் உணர்வுகளையும் நல்ல பழக்கங்களையும் சுலபமாக கற்கலாம்!",
      duolingoTree: "கதை கற்றல் வரைபடம்",
      sceneLabel: "காட்சி",
      characterSpeaking: "பேசுகிறார்:",
      moralLesson: "நிஜ வாழ்க்கைக்கான நற்பண்பு:",
      reflectionQuestion: "கதையின் சிந்தனை வினா",
      storyComplete: "கதை நிறைவடைந்தது! 2 நட்சத்திரங்கள் பெற்றீர்கள்! ⭐⭐",
      nextScene: "அடுத்த காட்சி ➡️",
      previousScene: "⬅️ முந்தைய காட்சி",
      selectStory: "படிக்க ஒரு கதையை தேர்ந்தெடுக்கவும்",
    },
    funLearnUI: {
      title: "விளையாடி கற்போம்: படங்கள் & பெயர்கள்",
      subtitle: "படங்களை நேரடியாக பெயர்களாக மாற்றி, உச்சரிப்பையும் பொருளையும் எளிதாக அறியலாம்!",
      convertVisualToName: "படம் - பெயர் பொருத்தம்",
      seeAndSay: "பார்த்து, கேட்டு, கூறும் அட்டைகள்",
      matchGame: "படம் மற்றும் பெயர் வினாடி வினா",
      tapToHearName: "படத்தைத் தொட்டு அதன் பெயரை தெளிவாக கேளுங்கள்",
      whichNameMatches: "இந்த படத்திற்கு ஏற்ற சரியான பெயர் எது?",
      greatJob: "மிகச் சிறப்பு! நீங்கள் சரியான பெயரை கண்டுபிடித்தீர்கள்!",
      categoryFilter: "பிரிவுகள்",
      phoneticSound: "உச்சரிப்பு ஒலி:",
    },
    drawingPuzzlesUI: {
      title: "வரைதல், வண்ணம் தீட்டுதல் & லாஜிக் புதிர்கள்",
      subtitle: "மேஜிக் வைட்போர்டு, படங்கள் வண்ணம் தீட்டுதல், கோட்டை கட்டும் புதிர் & மூளை சிந்தனை புதிர்கள்!",
      tabWhiteboard: "🎨 மேஜிக் வைட்போர்டு",
      tabStencils: "🖍️ படங்கள் வண்ணம் தீட்டு",
      tabDragDrop: "🏰 வடிவக் கோட்டை புதிர்",
      tabLogicPuzzles: "🧠 லாஜிக் & சிந்தனை புதிர்கள்",
      toolsHeading: "கலை வரைதல் கருவிகள்",
      crayonsAndColors: "கிரேயான்கள் & வண்ணங்கள்",
      brushSize: "தூரிகை அளவு",
      eraser: "அழிப்பான்",
      clearCanvas: "பலகையை துடை",
      saveDrawing: "படத்தை சேமி 🌟",
      undo: "முந்தைய நிலை",
      shapesHeading: "வடிவங்களை வைட்போர்டில் வை",
      addCircle: "வட்டம் 🟡",
      addSquare: "சதுரம் 🟦",
      addTriangle: "முக்கோணம் 🔺",
      addStar: "நட்சத்திரம் ⭐",
      stampsHeading: "அழகிய ஸ்டிக்கர்கள்",
      selectStencil: "வண்ணம் தீட்ட ஒரு படத்தை தேர்வு செய்க",
      tapToColor: "கீழே உள்ள வண்ணத்தை தேர்வு செய்து படத்தின் பாகத்தை தொட்டு வண்ணம் தீட்டுங்கள்!",
      castleRoofPrompt: "கோபுர கூரைக்கு அழகான கிரேயான் நிறமிட்டு ஜன்னல்களை சேருங்கள்!",
      flowerGardenPrompt: "பூவின் இதழ்களுக்கும் இலைகளுக்கும் அமைதியான வண்ணங்களை தீட்டுங்கள்!",
      dragDropPrompt: "ஒவ்வொரு புதிர் துண்டையும் அதன் சரியான இடத்திற்கு இழுத்து வைக்கவும்!",
      resetPuzzle: "மீண்டும் செய்",
      puzzleSolved: "அருமை! புதிர் முடிந்தது! 10 நட்சத்திரங்கள் வென்றீர்கள்! ⭐",
      tutorGuide: "AI வழிகாட்டி தோழர்",
      tutorVisualHint: "காட்சி உதவி மற்றும் தோழர் வழிகாட்டல்",
      patternPrompt: "இந்த அமைப்பில் அடுத்து வருவது எது?",
      sortingPrompt: "பொருட்களை அவற்றின் சரியான வண்ணப் பெட்டியில் போடவும்!",
      shadowPrompt: "அழகான விலங்குகளை அவற்றின் நிழல் உருவத்துடன் பொருத்தவும்!",
      sequencePrompt: "செயல்முறைகளை சரியான வரிசையில் அடுக்கவும்!",
      wellDoneStar: "நட்சத்திர பரிசு வழங்கப்பட்டது!",
    },
    screenTimeUI: {
      eyeCareBadge: "கண் பாதுகாப்பு நேரம் (45 நிமிடம்)",
      minutesLeft: "நிமிடம் மீதம்",
      timeUpTitle: "45-நிமிட கண் ஓய்வு நேரம் 👁️✨",
      timeUpMessage: "சிறப்பாக பயிற்சி செய்தீர்கள்! கண் சோர்வை தவிர்க்க இப்போது திரைக்கு சிறிது நேரம் ஓய்வு கொடுப்போம்.",
      takeBreakTip: "வெளியே உள்ள மரங்களை பாருங்கள், கண்களை மூடி ஆசுவாசப்படுத்துங்கள் அல்லது தண்ணீர் குடியுங்கள்.",
      calmEyeExercise: "மெதுவாக மூச்சை இழுங்கள்... 5 முறை கண்களை மென்மையாக சிமிட்டுங்கள்...",
      parentUnlock: "பெற்றோர் கடவுச்சொல்",
      continuePlaying: "மேலும் 15 நிமிடம் (பெற்றோர்)",
      screenLimitAlert: "திரை நேர பாதுகாப்பு இயங்குகிறது",
    },
    onboardingUI: {
      selectBuddyTitle: "இன்று உங்களுக்கு எந்த கார்ட்டூன் நண்பரைப் பிடிக்கும்?",
      selectBuddySubtitle: "உங்கள் AI வழிகாட்டியாகவும் தோழனாகவும் மாற விருப்பமான கார்ட்டூன் நண்பரைத் தொடுங்கள்!",
      meetGuideTitle: "உங்கள் AI வழிகாட்டி மற்றும் பெற்றோர் தோழர்!",
      meetGuideSubtitle: "ஒரு பாசமான பெற்றோரைப் போல உங்களுக்கு வழிகாட்டவும், பாதுகாக்கவும், உற்சாகப்படுத்தவும் நான் இருக்கிறேன்!",
      subtopicSelectTitle: "இன்று நீங்கள் எந்த சாகசப் பகுதியை ஆராய விரும்புகிறீர்கள்?",
      subtopicSelectSubtitle: "கீழே உள்ள ஏதேனும் ஒரு பகுதியைத் தேர்ந்தெடுத்து பயிற்சியை மகிழ்ச்சியாக தொடங்குங்கள்!",
      startAdventure: "பயிற்சியைத் தொடங்கு 🚀",
      talkToAiBuddy: "AI நண்பருடன் பேசுங்கள் 💬",
      howToPlay: "விளையாட்டு & பயிற்சி வழிகாட்டி 🎮",
      changeBuddyLater: "மேல் பட்டியில் இருந்து எப்போது வேண்டுமானாலும் உங்கள் நண்பரை மாற்றலாம்!",
    },
    aiBuddyChatUI: {
      title: "AI கார்ட்டூன் நண்பர் & வழிகாட்டி",
      subtitle: "உங்கள் பாசமான வழிகாட்டி உங்களுக்கு உதவ எப்போதும் தயாராக உள்ளார்!",
      askPlaceholder: "செய்தியை தட்டச்சு செய்யவும் அல்லது கேள்வியைத் தொடவும்...",
      send: "அனுப்பு",
      calmPrompt: "🎈 பயமாக உள்ளது / அமைதியான மூச்சு",
      guidePrompt: "🧭 அடுத்து என்ன செய்ய வேண்டும் என வழிகாட்டு",
      menuPrompt: "🗺️ அனைத்து பகுதிகளையும் விளக்கு",
      jokePrompt: "😄 ஒரு மகிழ்ச்சியான நகைச்சுவை சொல்",
      storyPrompt: "📖 ஒரு சிறிய கதை சொல்",
      jumpToCategory: "இந்தப் பகுதிக்குச் செல்! 🚀",
      parentNote: "பெற்றோர் & மருத்துவர் பாதுகாப்பு முறை: அனைத்து AI பதில்களும் கனிவானவை மற்றும் அமைதியானவை.",
      speakingNow: "பேசுகிறது...",
      breatheWithMe: "பலூன் மூச்சுப் பயிற்சி",
    },
    aiBuddyVoiceUI: {
      title: "AI தோழி (AI Buddy)",
      subtitle: "இயற்கையான எளிய குரல் உரையாடல்",
      mentorName: "மாயா (Maya)",
      tapToSpeak: "பேச தொடவும்",
      listening: "கேட்கிறது...",
      processing: "சிந்திக்கிறது...",
      speaking: "பேசுகிறது...",
      replayAudio: "மீண்டும் கேள்",
      startOver: "புதிய உரையாடல்",
      soundOn: "ஒலி இயக்கம்",
      soundOff: "ஒலி நிறுத்தம்",
      encouragingNote: "நீங்கள் எப்போது தயாராக இருந்தாலும் பேசுங்கள். மாயா உங்களுடன் பேச ஆவலாக இருக்கிறார்!",
      micPermissionTip: "மாயாவுடன் பேச மைக்ரோஃபோன் அனுமதியை வழங்கவும்.",
      speechNotSupportedTip: "இந்த உலாவியில் மைக்ரோஃபோன் ஆதரவு இல்லை. Chrome அல்லது Edge-ஐப் பயன்படுத்தவும்.",
      exampleGreeting: "வணக்கம்! இன்று உங்கள் நாள் எப்படி இருக்கிறது? 😊",
      trySayingPrompt: "இதைச் சொல்லிப் பாருங்கள்:",
      restartBtn: "புதிதாக தொடங்கு 🔄",
    },
    exploreWorldUI: {
      title: "தமிழ்நாடு மாவட்டங்களை அறிவோம் 🗺️",
      subtitle: "ஒவ்வொரு மாவட்டத்தின் வரலாறு, கோவில்கள், கைவினை, உணவு, சித்திரக் கதைகள் மற்றும் வினாடி வினா!",
      selectDistrictPrompt: "தனிச்சிறப்பை அறிய ஒரு மாவட்டத்தைத் தேர்ந்தெடுங்கள்:",
      allDistricts: "அனைத்து மாவட்டங்கள்",
      filterZone: "மண்டலம் வாரியாக",
      searchPlaceholder: "மாவட்டத்தின் பெயரைத் தேடுக (எ.கா. காஞ்சிபுரம், மதுரை)...",
      uniquenessTitle: "மாவட்டத்தின் தனிச்சிறப்புகள் & பாரம்பரியம்",
      templeMonument: "கோவில்கள் & கலைச் சின்னங்கள்",
      craftIndustry: "புகழ்பெற்ற கைவினை & தொழில்கள்",
      famousFood: "பாரம்பரிய சுவை உணவுகள்",
      natureSpecial: "இயற்கை அதிசயங்கள் & சரணாலயங்கள்",
      storyTab: "சித்திரக் கதை 📖",
      quizTab: "சுவாரஸ்ய வினாடி வினா 🎯",
      uniquenessTab: "தனிச்சிறப்புகள் 🌟",
      storyTitle: "அழகிய சித்திரக் கதை:",
      storyNarration: "கதை விளக்கம் & சித்திரக் காட்சி",
      listenStory: "குரல் வடிவில் கேட்க (Audio)",
      quizTitle: "மாவட்ட வினாடி வினா பயிற்சி",
      quizSubtitle: "நீங்கள் கற்றுக்கொண்டதை சோதித்து தங்க நட்சத்திரங்களை வெல்லுங்கள்!",
      correctAnswer: "மிகச் சரியான விடை! அருமை! ⭐",
      tryAgainQuiz: "மீண்டும் யோசித்து சரியான விடையைத் தேர்வு செய்வோம்!",
      allQuizzesPassed: "அற்புதம்! இந்த மாவட்டத்தின் அனைத்து கேள்விகளுக்கும் சரியான விடை அளித்துள்ளீர்கள்! 🏆",
      districtScore: "வினாடி வினா மதிப்பெண்",
      learnAnotherDistrict: "அடுத்த மாவட்டத்தை அறிய 🗺️",
      tutorGuide: "AI வழிகாட்டி",
    },
    jobAssistantUI: {
      title: "கைவினை & தொழிற்பயிற்சி உதவியாளர் (Job Assistant) 💼🎨",
      subtitle: "ஆட்டிசம் கைவினைஞர்கள் மற்றும் மாணவர்கள் சுயமாக தொழில் செய்ய உதவும் வீடியோ பாடங்கள், உபகரணங்கள் பட்டியல், தொழில்முறை பழக்கங்கள் & சவால்களை வெல்லும் வழிகாட்டி!",
      selectJobPrompt: "உங்கள் விருப்பமான தொழிலைத் தேர்ந்தெடுத்து பயிற்சியைத் தொடங்குங்கள்:",
      allJobs: "அனைத்து தொழில்கள்",
      filterCategory: "பிரிவு வாரியாக",
      searchPlaceholder: "தொழில் பெயர் தேடுக (எ.கா. மர அச்சு, மெழுகுவர்த்தி, நர்சரி, பேக்கரி)...",
      strengthsBadge: "சிறப்புத் திறன்கள் (Strengths)",
      sensoryEnvironmentBadge: "பணிச்சூழல் உணர்வு நிலை (Sensory Profile)",
      noiseLevelLabel: "ஒலி அளவு",
      motionPaceLabel: "வேக லயம்",
      tactileTypeLabel: "பொருட்கள் வகை",
      skillsTab: "தேவைப்படும் திறன்கள் 🖼️",
      skillsTabSubtitle: "படங்களுடன் கூடிய செயல்முறை தொழில் திறன்கள் & கைவினை நுட்பங்கள்",
      skillsMasteredCount: "தேர்ந்த திறன்கள்",
      masterSkillAction: "திறனை முடித்தேன்",
      skillMasteredStatus: "தேர்ந்தது ⭐",
      viewVisualSkills: "காட்சித் திறன்கள் 🖼️",
      videoTutorialTab: "பயிற்சி வீடியோ 🎬",
      materialsTab: "தேவையான பொருட்கள் 🧰",
      guidelinesTab: "படிமுறை வழிகாட்டி 📋",
      etiquetteTab: "தொழில் நெறிமுறைகள் 👔",
      strugglesTab: "சவால்களை வெல்லுதல் 🛡️",
      readinessQuizTab: "தயார்நிலை வினாடி வினா 🎯",
      videoPlayerTitle: "நேரடி பயிற்சி வீடியோ அரங்கம்",
      chaptersHeading: "வீடியோ அத்தியாயங்கள் & கற்றல் பகுதிகள்",
      playVideo: "வீடியோவை இயக்குக",
      pauseVideo: "நிறுத்துக",
      replayChapter: "மீண்டும் காண்க ↺",
      keyLearningLabel: "முக்கிய கற்றல் குறிப்பு",
      proTipLabel: "கைவினை வல்லுநரின் தொழில்முறை ரகசியம்",
      instructorBadge: "தலைமைப் பயிற்றுநர்",
      materialsNeededTitle: "தேவையான உபகரணங்கள் & பொருட்கள் சரிபார்ப்பு பட்டியல்",
      safetyFirstNote: "பாதுகாப்பு & பராமரிப்பு குறிப்பு",
      etiquetteTitle: "பணியிட நடத்தை, தொடர்பு & தொழில் ஒழுங்கு",
      doGoodHabit: "செய்ய வேண்டிய சிறந்த வழக்கம் (Do)",
      avoidHabit: "தவிர்க்க வேண்டியவை (Don't)",
      overcomingStrugglesTitle: "பணியிட சவால்கள் & உணர்வு அழுத்தங்களை அமைதியாக வெல்லுதல்",
      struggleStepsHeading: "அமைதி மீட்கும் படிநிலைகள்",
      calmAffirmation: "சுயநம்பிக்கை மந்திரம்",
      readinessQuizTitle: "தொழில் தயார்நிலை & பாதுகாப்பு வினாடி வினா",
      readinessQuizSubtitle: "நீங்கள் கற்றுக்கொண்டதை உறுதிசெய்து கைவினை தங்க நட்சத்திரங்களை வெல்லுங்கள்!",
      proCheck: "தொழில்முறை தரப் பரிசோதனை",
      listenGuideline: "குரல் வடிவில் கேட்க",
      earnArtisanStar: "தங்க நட்சத்திரம் பெறுக ⭐",
      allJobsPracticed: "அற்புதம்! இந்த தொழிலுக்கான அனைத்துப் பயிற்சிகளையும் வெற்றிகரமாக முடித்துவிட்டீர்கள்! 🏆",
      masteredBadge: "தொழில் தயார்நிலை கைவினைஞர் ✨",
      practiceNow: "பயிற்சியைத் தொடங்குக 🚀",
      tutorGuide: "AI தொழிற்பயிற்சி வழிகாட்டி",
    },
    bodySafetyUI: {
      title: "உடல் பாதுகாப்பு & தனிப்பட்ட எல்லைகள் விளையாட்டு",
      subtitle: "5-நிலை ஊடாடும் விளையாட்டு: எல்லைகளை அறிதல், தைரியமாக மறுத்தல் & பாதுகாப்பு அடைதல்",
      level1Title: "நிலை 1 — எனது உடல் எனக்கு மட்டுமே சொந்தமானது",
      level1Desc: "உங்கள் உடல் உங்களுக்கு மட்டுமே சொந்தமானது, பாதுகாப்பு வளையம் & நீச்சலுடை விதி.",
      level2Title: "நிலை 2 — பாதுகாப்பான & பாதுகாப்பற்ற சூழ்நிலைகள்",
      level2Desc: "சூழல்களை அடையாளம் கண்டு பாதுகாப்பான தேர்வை மேற்கொள்ளும் பயிற்சி.",
      level3Title: "நிலை 3 — “வேண்டாம்” என்று மறுக்கும் பயிற்சி",
      level3Desc: "தைரியமாக பேசுங்கள்: “வேண்டாம்.” “நிறுத்துங்கள்.” “எனக்கு பிடிக்கவில்லை.”",
      level4Title: "நிலை 4 — விலகி ஓடுதல் & பெரியவர்களிடம் கூறுதல்",
      level4Desc: "4-படி பாதுகாப்பு விதி: உணருங்கள் → மறுங்கள் → விலகி ஓடுங்கள் → பெரியவர்களிடம் கூறுங்கள்.",
      level5Title: "நிலை 5 — இறுதி பாதுகாப்பு சவால் (Final Challenge)",
      level5Desc: "கற்பனை சூழ்நிலைகளுக்கு தைரியமாக பதிலளித்து கற்றல் இலக்குகளை வெல்லுங்கள்.",
      courageMeter: "தைரிய குரல் மானி (Courage Meter)",
      speakPhrasePrompt: "மைக் பட்டனை அழுத்தி தைரியமாக சத்தமாக பேசுங்கள்!",
      voiceRecognized: "அருமையான தைரியம்! உங்கள் குரல் தெளிவாக கேட்டது! 🌟",
      tryVoiceAgain: "நன்றாக முயற்சி செய்தீர்கள்! மைக்கை அழுத்தி மீண்டும் பேசுங்கள்.",
      levelCompleted: "நிலை வெற்றி! நட்சத்திர விருது கிடைத்தது! ⭐",
      safetyCertificate: "உடல் பாதுகாப்பு சாம்பியன் சான்றிதழ்",
      certificateSubtitle: "உடல் பாதுகாப்பு எல்லைகள், மறுக்கும் குரல் மற்றும் 4-படி விதியை கற்றதற்காக வழங்கப்படுகிறது.",
      playLevel: "விளையாடுங்கள்",
      backToMap: "நிலை வரைபடம் 🗺️",
      nextLevel: "அடுத்த நிலை 🚀",
      safeChoice: "பாதுகாப்பானது 🟢",
      unsafeChoice: "ஆபத்தானது / கூடாது 🔴",
      bubbleShieldGame: "பாதுகாப்பு குமிழி மினி-கேம்",
      bubbleShieldDesc: "கெட்ட ரகசியங்கள் மற்றும் சங்கடமான தொடுதல்களை வெடித்து பாதுகாப்பு குமிழியை காப்பாற்றுங்கள்!",
      trustedAdultsHeading: "நம்பகமான பெரியவர்கள் வட்டம் 👨‍👩‍👧",
      trustedAdultsDesc: "இவர்கள் எப்போதும் உங்களை பாதுகாப்பார்கள். எந்த கெட்ட ரகசியமும் மறைக்க வேண்டாம்!",
      fourStepInfographic: "4-படி பாதுகாப்பு செயல் விதி",
      predefinedObjectives: "முன்வரையறுக்கப்பட்ட கற்றல் இலக்குகள்",
      viewCertificate: "சான்றிதழை காண்க 🎓",
      startAdventure: "பாதுகாப்பு விளையாட்டை தொடங்கு 🛡️",
    },
  },

  hi: {
    appName: "इंटरएक्टिव स्किल्स एन्हांसर (ISE)",
    appTagline: "ऑटिज्म बच्चों के लिए सहज और शांत कौशल अभ्यास",
    choosePortal: "अपना पोर्टल चुनें",
    portalSubtitle: "कृपया चुनें कि आज ऐप का उपयोग कौन कर रहा है।",
    childPortalTitle: "बाल पोर्टल (Child Portal)",
    childPortalSubtitle: "10 कार्टून मित्रों द्वारा मार्गदर्शन",
    childPortalDesc: "6 प्रमुख श्रेणियों का अभ्यास करें: परिवेश, दैनिक कार्य, क्या करें और क्या न करें, सचित्र कहानियाँ, खेलो और सीखो, एवं आपातकालीन अलार्म।",
    parentPortalTitle: "अभिभावक व चिकित्सक पोर्टल",
    parentPortalSubtitle: "प्रगति चार्ट, तकनीक व पोषण मार्गदर्शिका",
    parentPortalDesc: "7-दिवसीय प्रगति का विश्लेषण करें, तकनीकें साझा करें, और ऑटिज्म अनुकूल पोषण योजना देखें।",
    enterChild: "बाल पोर्टल में प्रवेश करें",
    enterParent: "अभिभावक पोर्टल में प्रवेश करें",
    switchPortal: "पोर्टल बदलें",
    changeBuddy: "साथी बदलें",
    pickBuddyTitle: "अपना कार्टून साथी चुनें",
    pickBuddySubtitle: "अपने अभ्यास में सहायता के लिए 10 प्रिय कार्टून पात्रों में से चुनें!",
    categories: {
      aiBuddy: "एआई बडी (AI Buddy)",
      aiBuddyDesc: "सहज और प्राकृतिक आवाज़ में बातचीत",
      environment: "परिवेश (Environments)",
      environmentDesc: "विभिन्न स्थान एवं सामाजिक परिस्थितियाँ",
      dailyTasks: "दैनिक कार्य (Daily Tasks)",
      dailyTasksDesc: "शौचालय प्रशिक्षण, चम्मच/कांटा से खाना और स्वच्छता",
      dosAndDonts: "क्या करें & क्या न करें",
      dosAndDontsDesc: "सुरक्षित स्पर्श, व्यक्तिगत सीमाएँ एवं सुरक्षा",
      bodySafety: "शरीर सुरक्षा एवं व्यक्तिगत सीमा खेल",
      bodySafetyDesc: "५-स्तरीय इंटरएक्टिव सुरक्षा गेम: सीमाएँ, आवाज़ का साहस व ४-चरण सुरक्षा",
      storytelling: "सचित्र कहानियाँ (Stories)",
      storytellingDesc: "बोलने वाले कार्टून मित्रों के साथ 12 प्रेरक कहानियाँ",
      funAndLearn: "खेलो और सीखो (Fun & Learn)",
      funAndLearnDesc: "चित्रों को सीधे शब्दों और नामों में बदलना सीखें",
      drawingPuzzles: "ड्राइंग और पहेलियाँ",
      drawingPuzzlesDesc: "सेंसरी व्हाइटबोर्ड, चित्र रंग भरना, महल आकार निर्माण और तर्क पहेलियाँ",
      exploreWorld: "दुनिया की खोज (Explore World)",
      exploreWorldDesc: "तमिलनाडु के जिले, उनकी सांस्कृतिक विशेषताएँ, कहानियाँ और ज्ञानवर्धक प्रश्नोत्तरी",
      jobAssistant: "कार्य सहायक (Job Assistant)",
      jobAssistantDesc: "व्यावसायिक कौशल, चरणबद्ध वीडियो ट्यूटोरियल, सामग्री चेकलिस्ट एवं पेशेवर शिष्टाचार",
      emergency: "आपातकालीन अलार्म (Emergency SOS)",
      emergencyDesc: "ऑटिज्म बच्चे की सुरक्षा के लिए तेज सायरन अलार्म",
    },
    levels: {
      l1: "स्तर 1: समर्थित (Supported) 💡",
      l2: "स्तर 2: निर्देशित (Guided) 🔍",
      l3: "स्तर 3: स्वतंत्र (Independent) 🌟",
      l1Short: "स्तर 1",
      l2Short: "स्तर 2",
      l3Short: "स्तर 3",
    },
    actions: {
      listen: "बोलकर सुनें",
      next: "अगला अभ्यास",
      hint: "संकेत / मदद",
      tryAgain: "आइए दोबारा सोचें",
      stepUp: "अगला स्तर!",
      back: "वापस जाएँ",
      hearVoice: "आवाज़ सुनें",
      close: "बंद करें",
      stars: "सितारे",
      continue: "आगे बढ़ें",
      replay: "आवाज़ दोबारा सुनें",
      startStory: "कहानी शुरू करें",
    },
    emergency: {
      triggerBtn: "आपातकालीन सायरन अलार्म",
      activeTitle: "आपातकालीन सहायता सक्रिय",
      sirenPlaying: "आसपास के लोगों को सूचित करने हेतु सायरन बज रहा है",
      soundAlarm: "सायरन अलार्म बजाएँ 🚨",
      stopAlarm: "सायरन अलार्म रोकें 🛑",
      voiceBroadcast: "आवाज़ में सहायता संदेश 🔊",
      spokenHelpMessage: "मदद करें! मैं एक ऑटिज्म से पीड़ित बच्चा हूँ। मुझे सहायता चाहिए। कृपया मेरे माता-पिता से संपर्क करें।",
      instructionsForNearby: "आसपास के लोगों और मददगारों के लिए निर्देश:",
      step1: "1. शांत और विनम्र स्वर में बात करें। चिल्लाएँ नहीं।",
      step2: "2. कसकर न पकड़ें। बच्चे को थोड़ा व्यक्तिगत स्थान और शांति दें।",
      step3: "3. नीचे दिए गए फोन नंबर पर तुरंत माता-पिता से संपर्क करें।",
      contactCaregiver: "माता-पिता / अभिभावक आपातकालीन संपर्क",
      callParent: "माता-पिता को कॉल करें",
      childDetails: "बच्चे की जानकारी एवं सुरक्षा निर्देश",
      dismiss: "मैं अब सुरक्षित हूँ (अलार्म बंद करें)",
    },
    dailyTasksUI: {
      stepByStep: "चरण-दर-चरण मार्गदर्शिका",
      practiceQuestion: "अभ्यास प्रश्न",
      celebration: "आपने यह चरण बहुत अच्छे से सीख लिया!",
      tryStep: "आइए मिलकर इस चरण को फिर से समझें।",
      mastered: "दैनिक कार्य संपन्न हुआ! 🌟",
      slideDeckMode: "स्लाइड मोड (एक-एक करके)",
      overviewMode: "सभी चरणों का अवलोकन",
      swipeUpForNext: "अगले चरण के लिए ऊपर स्वाइप करें या 'अगला' दबाएँ",
      swipeDownForPrev: "पिछले चरण के लिए नीचे स्वाइप करें",
      stepOfTotal: "चरण {current} / {total}",
      listenStep: "चरण को सुनें 🔊",
      visualActionGuide: "सचित्र क्रिया मार्गदर्शिका",
      calmTip: "आपके लिए शांत सुझाव",
      takeStarQuiz: "स्टार क्विज लें ⭐",
      firstSlide: "चरण १ से शुरू करें",
      previousSlide: "पिछला चरण ⬆️",
      nextSlide: "अगला चरण ⬇️",
    },
    dosAndDontsUI: {
      levelBadge: "स्तर {level}",
      levelProgress: "स्तर {current} / {total}",
      slideOfTotal: "स्लाइड {current} / {total}",
      swipeNextPrompt: "अगली स्लाइड के लिए ऊपर स्वाइप करें या 'अगला' दबाएँ ⬇️",
      nextSlideBtn: "अगली स्लाइड ⬇️",
      prevSlideBtn: "पिछली स्लाइड ⬆️",
      doActionBadge: "क्या करना चाहिए ✅",
      dontActionBadge: "क्या नहीं करना चाहिए 🛑",
      comparisonBadge: "तुलना करें और याद रखें 💡",
      practiceQuizBadge: "अभ्यास क्विज ⭐",
      levelCompleteTitle: "स्तर {level} पूर्ण हुआ! 🌟",
      levelCompleteDesc: "शानदार! आपने इस स्तर के सभी सुरक्षा और अच्छे व्यवहार नियम सीख लिए हैं।",
      nextLevelAction: "अगले स्तर पर जाएँ 🚀",
      reviewLevelAction: "स्लाइड्स को फिर से देखें 🔄",
      allLevelsMastered: "अद्भुत! आपने सभी व्यवहार स्तर सफलतापूर्वक पूरे कर लिए हैं! 🏆",
      listenSlide: "नियम को सुनें 🔊",
      doHeading: "क्या करना चाहिए (सुरक्षित एवं उचित)",
      dontHeading: "क्या नहीं करना चाहिए (अनुचित एवं असुरक्षित)",
      whyMatters: "यह नियम क्यों आवश्यक है:",
      parentAlert: "अभिभावक को बताने योग्य महत्वपूर्ण नियम:",
      practiceSafety: "सुरक्षा अभ्यास परीक्षण",
      ruleLearned: "सुरक्षा नियम सफलतापूर्वक सीख लिया गया! 🛡️",
    },
    storytellingUI: {
      title: "वास्तविक जीवन की सचित्र कहानियाँ",
      subtitle: "कार्टून मित्रों की मीठी आवाज़ में कहानियाँ सुनकर भावनाएँ और अच्छी आदतें सीखें!",
      duolingoTree: "कहानी प्रगति मार्ग",
      sceneLabel: "दृश्य",
      characterSpeaking: "बोल रहे हैं:",
      moralLesson: "जीवन की सीख:",
      reflectionQuestion: "कहानी पर आधारित प्रश्न",
      storyComplete: "कहानी पूरी हुई! आपको मिले 2 सितारे! ⭐⭐",
      nextScene: "अगला दृश्य ➡️",
      previousScene: "⬅️ पिछला दृश्य",
      selectStory: "कहानी चुनें",
    },
    funLearnUI: {
      title: "खेलो और सीखो: चित्र से नाम",
      subtitle: "चित्रों को सीधे उनके सही नामों से जोड़कर बोलना और समझना सीखें!",
      convertVisualToName: "चित्र से नाम मिलान",
      seeAndSay: "देखो, सुनो और बोलो कार्ड",
      matchGame: "चित्र और नाम प्रश्नोत्तरी",
      tapToHearName: "किसी भी चित्र को छूकर उसका स्पष्ट नाम सुनें",
      whichNameMatches: "इस चित्र से कौन सा नाम मेल खाता है?",
      greatJob: "बहुत बढ़िया! आपने सही नाम पहचाना!",
      categoryFilter: "श्रेणियाँ",
      phoneticSound: "स्पष्ट ध्वनि:",
    },
    drawingPuzzlesUI: {
      title: "ड्राइंग, रंग भरना और तर्क पहेलियाँ",
      subtitle: "सेंसरी व्हाइटबोर्ड कैनवास, रंग भरने वाले चित्र, ड्रैग-एंड-ड्रॉप आकार महल निर्माण और दिमागी पहेलियाँ!",
      tabWhiteboard: "🎨 जादुई व्हाइटबोर्ड",
      tabStencils: "🖍️ चित्र रंग भरना",
      tabDragDrop: "🏰 आकार महल निर्माता",
      tabLogicPuzzles: "🧠 तर्क और दिमागी पहेलियाँ",
      toolsHeading: "कला और ड्राइंग उपकरण",
      crayonsAndColors: "क्रेयॉन और सुंदर रंग",
      brushSize: "ब्रश का आकार",
      eraser: "इरेज़र (रबड़)",
      clearCanvas: "कैनवास साफ़ करें",
      saveDrawing: "कलाकृति सहेजें 🌟",
      undo: "पूर्ववत करें",
      shapesHeading: "कैनवास पर आकार रखें",
      addCircle: "वृत्त / गोला 🟡",
      addSquare: "वर्ग 🟦",
      addTriangle: "त्रिकोण 🔺",
      addStar: "तारा ⭐",
      stampsHeading: "प्यारे स्टिकर और स्टैम्प",
      selectStencil: "रंग भरने के लिए चित्र चुनें",
      tapToColor: "नीचे से रंग चुनें और चित्र के किसी भी भाग को छूकर सुंदर रंग भरें!",
      castleRoofPrompt: "महल की छत पर सुंदर रंग भरें और खिड़कियाँ सजाएँ!",
      flowerGardenPrompt: "फूल की पंखुड़ियों और हरी पत्तियों में रंग भरें!",
      dragDropPrompt: "प्रत्येक पहेली टुकड़े को खींचकर उसके सही स्थान पर रखें!",
      resetPuzzle: "पुनः प्रयास करें",
      puzzleSolved: "अद्भुत! पहेली हल हुई! आपने 10 सितारे जीते! ⭐",
      tutorGuide: "AI शिक्षक और साथी",
      tutorVisualHint: "दृश्य सहायता और शिक्षक मार्गदर्शन",
      patternPrompt: "इस पैटर्न में आगे क्या आएगा?",
      sortingPrompt: "प्रत्येक वस्तु को उसके सही रंग के डिब्बे में डालें!",
      shadowPrompt: "प्यारे जानवरों को उनकी सही काली परछाई से मिलाएँ!",
      sequencePrompt: "चरणों को उनके सही प्राकृतिक क्रम में व्यवस्थित करें!",
      wellDoneStar: "सेंसरी सितारा पुरस्कार प्राप्त!",
    },
    screenTimeUI: {
      eyeCareBadge: "नेत्र सुरक्षा टाइमर (45 मिनट)",
      minutesLeft: "मिनट शेष",
      timeUpTitle: "45-मिनट नेत्र विश्राम समय 👁️✨",
      timeUpMessage: "शानदार अभ्यास! आँखों में थकान न हो, इसलिए अब स्क्रीन से थोड़ा विश्राम लेते हैं।",
      takeBreakTip: "बाहर हरियाली देखें, आँखें बंद करके आराम करें या थोड़ा पानी पिएं।",
      calmEyeExercise: "धीरे-धीरे सांस लें... 5 बार हल्के से पलकें झपकाएं...",
      parentUnlock: "अभिभावक पासकोड",
      continuePlaying: "15 मिनट और जोड़ें (अभिभावक)",
      screenLimitAlert: "स्क्रीन टाइम सुरक्षा सक्रिय",
    },
    onboardingUI: {
      selectBuddyTitle: "आज आपका पसंदीदा कार्टून साथी कौन सा है?",
      selectBuddySubtitle: "अपने AI मार्गदर्शक और मित्र के रूप में किसी भी साथी पर स्पर्श करें!",
      meetGuideTitle: "अपने AI साथी और अभिभावक मार्गदर्शक से मिलें!",
      meetGuideSubtitle: "एक प्यारे माता-पिता की तरह, मैं आपका मार्गदर्शन करने, आपकी सुरक्षा करने और साथ सीखने के लिए यहाँ हूँ!",
      subtopicSelectTitle: "आज आप कौन सा विषय या साहसिक अभ्यास शुरू करना चाहते हैं?",
      subtopicSelectSubtitle: "अभ्यास शुरू करने के लिए नीचे दिए गए किसी भी विषय को चुनें!",
      startAdventure: "अभ्यास शुरू करें 🚀",
      talkToAiBuddy: "AI साथी से बात करें 💬",
      howToPlay: "खेल व अभ्यास मार्गदर्शिका 🎮",
      changeBuddyLater: "आप ऊपर दिए गए मेनू से कभी भी अपना साथी बदल सकते हैं!",
    },
    aiBuddyChatUI: {
      title: "AI कार्टून साथी और मार्गदर्शक",
      subtitle: "आपके स्नेही अभिभावक मित्र आपकी सहायता के लिए हमेशा तैयार हैं!",
      askPlaceholder: "संदेश लिखें या किसी त्वरित प्रश्न पर टैप करें...",
      send: "भेजें",
      calmPrompt: "🎈 घबराहट हो रही है / शांत सांस लें",
      guidePrompt: "🧭 आगे क्या करना है बताएं",
      menuPrompt: "🗺️ सभी विषयों को समझाएं",
      jokePrompt: "😄 कोई मज़ेदार चुटकुला सुनाएं",
      storyPrompt: "📖 कोई छोटी कहानी सुनाएं",
      jumpToCategory: "इस गतिविधि में चलें! 🚀",
      parentNote: "अभिभावक व चिकित्सक सुरक्षा मोड: सभी AI उत्तर शांत, सकारात्मक और सुरक्षित हैं।",
      speakingNow: "बोल रहा है...",
      breatheWithMe: "गुब्बारा श्वास अभ्यास",
    },
    aiBuddyVoiceUI: {
      title: "एआई बडी (AI Buddy)",
      subtitle: "मित्रवत मार्गदर्शक के साथ सहज बातचीत",
      mentorName: "माया (Maya)",
      tapToSpeak: "बोलने के लिए टैप करें",
      listening: "सुन रहा है...",
      processing: "सोच रहा है...",
      speaking: "बोल रहा है...",
      replayAudio: "पुनः सुनें",
      startOver: "नई बातचीत",
      soundOn: "ध्वनि चालू",
      soundOff: "मौन",
      encouragingNote: "जब भी आप तैयार हों, बोलें। माया आपसे बात करने के लिए उत्सुक है!",
      micPermissionTip: "माया से बात करने के लिए कृपया माइक्रोफ़ोन की अनुमति दें।",
      speechNotSupportedTip: "इस ब्राउज़र में माइक्रोफ़ोन पहचान उपलब्ध नहीं है। Chrome या Edge का उपयोग करें।",
      exampleGreeting: "नमस्ते! आज आपका दिन कैसा जा रहा है? 😊",
      trySayingPrompt: "यह बोलकर देखें:",
      restartBtn: "शुरू से शुरू करें 🔄",
    },
    exploreWorldUI: {
      title: "तमिलनाडु के जिलों की यात्रा 🗺️",
      subtitle: "हर जिले के प्रसिद्ध मंदिर, हस्तशिल्प, स्वादिष्ट व्यंजन, सचित्र कहानियाँ और ज्ञान प्रश्नोत्तरी!",
      selectDistrictPrompt: "विशेषता जानने के लिए किसी जिले का चयन करें:",
      allDistricts: "सभी जिले",
      filterZone: "क्षेत्र के अनुसार",
      searchPlaceholder: "जिले का नाम खोजें (उदा. कांचीपुरम, मदुरै)...",
      uniquenessTitle: "जिले की प्रमुख विशेषताएँ एवं विरासत",
      templeMonument: "मंदिर एवं स्थापत्य कला",
      craftIndustry: "प्रसिद्ध हस्तशिल्प एवं उद्योग",
      famousFood: "पारंपरिक स्वादिष्ट व्यंजन",
      natureSpecial: "प्राकृतिक सुंदरता एवं वन्यजीव",
      storyTab: "सचित्र कहानी 📖",
      quizTab: "रोचक प्रश्नोत्तरी 🎯",
      uniquenessTab: "प्रमुख विशेषताएँ 🌟",
      storyTitle: "जिले की सुंदर कहानी:",
      storyNarration: "कहानी वर्णन एवं दृश्य विवरण",
      listenStory: "बोलकर सुनें (Audio)",
      quizTitle: "जिला ज्ञान प्रश्नोत्तरी",
      quizSubtitle: "अपने सीखे हुए ज्ञान की जांच करें और सुनहरे सितारे जीतें!",
      correctAnswer: "बिल्कुल सही उत्तर! शाबाश! ⭐",
      tryAgainQuiz: "आइए दोबारा सोचकर सही विकल्प चुनें!",
      allQuizzesPassed: "अद्भुत! आपने इस जिले की पूरी प्रश्नोत्तरी हल कर ली! 🏆",
      districtScore: "प्रश्नोत्तरी अंक",
      learnAnotherDistrict: "अन्य जिले को जानें 🗺️",
      tutorGuide: "AI साथी एवं मार्गदर्शक",
    },
    jobAssistantUI: {
      title: "शिल्पकार एवं कार्य सहायक (Job Assistant) 💼🎨",
      subtitle: "ऑटिज्म कलाकारों और शिक्षार्थियों को आत्मनिर्भर बनाने के लिए वीडियो अध्याय, आवश्यक सामग्री सूची, पेशेवर शिष्टाचार एवं चुनौतियों से निपटने की मार्गदर्शिका!",
      selectJobPrompt: "अपने अभ्यास के लिए कार्य का चयन करें:",
      allJobs: "सभी कार्य क्षेत्र",
      filterCategory: "श्रेणी के अनुसार",
      searchPlaceholder: "कार्य का नाम खोजें (उदा. ब्लॉक प्रिंटिंग, मोमबत्ती, नर्सरी, बेकरी)...",
      strengthsBadge: "विशेष क्षमताएं (Strengths)",
      sensoryEnvironmentBadge: "सेंसरी कार्य वातावरण (Sensory Profile)",
      noiseLevelLabel: "आवाज का स्तर",
      motionPaceLabel: "कार्य की गति",
      tactileTypeLabel: "सामग्री का स्पर्श",
      skillsTab: "आवश्यक कौशल 🖼️",
      skillsTabSubtitle: "चित्रों के माध्यम से व्यावहारिक कार्य कौशल और विशेष कारीगरी तकनीक",
      skillsMasteredCount: "सफल कौशल",
      masterSkillAction: "कौशल पूरा किया",
      skillMasteredStatus: "सफल ⭐",
      viewVisualSkills: "चित्र कौशल 🖼️",
      videoTutorialTab: "वीडियो ट्यूटोरियल 🎬",
      materialsTab: "आवश्यक सामग्री 🧰",
      guidelinesTab: "चरणबद्ध गाइड 📋",
      etiquetteTab: "कार्यस्थल शिष्टाचार 👔",
      strugglesTab: "कठिनाइयों का समाधान 🛡️",
      readinessQuizTab: "तैयारी प्रश्नोत्तरी 🎯",
      videoPlayerTitle: "इंटरएक्टिव वीडियो ट्रेनिंग स्टूडियो",
      chaptersHeading: "वीडियो अध्याय और सीखने के चरण",
      playVideo: "वीडियो चलाएं",
      pauseVideo: "रोकें",
      replayChapter: "दोबारा देखें ↺",
      keyLearningLabel: "मुख्य सीख",
      proTipLabel: "विशेषज्ञ शिल्पकार की पेशेवर सलाह",
      instructorBadge: "मुख्य प्रशिक्षक",
      materialsNeededTitle: "आवश्यक उपकरण एवं सामग्री चेकलिस्ट",
      safetyFirstNote: "सुरक्षा एवं देखभाल नियम",
      etiquetteTitle: "पेशेवर शिष्टाचार एवं कार्यस्थल संवाद",
      doGoodHabit: "सही आदत (Do)",
      avoidHabit: "जिससे बचें (Don't)",
      overcomingStrugglesTitle: "कार्यस्थल की परेशानियों और तनाव का शांत समाधान",
      struggleStepsHeading: "शांति पाने के चरण",
      calmAffirmation: "आत्मविश्वास मंत्र",
      readinessQuizTitle: "कार्य तैयारी एवं सुरक्षा प्रश्नोत्तरी",
      readinessQuizSubtitle: "अपनी समझ की जांच करें और सुनहरे सितारे जीतें!",
      proCheck: "गुणवत्ता जांच (Pro Quality Check)",
      listenGuideline: "बोलकर सुनें",
      earnArtisanStar: "सितारा प्राप्त करें ⭐",
      allJobsPracticed: "अद्भुत! आपने इस कार्य की पूरी तैयारी कुशलता से सीख ली है! 🏆",
      masteredBadge: "कुशल एवं तैयार शिल्पकार ✨",
      practiceNow: "प्रशिक्षण शुरू करें 🚀",
      tutorGuide: "AI करियर कोच एवं मार्गदर्शक",
    },
    bodySafetyUI: {
      title: "शरीर सुरक्षा एवं व्यक्तिगत सीमा खेल (Body Safety)",
      subtitle: "५-स्तरीय इंटरएक्टिव साहसिक खेल: सीमाएँ समझें, साहस से मना करें और सुरक्षित रहें",
      level1Title: "स्तर 1 — मेरा शरीर केवल मेरा है",
      level1Desc: "सीखें कि आपका शरीर आपका है, व्यक्तिगत सुरक्षा घेरा और स्विमसूट नियम।",
      level2Title: "स्तर 2 — सुरक्षित व असुरक्षित परिस्थितियाँ",
      level2Desc: "काल्पनिक परिस्थितियों को पहचानें और सुरक्षित प्रतिक्रिया चुनें।",
      level3Title: "स्तर 3 — 'नहीं' कहने का साहस",
      level3Desc: "साहस से बोलना सीखें: “नहीं।” “कृपया रुकिए।” “मुझे यह पसंद नहीं है।”",
      level4Title: "स्तर 4 — दूर हटें और बड़ों को बताएँ",
      level4Desc: "४-चरणीय सुरक्षा नियम: पहचानें → नहीं कहें → दूर हटें → भरोसेमंद बड़े को बताएँ।",
      level5Title: "स्तर 5 — अंतिम सुरक्षा चुनौती",
      level5Desc: "काल्पनिक परिस्थितियों का उत्तर दें और पूर्व-निर्धारित सीखने के उद्देश्य पूरे करें।",
      courageMeter: "साहसी आवाज़ मीटर (Courage Meter)",
      speakPhrasePrompt: "माइक दबाकर या कार्ड छूकर ज़ोर और साहस से बोलें!",
      voiceRecognized: "शानदार साहस! आपकी आवाज़ साफ़ और स्पष्ट सुनी गई! 🌟",
      tryVoiceAgain: "अच्छा प्रयास! माइक दबाकर दोबारा स्पष्ट आवाज़ में बोलें।",
      levelCompleted: "स्तर पूरा हुआ! सितारा पदक प्राप्त हुआ! ⭐",
      safetyCertificate: "प्रमाणित शरीर सुरक्षा चैंपियन",
      certificateSubtitle: "व्यक्तिगत सीमा सुरक्षा, साहसी आवाज़ और ४-चरणीय सुरक्षा नियम में निपुणता हेतु।",
      playLevel: "स्तर खेलें",
      backToMap: "स्तर मानचित्र 🗺️",
      nextLevel: "अगला स्तर 🚀",
      safeChoice: "सुरक्षित व सम्मानजनक 🟢",
      unsafeChoice: "असुरक्षित / वर्जित 🔴",
      bubbleShieldGame: "सुरक्षा घेरा (Bubble Shield) मिनी-गेम",
      bubbleShieldDesc: "गलत रहस्यों और असहज बातों को फोड़कर अपना सुरक्षा घेरा मजबूत रखें!",
      trustedAdultsHeading: "भरोसेमंद बड़ों का सुरक्षा चक्र 👨‍👩‍👧",
      trustedAdultsDesc: "ये बड़े हमेशा आपकी रक्षा करेंगे। कोई भी बात छुपाने की ज़रूरत नहीं है!",
      fourStepInfographic: "४-चरणीय सुरक्षा क्रिया नियम",
      predefinedObjectives: "सीखने के उद्देश्य चेकलिस्ट",
      viewCertificate: "प्रमाण पत्र देखें 🎓",
      startAdventure: "सुरक्षा खेल शुरू करें 🛡️",
    },
  },
};
