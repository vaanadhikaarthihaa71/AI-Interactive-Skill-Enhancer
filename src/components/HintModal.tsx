import React from 'react';
import { Volume2, X, Check } from 'lucide-react';
import { playGentleChime, speakText } from '../utils/audio';

interface HintModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  steps: string[];
  visualCueEmoji: string;
  speechRate?: number;
}

export const HintModal: React.FC<HintModalProps> = ({
  isOpen,
  onClose,
  title,
  steps,
  visualCueEmoji,
  speechRate = 0.85,
}) => {
  if (!isOpen) return null;

  const handleReadSteps = () => {
    const speech = `Hint guide: ${title}. ${steps.map((s, idx) => `Step ${idx + 1}: ${s}`).join('. ')}`;
    speakText(speech, { rate: speechRate });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A202C]/40 backdrop-blur-xs transition-opacity">
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby="hint-modal-title"
        className="bg-white rounded-[32px] max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#D1E1E6] animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#EDF2F7]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF9EB] border border-[#F6E05E] flex items-center justify-center text-2xl">
              {visualCueEmoji || '💡'}
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B7791F]">Step-by-Step Guide</span>
              <h3 id="hint-modal-title" className="text-xl font-bold text-[#1A202C]">
                {title}
              </h3>
            </div>
          </div>

          <button
            onClick={() => {
              playGentleChime('click');
              onClose();
            }}
            className="p-2 text-[#718096] hover:text-[#1A202C] hover:bg-[#F7FAFC] rounded-full transition-colors"
            aria-label="Close hint guide"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Steps List */}
        <div className="my-6 space-y-3">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-4 bg-[#F7FAFC] rounded-2xl border border-[#EDF2F7] transition-all hover:bg-[#EDF2F7]"
            >
              <div className="w-8 h-8 rounded-full bg-[#4A90E2] text-white font-bold flex items-center justify-center shrink-0 shadow-xs text-sm">
                {idx + 1}
              </div>
              <p className="text-[#2D3748] text-base font-medium leading-relaxed pt-0.5">
                {step}
              </p>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            onClick={handleReadSteps}
            className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#F7FAFC] text-[#4A90E2] font-bold border border-[#D1E1E6] hover:bg-[#EBF8FF] active:scale-98 transition-all"
          >
            <Volume2 className="w-5 h-5 text-[#4A90E2]" />
            <span>Read Steps Aloud</span>
          </button>

          <button
            onClick={() => {
              playGentleChime('click');
              onClose();
            }}
            className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#38A169] hover:bg-[#2F855A] text-white font-bold shadow-md active:scale-[0.98] transition-all"
          >
            <Check className="w-5 h-5" />
            <span>I'm Ready to Try!</span>
          </button>
        </div>
      </div>
    </div>
  );
};

