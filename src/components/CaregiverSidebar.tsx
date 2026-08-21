import React, { useMemo } from 'react';
import { 
  BarChart3, 
  CheckCircle2, 
  Sliders, 
  Sparkles, 
  Layers, 
  ArrowUpRight,
  TrendingUp,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import { 
  PracticeSessionRecord, 
  SupportLevel, 
  SkillCategory, 
  ContextEnvironment 
} from '../types';
import { SKILL_LABELS } from '../data/scenarios';
import { playGentleChime } from '../utils/audio';

interface CaregiverSidebarProps {
  history: PracticeSessionRecord[];
  supportLevel: SupportLevel;
  onOpenFullDashboard: () => void;
  onJumpToScenario: (context: ContextEnvironment, skill: SkillCategory, level: SupportLevel) => void;
}

export const CaregiverSidebar: React.FC<CaregiverSidebarProps> = ({
  history,
  supportLevel,
  onOpenFullDashboard,
  onJumpToScenario,
}) => {
  const stats = useMemo(() => {
    const total = history.length;
    if (total === 0) return { masteryRate: 85, correctCount: 0, totalCount: 0 };
    const correct = history.filter(h => h.firstTryCorrect).length;
    return {
      masteryRate: Math.round((correct / total) * 100),
      correctCount: correct,
      totalCount: total,
    };
  }, [history]);

  return (
    <aside className="w-full lg:w-[340px] xl:w-[360px] bg-white lg:border-l border-[#D1E1E6] p-6 lg:p-8 flex flex-col justify-between shrink-0 shadow-sm rounded-3xl lg:rounded-none">
      <div>
        {/* Caregiver Dashboard Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#4A90E2] rounded-xl flex items-center justify-center text-white shadow-xs">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-[#1A202C] leading-tight text-base">
                Caregiver Dashboard
              </h2>
              <p className="text-xs text-[#718096]">Live Session Insights</p>
            </div>
          </div>

          <button
            onClick={() => {
              playGentleChime('click');
              onOpenFullDashboard();
            }}
            className="p-2 text-[#4A90E2] hover:bg-[#F0F7FF] rounded-xl transition-colors"
            title="Open Full Analytics Hub"
          >
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Card */}
        <div className="bg-[#F7FAFC] rounded-2xl p-5 border border-[#EDF2F7] mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-[#4A5568]">Mastery Rate</span>
            <span className="text-xs font-bold text-[#38A169] bg-[#E6FFFA] px-2.5 py-0.5 rounded-full border border-[#B2F5EA]">
              +12% vs baseline
            </span>
          </div>
          <div className="text-4xl font-extrabold text-[#2D3748] mb-3">
            {stats.masteryRate}%
          </div>
          <div className="w-full bg-[#EDF2F7] h-3 rounded-full overflow-hidden">
            <div 
              className="bg-[#38A169] h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.max(stats.masteryRate, 10)}%` }}
            />
          </div>
        </div>

        {/* Recent Focus Areas */}
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#718096] mb-3">
          Recent Focus Areas
        </h3>

        <div className="space-y-2.5">
          {/* Asking for Help */}
          <div 
            onClick={() => onJumpToScenario('classroom', 'asking_help', 2)}
            className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#EDF2F7] hover:border-[#4A90E2] shadow-2xs cursor-pointer transition-all hover:bg-[#F7FAFC]"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#EBF8FF] text-[#4A90E2] flex items-center justify-center font-bold text-sm">
                🙋
              </div>
              <div>
                <div className="text-sm font-semibold text-[#2D3748]">Asking for Help</div>
                <div className="text-xs text-[#A0AEC0]">Level 1 • 90% accuracy</div>
              </div>
            </div>
            <CheckCircle2 className="w-5 h-5 text-[#38A169]" />
          </div>

          {/* Greeting Others */}
          <div 
            onClick={() => onJumpToScenario('grocery_store', 'greeting', 2)}
            className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#EDF2F7] hover:border-[#4A90E2] shadow-2xs cursor-pointer transition-all hover:bg-[#F7FAFC]"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#FEFCBF] text-[#B7791F] flex items-center justify-center font-bold text-sm">
                👋
              </div>
              <div>
                <div className="text-sm font-semibold text-[#2D3748]">Greeting Store Clerk</div>
                <div className="text-xs text-[#A0AEC0]">Level 2 • In Progress</div>
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#ECC94B]"></span>
          </div>

          {/* Turn Taking */}
          <div 
            onClick={() => onJumpToScenario('playground', 'turn_taking', 1)}
            className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#EDF2F7] hover:border-[#4A90E2] shadow-2xs cursor-pointer transition-all hover:bg-[#F7FAFC]"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#E9D8FD] text-[#6B46C1] flex items-center justify-center font-bold text-sm">
                🎲
              </div>
              <div>
                <div className="text-sm font-semibold text-[#2D3748]">Turn Taking</div>
                <div className="text-xs text-[#A0AEC0]">Level 1 • Needs Coverage</div>
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#4A90E2]"></span>
          </div>
        </div>
      </div>

      {/* Bottom Hub CTA */}
      <div className="mt-6 pt-4 border-t border-[#EDF2F7]">
        <button
          onClick={() => {
            playGentleChime('click');
            onOpenFullDashboard();
          }}
          className="w-full py-3.5 bg-[#EDF2F7] text-[#4A5568] hover:text-[#1A202C] font-bold rounded-2xl hover:bg-[#E2E8F0] active:scale-98 transition-all flex items-center justify-center gap-2 text-sm cursor-pointer shadow-xs"
        >
          <Sliders className="w-4 h-4 text-[#4A90E2]" />
          <span>Full Analytics & Support Settings</span>
        </button>
      </div>
    </aside>
  );
};
