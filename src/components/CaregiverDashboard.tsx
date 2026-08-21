import React, { useMemo, useState } from 'react';
import { 
  BarChart3, 
  Award, 
  Lightbulb, 
  Compass, 
  Layers, 
  Settings, 
  RotateCcw, 
  ArrowRight,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { 
  PracticeSessionRecord, 
  CaregiverSettings, 
  SupportLevel, 
  SkillCategory, 
  ContextEnvironment 
} from '../types';
import { SKILL_LABELS, CONTEXT_LABELS } from '../data/scenarios';
import { playGentleChime } from '../utils/audio';

interface CaregiverDashboardProps {
  history: PracticeSessionRecord[];
  settings: CaregiverSettings;
  onUpdateSettings: (newSettings: Partial<CaregiverSettings>) => void;
  onReturnToPractice: () => void;
  onResetHistory: () => void;
  onJumpToScenario: (context: ContextEnvironment, skill: SkillCategory, level: SupportLevel) => void;
}

export const CaregiverDashboard: React.FC<CaregiverDashboardProps> = ({
  history,
  settings,
  onUpdateSettings,
  onReturnToPractice,
  onResetHistory,
  onJumpToScenario,
}) => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'recommendations' | 'settings'>('analytics');

  // Compute key analytics
  const stats = useMemo(() => {
    const totalSessions = history.length;
    if (totalSessions === 0) {
      return {
        overallMastery: 0,
        firstTryAccuracy: 0,
        totalHintsUsed: 0,
        levelDistribution: { 1: 0, 2: 0, 3: 0 },
        contextMastery: {
          classroom: { total: 0, correct: 0, rate: 0 },
          grocery_store: { total: 0, correct: 0, rate: 0 },
          playground: { total: 0, correct: 0, rate: 0 },
        },
        skillMastery: {} as Record<string, { total: number; correct: number; rate: number; hints: number }>,
      };
    }

    const firstTryCorrectCount = history.filter(h => h.firstTryCorrect).length;
    const totalHints = history.filter(h => h.hintUsed).length;

    // Support Level distribution
    const levelCounts = { 1: 0, 2: 0, 3: 0 };
    history.forEach(h => {
      if (h.supportLevel in levelCounts) {
        levelCounts[h.supportLevel as SupportLevel]++;
      }
    });

    const levelDistribution = {
      1: Math.round((levelCounts[1] / totalSessions) * 100),
      2: Math.round((levelCounts[2] / totalSessions) * 100),
      3: Math.round((levelCounts[3] / totalSessions) * 100),
    };

    // Context Environment breakdown
    const contextMap: Record<ContextEnvironment, { total: number; correct: number; rate: number }> = {
      classroom: { total: 0, correct: 0, rate: 0 },
      grocery_store: { total: 0, correct: 0, rate: 0 },
      playground: { total: 0, correct: 0, rate: 0 },
    };

    history.forEach(h => {
      if (contextMap[h.contextId]) {
        contextMap[h.contextId].total++;
        if (h.firstTryCorrect) contextMap[h.contextId].correct++;
      }
    });

    Object.keys(contextMap).forEach(key => {
      const c = contextMap[key as ContextEnvironment];
      c.rate = c.total > 0 ? Math.round((c.correct / c.total) * 100) : 0;
    });

    // Skill breakdown
    const skillMap: Record<string, { total: number; correct: number; rate: number; hints: number }> = {};
    history.forEach(h => {
      if (!skillMap[h.skillId]) {
        skillMap[h.skillId] = { total: 0, correct: 0, rate: 0, hints: 0 };
      }
      skillMap[h.skillId].total++;
      if (h.firstTryCorrect) skillMap[h.skillId].correct++;
      if (h.hintUsed) skillMap[h.skillId].hints++;
    });

    Object.keys(skillMap).forEach(k => {
      const s = skillMap[k];
      s.rate = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
    });

    const overallMastery = Math.round((firstTryCorrectCount / totalSessions) * 100);

    return {
      overallMastery,
      firstTryAccuracy: overallMastery,
      totalHintsUsed: totalHints,
      levelDistribution,
      contextMastery: contextMap,
      skillMastery: skillMap,
    };
  }, [history]);

  // Generate contextual recommendations based on performance
  const recommendations = useMemo(() => {
    const recs: Array<{
      title: string;
      reason: string;
      targetContext: ContextEnvironment;
      targetSkill: SkillCategory;
      suggestedLevel: SupportLevel;
      actionLabel: string;
      badgeType: 'urgent' | 'growth' | 'mastery';
    }> = [];

    const groceryStoreRate = stats.contextMastery.grocery_store.rate;
    const classroomRate = stats.contextMastery.classroom.rate;

    if (classroomRate > 70 && groceryStoreRate < 70) {
      recs.push({
        title: 'Generalize "Asking for Help" to Public Grocery Store',
        reason: `Classroom mastery is strong (${classroomRate}%), but Grocery Store accuracy is currently lower (${groceryStoreRate}%). Practicing with store clerks builds community independence.`,
        targetContext: 'grocery_store',
        targetSkill: 'asking_help',
        suggestedLevel: 2,
        actionLabel: 'Practice Grocery Scenario',
        badgeType: 'growth',
      });
    }

    const playgroundTotal = stats.contextMastery.playground.total;
    if (playgroundTotal < 2) {
      recs.push({
        title: 'Expand to Playground Outdoor Interactions',
        reason: 'Few sessions recorded in the Playground environment. Outdoor turn-taking and safety skills are key for social play.',
        targetContext: 'playground',
        targetSkill: 'greeting',
        suggestedLevel: 1,
        actionLabel: 'Practice Playground Scenario',
        badgeType: 'urgent',
      });
    }

    if (stats.overallMastery >= 80 && stats.levelDistribution[3] < 30) {
      recs.push({
        title: 'Ready for Level 3 (Independent Fading)',
        reason: `High overall accuracy (${stats.overallMastery}%). The learner is ready to attempt scenarios with visual hints faded out.`,
        targetContext: 'classroom',
        targetSkill: 'turn_taking',
        suggestedLevel: 3,
        actionLabel: 'Try Independent Mode',
        badgeType: 'mastery',
      });
    }

    if (recs.length === 0) {
      recs.push({
        title: 'Continuous Generalization Routine',
        reason: 'Rotate practice between Classroom and Grocery Store to reinforce emotional regulation and polite turn taking across settings.',
        targetContext: 'classroom',
        targetSkill: 'handling_frustration',
        suggestedLevel: 2,
        actionLabel: 'Practice Classroom Scenario',
        badgeType: 'growth',
      });
    }

    return recs;
  }, [stats]);

  return (
    <div className="w-full max-w-5xl mx-auto pb-12">
      {/* Top Header Card */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 shadow-sm border border-[#D1E1E6] mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#4A90E2] text-white flex items-center justify-center shadow-xs">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1A202C]">
              Caregiver & Therapist Dashboard
            </h2>
            <p className="text-xs sm:text-sm text-[#718096] font-medium">
              Progress tracking for learner: <span className="font-bold text-[#4A90E2]">{settings.childName || 'Learner'}</span>
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            playGentleChime('click');
            onReturnToPractice();
          }}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#4A90E2] hover:bg-[#3182CE] text-white font-bold text-sm shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <span>Return to Child Practice</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Pills */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-[#D1E1E6] pb-3">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'analytics'
              ? 'bg-[#4A90E2] text-white shadow-xs'
              : 'bg-white text-[#4A5568] border border-[#D1E1E6] hover:bg-[#F7FAFC]'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Skill Analytics</span>
        </button>

        <button
          onClick={() => setActiveTab('recommendations')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'recommendations'
              ? 'bg-[#4A90E2] text-white shadow-xs'
              : 'bg-white text-[#4A5568] border border-[#D1E1E6] hover:bg-[#F7FAFC]'
          }`}
        >
          <Lightbulb className="w-4 h-4" />
          <span>Next Steps & Recommendations</span>
          <span className="ml-1 px-2 py-0.5 text-xs rounded-full bg-[#FFF9EB] text-[#B7791F] border border-[#F6E05E] font-bold">
            {recommendations.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'settings'
              ? 'bg-[#4A90E2] text-white shadow-xs'
              : 'bg-white text-[#4A5568] border border-[#D1E1E6] hover:bg-[#F7FAFC]'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Sensory & Voice Settings</span>
        </button>
      </div>

      {/* TAB 1: ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          {/* Top 3 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* 1. Overall Skill Mastery */}
            <div className="bg-white rounded-3xl p-6 border border-[#D1E1E6] shadow-xs">
              <div className="flex items-center justify-between text-[#718096] mb-3">
                <span className="text-xs font-bold uppercase tracking-wider">Overall Mastery</span>
                <Award className="w-5 h-5 text-[#38A169]" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-[#1A202C]">{stats.overallMastery}%</span>
                <span className="text-xs font-bold text-[#38A169]">First-try accuracy</span>
              </div>
              <div className="w-full bg-[#EDF2F7] h-3 rounded-full mt-4 overflow-hidden">
                <div 
                  className="bg-[#38A169] h-full rounded-full transition-all duration-500"
                  style={{ width: `${stats.overallMastery}%` }}
                />
              </div>
            </div>

            {/* 2. Independence Level Breakdown */}
            <div className="bg-white rounded-3xl p-6 border border-[#D1E1E6] shadow-xs">
              <div className="flex items-center justify-between text-[#718096] mb-3">
                <span className="text-xs font-bold uppercase tracking-wider">Support Fading</span>
                <Layers className="w-5 h-5 text-[#4A90E2]" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-[#1A202C]">{stats.levelDistribution[3]}%</span>
                <span className="text-xs font-bold text-[#4A90E2]">Independent</span>
              </div>
              <div className="flex gap-1.5 mt-4 text-xs font-bold">
                <span className="text-[#B7791F] bg-[#FFF9EB] px-2.5 py-1 rounded-lg border border-[#F6E05E]">L1: {stats.levelDistribution[1]}%</span>
                <span className="text-[#2B6CB0] bg-[#EBF8FF] px-2.5 py-1 rounded-lg border border-[#BEE3F8]">L2: {stats.levelDistribution[2]}%</span>
                <span className="text-[#22543D] bg-[#F0FFF4] px-2.5 py-1 rounded-lg border border-[#9AE6B4]">L3: {stats.levelDistribution[3]}%</span>
              </div>
            </div>

            {/* 3. Total Hints Used */}
            <div className="bg-white rounded-3xl p-6 border border-[#D1E1E6] shadow-xs">
              <div className="flex items-center justify-between text-[#718096] mb-3">
                <span className="text-xs font-bold uppercase tracking-wider">Total Hints Used</span>
                <Lightbulb className="w-5 h-5 text-[#ECC94B]" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-[#1A202C]">{stats.totalHintsUsed}</span>
                <span className="text-xs font-semibold text-[#718096]">Across {history.length} attempts</span>
              </div>
              <p className="text-xs text-[#A0AEC0] mt-4 font-medium">
                Decreasing hints indicates growing self-confidence.
              </p>
            </div>
          </div>

          {/* Context Generalization Performance */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D1E1E6] shadow-xs">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-[#1A202C]">
                  Context Generalization Performance
                </h3>
                <p className="text-xs text-[#718096]">
                  Comparing accuracy of identical social skills across different real-world settings
                </p>
              </div>
              <Compass className="w-6 h-6 text-[#4A90E2]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Classroom */}
              <div className="p-5 rounded-2xl bg-[#F7FAFC] border border-[#EDF2F7]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 font-bold text-[#2D3748] text-sm">
                    <span>🏫</span> Classroom Setting
                  </div>
                  <span className="text-lg font-black text-[#38A169]">{stats.contextMastery.classroom.rate}%</span>
                </div>
                <div className="w-full bg-[#EDF2F7] h-2.5 rounded-full overflow-hidden mb-2">
                  <div 
                    className="bg-[#38A169] h-full rounded-full" 
                    style={{ width: `${stats.contextMastery.classroom.rate}%` }} 
                  />
                </div>
                <span className="text-xs text-[#718096]">
                  {stats.contextMastery.classroom.correct} / {stats.contextMastery.classroom.total} scenarios mastered
                </span>
              </div>

              {/* Grocery Store */}
              <div className="p-5 rounded-2xl bg-[#F7FAFC] border border-[#EDF2F7]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 font-bold text-[#2D3748] text-sm">
                    <span>🛒</span> Grocery Store
                  </div>
                  <span className="text-lg font-black text-[#4A90E2]">{stats.contextMastery.grocery_store.rate}%</span>
                </div>
                <div className="w-full bg-[#EDF2F7] h-2.5 rounded-full overflow-hidden mb-2">
                  <div 
                    className="bg-[#4A90E2] h-full rounded-full" 
                    style={{ width: `${stats.contextMastery.grocery_store.rate}%` }} 
                  />
                </div>
                <span className="text-xs text-[#718096]">
                  {stats.contextMastery.grocery_store.correct} / {stats.contextMastery.grocery_store.total} scenarios mastered
                </span>
              </div>

              {/* Playground */}
              <div className="p-5 rounded-2xl bg-[#F7FAFC] border border-[#EDF2F7]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 font-bold text-[#2D3748] text-sm">
                    <span>🛝</span> Playground
                  </div>
                  <span className="text-lg font-black text-[#805AD5]">{stats.contextMastery.playground.rate}%</span>
                </div>
                <div className="w-full bg-[#EDF2F7] h-2.5 rounded-full overflow-hidden mb-2">
                  <div 
                    className="bg-[#805AD5] h-full rounded-full" 
                    style={{ width: `${stats.contextMastery.playground.rate}%` }} 
                  />
                </div>
                <span className="text-xs text-[#718096]">
                  {stats.contextMastery.playground.correct} / {stats.contextMastery.playground.total} scenarios mastered
                </span>
              </div>
            </div>
          </div>

          {/* Detailed Skill Breakdown */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D1E1E6] shadow-xs">
            <h3 className="text-lg font-bold text-[#1A202C] mb-4">
              Skill-by-Skill Competency Logs
            </h3>
            <div className="divide-y divide-[#EDF2F7]">
              {Object.keys(SKILL_LABELS).map(skillKey => {
                const skill = SKILL_LABELS[skillKey as SkillCategory];
                const skillStat = stats.skillMastery[skillKey] || { total: 0, correct: 0, rate: 0, hints: 0 };

                return (
                  <div key={skillKey} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#2D3748] text-base">
                          {skill.title}
                        </span>
                      </div>
                      <p className="text-xs text-[#718096]">
                        {skill.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 self-end sm:self-auto">
                      <div className="text-right">
                        <span className="text-sm font-bold text-[#1A202C]">{skillStat.rate}% accuracy</span>
                        <p className="text-xs text-[#A0AEC0]">
                          {skillStat.hints} hints in {skillStat.total} attempts
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          playGentleChime('click');
                          onJumpToScenario('classroom', skillKey as SkillCategory, 2);
                        }}
                        className="px-4 py-2 rounded-xl bg-[#F7FAFC] hover:bg-[#EDF2F7] text-[#4A5568] font-bold text-xs border border-[#EDF2F7] transition-all"
                      >
                        Practice
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: RECOMMENDATIONS */}
      {activeTab === 'recommendations' && (
        <div className="space-y-4">
          <div className="bg-[#EBF8FF] border border-[#BEE3F8] rounded-3xl p-5 text-[#2B6CB0] text-sm flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#3182CE] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Adaptive Coaching Insights:</span> The engine automatically analyzes mastery differences across physical environments (Classroom vs. Grocery Store vs. Playground) to prevent context-bound learning.
            </div>
          </div>

          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl p-6 border border-[#D1E1E6] shadow-xs flex flex-col sm:flex-row items-start justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      rec.badgeType === 'urgent' 
                        ? 'bg-rose-100 text-rose-800 border border-rose-200'
                        : rec.badgeType === 'mastery'
                        ? 'bg-[#F0FFF4] text-[#22543D] border border-[#9AE6B4]'
                        : 'bg-[#FFF9EB] text-[#B7791F] border border-[#F6E05E]'
                    }`}>
                      {rec.badgeType === 'urgent' ? 'Needs Coverage' : rec.badgeType === 'mastery' ? 'Level Progression' : 'Generalization Target'}
                    </span>
                    <h4 className="text-base font-bold text-[#1A202C]">
                      {rec.title}
                    </h4>
                  </div>

                  <p className="text-sm text-[#4A5568] leading-relaxed">
                    {rec.reason}
                  </p>

                  <div className="flex items-center gap-2 text-xs font-medium text-[#718096] pt-1">
                    <span>Target: {CONTEXT_LABELS[rec.targetContext].title} {CONTEXT_LABELS[rec.targetContext].emoji}</span>
                    <span>•</span>
                    <span>Suggested: Level {rec.suggestedLevel}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    playGentleChime('click');
                    onJumpToScenario(rec.targetContext, rec.targetSkill, rec.suggestedLevel);
                  }}
                  className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#4A90E2] hover:bg-[#3182CE] text-white font-bold text-sm shadow-sm transition-all"
                >
                  <span>{rec.actionLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: SETTINGS */}
      {activeTab === 'settings' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D1E1E6] shadow-xs space-y-6">
          <h3 className="text-lg font-bold text-[#1A202C] border-b border-[#EDF2F7] pb-3">
            Sensory, TTS & Support Customization
          </h3>

          {/* Child Name */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#4A5568] uppercase tracking-wider">
              Learner's Name:
            </label>
            <input
              type="text"
              value={settings.childName}
              onChange={(e) => onUpdateSettings({ childName: e.target.value })}
              className="w-full sm:w-80 px-4 py-2.5 rounded-xl border border-[#D1E1E6] text-[#2D3748] text-sm focus:border-[#4A90E2] focus:ring-1 focus:ring-[#4A90E2] outline-none"
              placeholder="e.g. Liam, Alex"
            />
          </div>

          {/* Speech Rate Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-[#4A5568] uppercase tracking-wider">
              <span>Text-To-Speech Reading Speed:</span>
              <span className="text-[#4A90E2]">{settings.speechRate}x ({settings.speechRate <= 0.8 ? 'Gentle / Slow' : 'Standard'})</span>
            </div>
            <input
              type="range"
              min="0.6"
              max="1.1"
              step="0.05"
              value={settings.speechRate}
              onChange={(e) => onUpdateSettings({ speechRate: parseFloat(e.target.value) })}
              className="w-full h-2.5 bg-[#EDF2F7] rounded-lg appearance-none cursor-pointer accent-[#4A90E2]"
            />
            <p className="text-xs text-[#A0AEC0]">
              Slower speech rates allow children with processing delays time to absorb each sentence.
            </p>
          </div>

          {/* Sound Effects Toggle */}
          <div className="flex items-center justify-between pt-2">
            <div>
              <span className="text-sm font-bold text-[#2D3748]">Calm Audio Chimes</span>
              <p className="text-xs text-[#718096]">Play gentle harmonic sine chimes on correct choices</p>
            </div>
            <button
              onClick={() => onUpdateSettings({ soundEffectsEnabled: !settings.soundEffectsEnabled })}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
                settings.soundEffectsEnabled ? 'bg-[#4A90E2]' : 'bg-[#CBD5E0]'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                  settings.soundEffectsEnabled ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Reset Logs Action */}
          <div className="pt-6 border-t border-[#EDF2F7] flex items-center justify-between">
            <div>
              <span className="text-sm font-bold text-rose-800">Reset Session Analytics</span>
              <p className="text-xs text-[#718096]">Clears current practice attempt records</p>
            </div>

            <button
              onClick={() => {
                if (window.confirm('Reset all practice session statistics for a new session?')) {
                  onResetHistory();
                }
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Records</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

