import React from 'react';
import { motion } from 'motion/react';
import { Volume2, Sparkles, Check, Heart, X } from 'lucide-react';
import { CARTOON_BUDDIES } from '../data/cartoonBuddies';
import { CartoonBuddy } from '../types';
import { speakText, playGentleChime } from '../utils/audio';

interface CartoonBuddyPickerProps {
  selectedBuddyId: string;
  onSelectBuddy: (buddy: CartoonBuddy) => void;
  onClose?: () => void;
  isModal?: boolean;
}

export const CartoonBuddyPicker: React.FC<CartoonBuddyPickerProps> = ({
  selectedBuddyId,
  onSelectBuddy,
  onClose,
  isModal = false
}) => {
  const handleBuddyClick = (buddy: CartoonBuddy) => {
    playGentleChime('click');
    speakText(buddy.greetingPhrase);
    onSelectBuddy(buddy);
  };

  const handleHearGreeting = (e: React.MouseEvent, buddy: CartoonBuddy) => {
    e.stopPropagation();
    playGentleChime('click');
    speakText(buddy.greetingPhrase);
  };

  const content = (
    <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 text-[#29324D]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#D9DCE5]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#EEF0FE] border border-[#5B5FEF]/30 flex items-center justify-center text-2xl shadow-xs">
            ✨
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#29324D] flex items-center gap-2">
              <span>Pick Your Practice Buddy</span>
            </h2>
            <p className="text-[#747B91] text-sm sm:text-base">
              Choose from 10 friendly cartoon companions to guide your social adventures!
            </p>
          </div>
        </div>

        {isModal && onClose && (
          <button
            onClick={onClose}
            className="p-3 rounded-2xl bg-white hover:bg-[#EEF0FE] text-[#747B91] hover:text-[#5B5FEF] border border-[#D9DCE5] transition-colors cursor-pointer"
            title="Close companion selector"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Grid of 10 Cartoon Characters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
        {CARTOON_BUDDIES.map((buddy) => {
          const isSelected = buddy.id === selectedBuddyId;
          return (
            <motion.div
              key={buddy.id}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              id={`buddy-card-${buddy.id}`}
              onClick={() => handleBuddyClick(buddy)}
              className={`relative cursor-pointer rounded-3xl p-4 flex flex-col items-center text-center transition-all border-2 ${
                isSelected
                  ? 'bg-white border-[#5B5FEF] shadow-sm ring-4 ring-[#5B5FEF]/20'
                  : 'bg-white border-[#D9DCE5] hover:border-[#5B5FEF]/50 shadow-xs'
              }`}
            >
              {/* Selected Check Pill */}
              {isSelected && (
                <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#5B5FEF] text-white flex items-center justify-center text-xs shadow-xs">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
              )}

              {/* Large Character Avatar Emoji */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#F7F5EF] border border-[#D9DCE5] flex items-center justify-center text-4xl sm:text-5xl shadow-inner mb-3">
                {buddy.emoji}
              </div>

              {/* Character Name & Title */}
              <h3 className="text-base sm:text-lg font-black text-[#29324D] mb-0.5">
                {buddy.name}
              </h3>
              <p className="text-xs text-[#747B91] font-medium line-clamp-1 mb-2">
                {buddy.title}
              </p>

              {/* Personality Tag */}
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold border mb-3 bg-[#EEF0FE] text-[#5B5FEF] border-[#5B5FEF]/20">
                {buddy.personality}
              </span>

              {/* Voice Sample Button */}
              <button
                type="button"
                onClick={(e) => handleHearGreeting(e, buddy)}
                className="mt-auto w-full py-1.5 px-2 rounded-xl bg-[#F7F5EF] hover:bg-[#EEF0FE] text-[#747B91] hover:text-[#5B5FEF] border border-[#D9DCE5] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                title={`Hear ${buddy.name}'s voice`}
              >
                <Volume2 className="w-3.5 h-3.5 text-[#5B5FEF]" />
                <span>Hear Voice</span>
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 bg-[#29324D]/60 flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#F7F5EF] rounded-[36px] border-2 border-[#D9DCE5] shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto"
        >
          {content}
        </motion.div>
      </div>
    );
  }

  return content;
};
