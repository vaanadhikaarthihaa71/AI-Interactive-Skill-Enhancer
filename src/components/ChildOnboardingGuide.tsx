import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Volume2, 
  VolumeX, 
  ArrowRight, 
  RotateCcw, 
  Smile, 
  MessageSquareHeart, 
  Globe, 
  Bath, 
  ShieldCheck, 
  BookOpen, 
  Palette, 
  AlertTriangle,
  Heart,
  CheckCircle2,
  HelpCircle,
  Play,
  Briefcase
} from 'lucide-react';
import { CartoonBuddy, AppLanguage, ChildCategory } from '../types';
import { CARTOON_BUDDIES } from '../data/cartoonBuddies';
import { TRANSLATIONS } from '../data/translations';
import { speakText, stopSpeaking, playGentleChime } from '../utils/audio';

interface ChildOnboardingGuideProps {
  currentBuddy: CartoonBuddy;
  onSelectBuddy: (buddy: CartoonBuddy) => void;
  onSelectCategory: (category: ChildCategory) => void;
  onOpenChatModal: () => void;
  onCompleteOnboarding: () => void;
  language: AppLanguage;
  speechRate?: number;
}

export const ChildOnboardingGuide: React.FC<ChildOnboardingGuideProps> = ({
  currentBuddy,
  onSelectBuddy,
  onSelectCategory,
  onOpenChatModal,
  onCompleteOnboarding,
  language,
  speechRate = 0.85,
}) => {
  const t = TRANSLATIONS[language];
  const ob = t.onboardingUI;

  // Step 1: 'choose_buddy' -> Step 2: 'meet_ai_guide' (Menu & Subtopic Tutorial)
  const [step, setStep] = useState<'choose_buddy' | 'meet_ai_guide'>('choose_buddy');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [hoveredBuddy, setHoveredBuddy] = useState<CartoonBuddy | null>(null);

  // Subtopic definitions with icons, descriptions and visual highlights
  const subtopicAdventures: Array<{
    id: ChildCategory;
    title: string;
    desc: string;
    icon: React.ReactNode;
    emoji: string;
    bgGradient: string;
    borderColor: string;
    badge: string;
    guideVoiceEn: string;
    guideVoiceTa: string;
    guideVoiceHi: string;
  }> = [
    {
      id: 'environment',
      title: t.categories.environment,
      desc: t.categories.environmentDesc,
      icon: <Globe className="w-6 h-6 text-blue-600" />,
      emoji: '🌍',
      bgGradient: 'from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100',
      borderColor: 'border-blue-200 hover:border-blue-400',
      badge: 'Social Worlds',
      guideVoiceEn: 'Explore real world places like school, park, doctor, and supermarket with calm choices!',
      guideVoiceTa: 'பள்ளி, பூங்கா, மருத்துவர் மற்றும் கடை போன்ற நிஜ உலக சூழ்நிலைகளில் அமைதியாக பழகலாம்!',
      guideVoiceHi: 'स्कूल, पार्क, डॉक्टर और दुकान जैसे स्थानों में सही और शांत व्यवहार का अभ्यास करें!',
    },
    {
      id: 'daily_tasks',
      title: t.categories.dailyTasks,
      desc: t.categories.dailyTasksDesc,
      icon: <Bath className="w-6 h-6 text-emerald-600" />,
      emoji: '🧼',
      bgGradient: 'from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100',
      borderColor: 'border-emerald-200 hover:border-emerald-400',
      badge: 'Self-Care Steps',
      guideVoiceEn: 'Learn step-by-step habits for brushing teeth, washing hands, toilet routines, and eating nicely!',
      guideVoiceTa: 'பல் துலக்குதல், கை கழுவுதல் மற்றும் உணவு உண்ணும் நல்ல பழக்கங்களை எளிதாக கற்கலாம்!',
      guideVoiceHi: 'ब्रश करना, हाथ धोना और चम्मच से खाना जैसी दैनिक अच्छी आदतें चरण-दर-चरण सीखें!',
    },
    {
      id: 'dos_and_donts',
      title: t.categories.dosAndDonts,
      desc: t.categories.dosAndDontsDesc,
      icon: <ShieldCheck className="w-6 h-6 text-amber-600" />,
      emoji: '🛡️',
      bgGradient: 'from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100',
      borderColor: 'border-amber-200 hover:border-amber-400',
      badge: 'Safe Habits',
      guideVoiceEn: 'Practice kind hands, gentle indoor voice, safe boundaries, and taking turns!',
      guideVoiceTa: 'அன்பான கைகள், மென்மையான குரல் மற்றும் நல்ல பழக்கவழக்கங்களை பாதுகாப்புடன் கற்கலாம்!',
      guideVoiceHi: 'दूसरों के साथ प्यार से रहना, शांत आवाज़ में बोलना और सुरक्षित आदतें सीखें!',
    },
    {
      id: 'storytelling',
      title: t.categories.storytelling,
      desc: t.categories.storytellingDesc,
      icon: <BookOpen className="w-6 h-6 text-purple-600" />,
      emoji: '📖',
      bgGradient: 'from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100',
      borderColor: 'border-purple-200 hover:border-purple-400',
      badge: 'Picture Stories',
      guideVoiceEn: 'Read colorful illustrated social stories with your cartoon buddy and win shiny stars!',
      guideVoiceTa: 'கார்ட்டூன் நண்பர்களுடன் சித்திரக் கதைகளைப் படித்து வினாக்களுக்கு விடையளித்து நட்சத்திரங்களை வெல்லுங்கள்!',
      guideVoiceHi: 'सचित्र कहानियाँ पढ़ें, सही उत्तर चुनें और ढेर सारे चमकदार सितारे जीतें!',
    },
    {
      id: 'fun_and_learn',
      title: t.categories.funAndLearn,
      desc: t.categories.funAndLearnDesc,
      icon: <Palette className="w-6 h-6 text-rose-600" />,
      emoji: '🎨',
      bgGradient: 'from-rose-50 to-red-50 hover:from-rose-100 hover:to-red-100',
      borderColor: 'border-rose-200 hover:border-rose-400',
      badge: 'Visual Matcher',
      guideVoiceEn: 'Tap pictures to turn visuals directly into names, phonetic sounds, and spelling words!',
      guideVoiceTa: 'படங்களைத் தொட்டு பெயர்களையும் உச்சரிப்பு ஒலிகளையும் எளிதாக நேரடியாக கற்றுக்கொள்ளுங்கள்!',
      guideVoiceHi: 'चित्रों को छूकर उनके नाम, सही उच्चारण और आवाज़ों को खेल-खेल में पहचानें!',
    },
    {
      id: 'drawing_puzzles',
      title: t.categories.drawingPuzzles,
      desc: t.categories.drawingPuzzlesDesc,
      icon: <Sparkles className="w-6 h-6 text-amber-600" />,
      emoji: '🖍️',
      bgGradient: 'from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100',
      borderColor: 'border-amber-200 hover:border-amber-400',
      badge: 'Art & Puzzles',
      guideVoiceEn: 'Sensory whiteboard, castle shape builder, picture coloring stencils, and easy thinking logic puzzles!',
      guideVoiceTa: 'மேஜிக் வைட்போர்டு, படங்கள் வண்ணம் தீட்டுதல், கோட்டை கட்டும் புதிர் மற்றும் மூளை சிந்தனை புதிர்கள்!',
      guideVoiceHi: 'सेंसरी व्हाइटबोर्ड, महल आकार निर्माण, चित्र रंग भरना और आसान दिमागी तर्क पहेलियाँ!',
    },
    {
      id: 'explore_world',
      title: t.categories.exploreWorld,
      desc: t.categories.exploreWorldDesc,
      icon: <Globe className="w-6 h-6 text-indigo-600" />,
      emoji: '🗺️',
      bgGradient: 'from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100',
      borderColor: 'border-indigo-200 hover:border-indigo-400',
      badge: 'Tamil Nadu Heritage',
      guideVoiceEn: 'Explore Tamil Nadu districts, magnificent temples, silks, foods, stories and fun quizzes!',
      guideVoiceTa: 'தமிழ்நாடு மாவட்டங்களின் தனிச்சிறப்பு, கோவில்கள், பட்டு, சுவை உணவுகள், கதைகள் மற்றும் வினாடி வினா!',
      guideVoiceHi: 'तमिलनाडु के जिले, भव्य मंदिर, वस्त्र, प्रसिद्ध व्यंजन, सचित्र कहानियाँ और ज्ञान प्रश्नोत्तरी!',
    },
    {
      id: 'job_assistant',
      title: t.categories.jobAssistant,
      desc: t.categories.jobAssistantDesc,
      icon: <Briefcase className="w-6 h-6 text-teal-600" />,
      emoji: '💼',
      bgGradient: 'from-teal-50 to-emerald-50 hover:from-teal-100 hover:to-emerald-100',
      borderColor: 'border-teal-200 hover:border-teal-400',
      badge: 'Vocational Artisan',
      guideVoiceEn: 'Learn real jobs like block printing, candle making, bakery, garden care with videos, tool checklists, and pro etiquette!',
      guideVoiceTa: 'மர அச்சு, மெழுகுவர்த்தி, பேக்கரி, தோட்டக்கலை போன்ற தொழில்களை வீடியோ பாடங்கள், உபகரணங்கள் மற்றும் வழிகாட்டலுடன் சுயமாக கற்கலாம்!',
      guideVoiceHi: 'ब्लॉक प्रिंटिंग, मोमबत्ती बनाना, बेकरी, बागवानी जैसे कार्य वीडियो ट्यूटोरियल, सामग्री और पेशेवर शिष्टाचार के साथ सीखें!',
    },
    {
      id: 'emergency',
      title: t.categories.emergency,
      desc: t.categories.emergencyDesc,
      icon: <AlertTriangle className="w-6 h-6 text-red-600" />,
      emoji: '🚨',
      bgGradient: 'from-red-50 to-orange-50 hover:from-red-100 hover:to-orange-100',
      borderColor: 'border-red-200 hover:border-red-400',
      badge: 'Safety Siren',
      guideVoiceEn: 'Practice the emergency siren alarm and emergency caregiver contact card so you stay safe everywhere!',
      guideVoiceTa: 'அவசர சைரன் சத்தத்தை பழகி, பெற்றோர் தொடர்பு அட்டையுடன் எங்கும் பாதுகாப்பாக இருங்கள்!',
      guideVoiceHi: 'आपातकालीन सायरन और अभिभावक सहायता कार्ड का अभ्यास करें ताकि आप हमेशा सुरक्षित रहें!',
    },
  ];

  // Initial greeting speech when component mounts
  useEffect(() => {
    let textToSpeak = ob.selectBuddyTitle;
    if (language === 'ta') {
      textToSpeak = 'வணக்கம் செல்லமே! இன்று உங்களுக்கு எந்த கார்ட்டூன் நண்பரைப் பிடிக்கும்? ஒருவரை தேர்வு செய்யுங்கள்!';
    } else if (language === 'hi') {
      textToSpeak = 'नमस्ते प्यारे बच्चे! आज आपका पसंदीदा कार्टून साथी कौन सा है? किसी एक को चुनें!';
    }

    const timer = setTimeout(() => {
      speakAudio(textToSpeak);
    }, 400);

    return () => {
      clearTimeout(timer);
      stopSpeaking();
    };
  }, [language]);

  const speakAudio = (text: string) => {
    setIsSpeaking(true);
    speakText(text, {
      lang: language,
      rate: speechRate,
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  const handleBuddyPick = (buddy: CartoonBuddy) => {
    playGentleChime('success');
    onSelectBuddy(buddy);
    onSelectCategory('game_mode');
    onCompleteOnboarding();
  };

  const handleSubtopicClick = (adventure: typeof subtopicAdventures[0]) => {
    playGentleChime('click');
    let msg = `Let's explore ${adventure.title}!`;
    if (language === 'ta') {
      msg = `${adventure.title} பகுதியை தொடங்கலாம் வாருங்கள்!`;
    } else if (language === 'hi') {
      msg = `आइए ${adventure.title} शुरू करते हैं!`;
    }
    speakAudio(msg);

    onSelectCategory(adventure.id);
    onCompleteOnboarding();
  };

  const handleSubtopicPreviewVoice = (e: React.MouseEvent, adventure: typeof subtopicAdventures[0]) => {
    e.stopPropagation();
    playGentleChime('hint');
    const speech = language === 'ta' 
      ? adventure.guideVoiceTa 
      : language === 'hi' 
      ? adventure.guideVoiceHi 
      : adventure.guideVoiceEn;
    speakAudio(speech);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#EBF3F5]/95 backdrop-blur-md flex flex-col items-center justify-start p-4 sm:p-6 md:p-8 overflow-y-auto font-sans">
      {/* Top Header Bar */}
      <div className="w-full max-w-5xl flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-2xl shadow-md">
            {currentBuddy.emoji}
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-900 text-xs font-bold border border-teal-200">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span>Autism Child Companion AI</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">
              {step === 'choose_buddy' ? ob.selectBuddyTitle : ob.meetGuideTitle}
            </h1>
          </div>
        </div>

        {/* Action Controls: Audio Replay & Step Toggles */}
        <div className="flex items-center gap-2">
          {step === 'meet_ai_guide' && (
            <button
              onClick={() => {
                playGentleChime('click');
                setStep('choose_buddy');
              }}
              className="px-4 py-2 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm shadow-sm flex items-center gap-1.5 transition-all"
            >
              <RotateCcw className="w-4 h-4 text-slate-500" />
              <span>{t.changeBuddy}</span>
            </button>
          )}

          <button
            onClick={() => {
              if (isSpeaking) {
                stopSpeaking();
                setIsSpeaking(false);
              } else {
                const text = step === 'choose_buddy' 
                  ? ob.selectBuddyTitle 
                  : `${currentBuddy.greetingPhrase}. ${ob.subtopicSelectTitle}`;
                speakAudio(text);
              }
            }}
            className={`p-3 rounded-2xl border font-bold text-sm shadow-sm flex items-center gap-2 transition-all ${
              isSpeaking
                ? 'bg-amber-500 text-white border-amber-600 animate-pulse'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
            }`}
            title="Read text aloud"
          >
            {isSpeaking ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 text-amber-600" />}
            <span className="hidden sm:inline">{isSpeaking ? 'Stop Voice' : t.actions.listen}</span>
          </button>
        </div>
      </div>

      {/* STAGE 1: CHOOSE YOUR CARTOON BUDDY (GAME-INTRO STYLE) */}
      <AnimatePresence mode="wait">
        {step === 'choose_buddy' && (
          <motion.div
            key="choose_buddy_step"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="w-full max-w-5xl flex flex-col items-center"
          >
            {/* Friendly prompt box with large font */}
            <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-200 shadow-lg text-center mb-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/50 rounded-full blur-2xl pointer-events-none" />
              
              <p className="text-amber-700 font-bold uppercase tracking-wider text-xs sm:text-sm mb-2">
                🎮 Step 1: Select Your AI Adventure Buddy
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-3">
                {ob.selectBuddyTitle}
              </h2>
              <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
                {ob.selectBuddySubtitle}
              </p>
            </div>

            {/* 10 Cartoon Buddies Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6 w-full mb-8">
              {CARTOON_BUDDIES.map((buddy) => {
                const isSelected = currentBuddy.id === buddy.id;
                return (
                  <motion.button
                    key={buddy.id}
                    id={`buddy-card-${buddy.id}`}
                    whileHover={{ scale: 1.05, y: -4 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleBuddyPick(buddy)}
                    onMouseEnter={() => setHoveredBuddy(buddy)}
                    onMouseLeave={() => setHoveredBuddy(null)}
                    className={`relative p-5 rounded-3xl border-3 flex flex-col items-center justify-between text-center transition-all bg-white shadow-md hover:shadow-xl cursor-pointer ${
                      isSelected
                        ? 'border-amber-500 ring-4 ring-amber-200/80 bg-amber-50/50'
                        : 'border-slate-200 hover:border-amber-300'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2 bg-amber-500 text-white rounded-full p-1 shadow-sm">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    )}

                    {/* Animated Emoji Avatar */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-amber-100 to-orange-100 border-2 border-amber-200 flex items-center justify-center text-4xl sm:text-5xl mb-3 shadow-inner group-hover:rotate-6 transition-transform">
                      {buddy.emoji}
                    </div>

                    <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-1">
                      {buddy.name}
                    </h3>
                    <span className="text-xs font-bold text-amber-700 bg-amber-100/80 px-2.5 py-0.5 rounded-full mb-2">
                      {buddy.personality}
                    </span>
                    <p className="text-xs text-slate-500 font-medium line-clamp-2">
                      {buddy.tagline}
                    </p>

                    {/* Click CTA */}
                    <div className="mt-3 w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center justify-center gap-1 shadow-sm">
                      <span>Pick {buddy.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* STAGE 2: MEET YOUR AI GUIDE & SUBTOPIC ADVENTURE MENU */}
        {step === 'meet_ai_guide' && (
          <motion.div
            key="meet_ai_guide_step"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="w-full max-w-5xl flex flex-col items-center"
          >
            {/* AI Guide Hero Presentation Card */}
            <div className="w-full bg-gradient-to-r from-amber-50 via-white to-orange-50 rounded-[36px] p-6 sm:p-8 border-3 border-amber-300 shadow-xl mb-8 relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8">
                {/* Buddy Large Interactive Avatar */}
                <div className="relative shrink-0 flex flex-col items-center">
                  <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-[32px] bg-gradient-to-br from-amber-300 to-orange-400 border-4 border-white shadow-2xl flex items-center justify-center text-6xl sm:text-7xl animate-bounce">
                    {currentBuddy.emoji}
                  </div>
                  <div className="mt-3 px-4 py-1 rounded-full bg-amber-500 text-white text-xs sm:text-sm font-black shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Guide & Mentor</span>
                  </div>
                </div>

                {/* Speech Bubble / Parent-like guidance */}
                <div className="flex-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold mb-3">
                    <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                    <span>{currentBuddy.name} says with gentle love:</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3">
                    {language === 'ta'
                      ? `வணக்கம்! நான் உங்கள் AI நண்பன் ${currentBuddy.name}!`
                      : language === 'hi'
                      ? `नमस्ते! मैं आपका AI साथी ${currentBuddy.name} हूँ!`
                      : `Hello! I am your AI buddy ${currentBuddy.name}!`}
                  </h2>

                  <p className="text-slate-700 text-base sm:text-lg font-medium leading-relaxed mb-5 bg-white/80 p-4 rounded-2xl border border-amber-100 shadow-sm">
                    {language === 'ta'
                      ? `ஒரு பாசமான பெற்றோரைப் போல உங்களுக்கு உதவவும், பாதுகாக்கவும் நான் இங்கே இருக்கிறேன். இன்று நாம் 6 அற்புதமான சாகசப் பகுதிகளை கற்கலாம்! உங்களுக்கு எந்தப் பகுதி பிடிக்கும்?`
                      : language === 'hi'
                      ? `एक स्नेही माता-पिता की तरह, मैं आपको सिखाने और खुश रखने के लिए हमेशा यहाँ हूँ। नीचे दिए गए 6 विषयों में से अपनी पसंद का विषय चुनें!`
                      : `Just like a loving parent, I am here to guide you, protect you, and cheer you on! We have 6 exciting learning subtopics below. Which one would you love to explore first?`}
                  </p>

                  {/* AI Quick Buttons */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                    <button
                      onClick={onOpenChatModal}
                      className="px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-black text-sm shadow-md flex items-center gap-2 transition-all hover:scale-105"
                    >
                      <MessageSquareHeart className="w-4 h-4" />
                      <span>{ob.talkToAiBuddy}</span>
                    </button>

                    <button
                      onClick={() => {
                        speakAudio(
                          language === 'ta'
                            ? 'கீழே உள்ள 6 தலைப்புகளில் ஏதேனும் ஒன்றைத் தொட்டு பயிற்சியை உடனே தொடங்கலாம்!'
                            : language === 'hi'
                            ? 'नीचे दिए गए 6 विषयों में से किसी पर भी क्लिक करके सीधे अभ्यास शुरू करें!'
                            : 'Click on any of the 6 subtopic cards below to begin your adventure right away!'
                        );
                      }}
                      className="px-4 py-3 rounded-2xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-sm shadow-sm flex items-center gap-2"
                    >
                      <HelpCircle className="w-4 h-4 text-amber-600" />
                      <span>{ob.howToPlay}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* SUBTOPIC ADVENTURE CARDS SECTION */}
            <div className="w-full mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                  <span>🗺️</span>
                  <span>{ob.subtopicSelectTitle}</span>
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm font-medium">
                  {ob.subtopicSelectSubtitle}
                </p>
              </div>
            </div>

            {/* 6 Menu Subtopic Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 w-full mb-8">
              {subtopicAdventures.map((adventure) => (
                <motion.div
                  key={adventure.id}
                  id={`adventure-card-${adventure.id}`}
                  whileHover={{ scale: 1.03, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSubtopicClick(adventure)}
                  className={`cursor-pointer rounded-3xl p-6 border-2 bg-gradient-to-br ${adventure.bgGradient} ${adventure.borderColor} shadow-md hover:shadow-xl transition-all flex flex-col justify-between relative overflow-hidden group`}
                >
                  <div>
                    {/* Top Row: Icon + Badge + Audio Preview Button */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-slate-200 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                        {adventure.emoji}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-white/90 font-bold text-xs text-slate-700 border border-slate-200 shadow-xs">
                          {adventure.badge}
                        </span>

                        <button
                          onClick={(e) => handleSubtopicPreviewVoice(e, adventure)}
                          className="p-2 rounded-xl bg-white hover:bg-amber-100 text-amber-700 border border-slate-200 shadow-xs transition-colors"
                          title="Hear subtopic guide"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <h4 className="text-xl font-black text-slate-900 mb-2 group-hover:text-amber-700 transition-colors">
                      {adventure.title}
                    </h4>

                    <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">
                      {adventure.desc}
                    </p>
                  </div>

                  {/* Big Play / Start Adventure Button */}
                  <div className="w-full py-3 rounded-2xl bg-white group-hover:bg-slate-900 group-hover:text-white text-slate-800 font-black text-sm border border-slate-200 group-hover:border-slate-900 shadow-sm flex items-center justify-center gap-2 transition-all">
                    <Play className="w-4 h-4 fill-current" />
                    <span>{ob.startAdventure}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom Reminder */}
            <p className="text-center text-slate-500 text-xs sm:text-sm font-medium mb-6">
              💡 {ob.changeBuddyLater}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
