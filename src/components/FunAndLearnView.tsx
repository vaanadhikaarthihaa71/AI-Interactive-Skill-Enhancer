import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, 
  Sparkles, 
  Check, 
  RotateCcw, 
  Eye, 
  Layers, 
  HelpCircle, 
  Menu, 
  Star,
  CheckCircle2
} from 'lucide-react';
import { VisualVocabCard, FunLearnCategory, AppLanguage, CartoonBuddy } from '../types';
import { FUN_LEARN_CATEGORIES, VISUAL_VOCAB_CARDS } from '../data/funAndLearn';
import { TRANSLATIONS } from '../data/translations';
import { speakText, stopSpeaking, playGentleChime } from '../utils/audio';

interface FunAndLearnViewProps {
  language: AppLanguage;
  buddy: CartoonBuddy;
  onRewardStar: () => void;
  onOpenBuddyPicker: () => void;
  speechRate?: number;
  onToggleMenu?: () => void;
}

export const FunAndLearnView: React.FC<FunAndLearnViewProps> = ({
  language,
  buddy,
  onRewardStar,
  onOpenBuddyPicker,
  speechRate = 0.85,
  onToggleMenu,
}) => {
  const [activeCategory, setActiveCategory] = useState<FunLearnCategory | 'all'>('all');
  const [activeMode, setActiveMode] = useState<'flashcards' | 'quiz'>('flashcards');
  const [selectedCardId, setSelectedCardId] = useState<string>(VISUAL_VOCAB_CARDS[0].id);

  // Quiz State
  const [quizCardIdx, setQuizCardIdx] = useState<number>(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(null);
  const [isQuizCorrect, setIsQuizCorrect] = useState<boolean | null>(null);
  const [quizScore, setQuizScore] = useState<number>(0);

  const t = TRANSLATIONS[language];

  // Filtered Cards
  const filteredCards = activeCategory === 'all' 
    ? VISUAL_VOCAB_CARDS 
    : VISUAL_VOCAB_CARDS.filter(c => c.category === activeCategory);

  const currentCard = VISUAL_VOCAB_CARDS.find(c => c.id === selectedCardId) || VISUAL_VOCAB_CARDS[0];

  // Quiz Target Card
  const currentQuizCard = filteredCards[quizCardIdx % filteredCards.length] || VISUAL_VOCAB_CARDS[0];

  // Generate 3 unique options for Quiz mode (1 correct + 2 distractors)
  const quizOptions = React.useMemo(() => {
    const distractors = VISUAL_VOCAB_CARDS.filter(c => c.id !== currentQuizCard.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 2);

    const pool = [currentQuizCard, ...distractors].sort(() => 0.5 - Math.random());
    return pool;
  }, [currentQuizCard.id, quizCardIdx]);

  // Pronounce Card Name & Real World Sound
  const handlePronounceCard = (card: VisualVocabCard) => {
    stopSpeaking();
    playGentleChime('click');
    
    const cardName = card.name[language] || card.name.en;
    const context = card.realWorldContext[language] || card.realWorldContext.en;
    const spoken = `${cardName}. ${context}`;

    speakText(spoken, { lang: language, rate: speechRate });
  };

  const handleSelectQuizOption = (optionCard: VisualVocabCard) => {
    stopSpeaking();
    setSelectedQuizOption(optionCard.id);

    const isMatch = optionCard.id === currentQuizCard.id;
    setIsQuizCorrect(isMatch);

    const spokenName = optionCard.name[language] || optionCard.name.en;

    if (isMatch) {
      playGentleChime('success');
      setQuizScore(prev => prev + 1);
      onRewardStar();
      speakText(`${t.funLearnUI.greatJob} ${spokenName}!`, { lang: language, rate: speechRate });
    } else {
      playGentleChime('click');
      speakText(spokenName, { lang: language, rate: speechRate });
    }
  };

  const handleNextQuizQuestion = () => {
    stopSpeaking();
    setSelectedQuizOption(null);
    setIsQuizCorrect(null);
    setQuizCardIdx(prev => prev + 1);
    playGentleChime('click');
  };

  return (
    <div className="space-y-6">
      {/* Top Header Row with Category Title & Menu Button */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {onToggleMenu && (
            <button
              type="button"
              onClick={onToggleMenu}
              className="p-2.5 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 shadow-2xs text-slate-700 font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all shrink-0"
              title="Open Categories Menu"
            >
              <Menu className="w-4 h-4 text-emerald-600" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-widest font-bold text-emerald-600">
                {t.categories.funAndLearn}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black text-[10px] uppercase tracking-wider">
                Visual to Word Conversion
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {t.funLearnUI.title} 🎨
            </h1>
          </div>
        </div>

        {/* Mode Switcher: Flashcards vs Match Quiz */}
        <div className="flex items-center bg-white p-1 rounded-2xl border border-slate-200 shadow-2xs">
          <button
            type="button"
            onClick={() => {
              setActiveMode('flashcards');
              playGentleChime('click');
            }}
            className={`py-1.5 px-3 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeMode === 'flashcards'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{t.funLearnUI.seeAndSay}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveMode('quiz');
              playGentleChime('click');
            }}
            className={`py-1.5 px-3 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeMode === 'quiz'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.funLearnUI.matchGame}</span>
          </button>
        </div>
      </div>

      {/* Category Pills Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          className={`py-2 px-3.5 rounded-2xl text-xs font-black whitespace-nowrap transition-all border cursor-pointer ${
            activeCategory === 'all'
              ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          🌟 All Visuals ({VISUAL_VOCAB_CARDS.length})
        </button>

        {FUN_LEARN_CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`py-2 px-3.5 rounded-2xl text-xs font-black whitespace-nowrap transition-all border flex items-center gap-1.5 cursor-pointer ${
                isSelected
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{cat.emoji}</span>
              <span>{cat.label[language] || cat.label.en}</span>
            </button>
          );
        })}
      </div>

      {/* MODE 1: "SEE, HEAR & SAY" FLASHCARD EXPLORER */}
      {activeMode === 'flashcards' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Visual Image Hero Showcase (Left / Top) */}
          <div className="lg:col-span-7 bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 border border-slate-200 shadow-lg flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider">
                Visual Image Focus
              </span>

              <button
                type="button"
                onClick={() => handlePronounceCard(currentCard)}
                className="py-2 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>{t.actions.listen}</span>
              </button>
            </div>

            {/* Giant Visual Emoji Picture Canvas */}
            <div className="w-full py-8 sm:py-12 bg-gradient-to-b from-slate-50 to-emerald-50/40 rounded-3xl border-2 border-dashed border-emerald-200 flex flex-col items-center justify-center text-center space-y-3">
              <motion.div
                key={currentCard.id}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="text-8xl sm:text-9xl drop-shadow-md select-none transform hover:scale-105 transition-transform"
              >
                {currentCard.imageEmoji}
              </motion.div>

              <p className="text-xs text-emerald-700 font-bold tracking-wide">
                {t.funLearnUI.tapToHearName}
              </p>
            </div>

            {/* Direct Converted Name Display */}
            <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200 space-y-2">
              <div className="text-[11px] font-black text-emerald-800 uppercase tracking-wider">
                Appropriate Name for This Visual:
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                {currentCard.name[language] || currentCard.name.en}
              </h2>

              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 pt-1">
                <span className="text-emerald-700 font-black">{t.funLearnUI.phoneticSound}</span>
                <span className="bg-white px-2.5 py-1 rounded-lg border border-emerald-100 font-mono text-emerald-900">
                  {currentCard.phoneticOrSound[language] || currentCard.phoneticOrSound.en}
                </span>
              </div>

              <p className="text-xs sm:text-sm font-medium text-slate-700 pt-1 leading-relaxed">
                {currentCard.realWorldContext[language] || currentCard.realWorldContext.en}
              </p>
            </div>
          </div>

          {/* Grid of All Visual Cards in Category (Right / Bottom) */}
          <div className="lg:col-span-5 bg-white rounded-[32px] sm:rounded-[40px] p-5 sm:p-6 border border-slate-200 shadow-md space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                Select Any Visual Card ({filteredCards.length})
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[500px] overflow-y-auto pr-1">
              {filteredCards.map((card) => {
                const isSelected = card.id === currentCard.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      setSelectedCardId(card.id);
                      handlePronounceCard(card);
                    }}
                    className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-1 ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-sm scale-102 font-black'
                        : 'border-slate-100 bg-slate-50/80 hover:bg-emerald-50/50 hover:border-emerald-200 text-slate-700'
                    }`}
                  >
                    <span className="text-4xl py-1">{card.imageEmoji}</span>
                    <span className="text-xs font-black line-clamp-1 leading-tight">
                      {card.name[language] || card.name.en}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: VISUAL-TO-NAME QUIZ / MATCH GAME */}
      {activeMode === 'quiz' && (
        <div className="bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 border border-slate-200 shadow-lg max-w-3xl mx-auto space-y-8">
          {/* Quiz Score & Question Counter */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-emerald-600">
                Visual Image Matcher Quiz
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                {t.funLearnUI.whichNameMatches}
              </h2>
            </div>

            <div className="flex items-center gap-2 bg-amber-50 px-3 py-1.5 rounded-2xl border border-amber-200">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-xs font-black text-amber-900">
                {quizScore} Matches
              </span>
            </div>
          </div>

          {/* Center Visual Target */}
          <div className="w-full py-10 bg-gradient-to-b from-emerald-50/60 to-teal-50/60 rounded-3xl border-2 border-emerald-300 flex flex-col items-center justify-center text-center space-y-2 shadow-inner">
            <motion.div
              key={currentQuizCard.id}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="text-8xl sm:text-9xl drop-shadow-md select-none"
            >
              {currentQuizCard.imageEmoji}
            </motion.div>
            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider pt-2">
              Look at this picture carefully
            </div>
          </div>

          {/* 3 Name Matching Choice Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {quizOptions.map((opt) => {
              const isSelected = selectedQuizOption === opt.id;
              const isCorrectMatch = opt.id === currentQuizCard.id;

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectQuizOption(opt)}
                  className={`p-4 rounded-2xl border-2 text-center font-black transition-all flex flex-col items-center justify-center space-y-2 cursor-pointer ${
                    isSelected
                      ? isCorrectMatch
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-md scale-102'
                        : 'border-red-400 bg-red-50 text-red-900'
                      : 'border-slate-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/40 text-slate-800'
                  }`}
                >
                  <span className="text-base sm:text-lg font-black leading-snug">
                    {opt.name[language] || opt.name.en}
                  </span>

                  {isSelected && (
                    <div className="pt-1">
                      {isCorrectMatch ? (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                          <Check className="w-3 h-3" /> Match!
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-red-400 text-white text-[10px] font-black uppercase tracking-wider">
                          Try Again
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Next Question Navigation */}
          {selectedQuizOption && (
            <div className="flex items-center justify-end pt-2">
              <button
                type="button"
                onClick={handleNextQuizQuestion}
                className="py-3 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm flex items-center gap-2 shadow-md shadow-emerald-600/20 cursor-pointer transition-all"
              >
                <span>Next Visual Picture ➡️</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
