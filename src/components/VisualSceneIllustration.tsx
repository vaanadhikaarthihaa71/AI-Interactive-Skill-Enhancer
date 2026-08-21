import React from 'react';
import { ContextEnvironment } from '../types';

interface VisualSceneIllustrationProps {
  contextId: ContextEnvironment;
  characterName: string;
  characterRole: string;
}

export const VisualSceneIllustration: React.FC<VisualSceneIllustrationProps> = ({
  contextId,
  characterName,
  characterRole,
}) => {
  if (contextId === 'classroom') {
    return (
      <div className="relative w-full h-36 sm:h-44 bg-gradient-to-b from-teal-50 to-emerald-100 rounded-2xl p-4 overflow-hidden border border-emerald-200/80 shadow-xs flex items-center justify-between">
        {/* Soft Background Decor */}
        <div className="absolute top-3 left-4 w-28 h-16 bg-emerald-800/10 rounded-lg border-2 border-dashed border-emerald-800/30 flex items-center justify-center">
          <span className="text-xs font-semibold text-emerald-900 tracking-wider">ABC 123 ✏️</span>
        </div>
        <div className="absolute top-2 right-6 w-16 h-20 bg-white/70 rounded-t-full border border-teal-200 flex items-center justify-center shadow-xs">
          <span className="text-xl">🪟</span>
        </div>

        {/* Scene Foreground Characters & Elements */}
        <div className="relative z-10 flex items-center gap-3 pl-2 sm:pl-6">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white border-2 border-emerald-400 flex items-center justify-center text-3xl shadow-sm">
            🎒
          </div>
          <div>
            <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-200 text-emerald-900 mb-1">
              Classroom Environment
            </span>
            <p className="text-sm sm:text-base font-bold text-slate-800">
              {characterName} <span className="text-xs font-normal text-slate-600">({characterRole})</span>
            </p>
          </div>
        </div>

        {/* Sensory calming badge */}
        <div className="relative z-10 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-emerald-200 text-xs font-medium text-emerald-900 shadow-xs hidden sm:flex items-center gap-1.5 mr-2">
          <span>🏫</span> Quiet Learning Space
        </div>
      </div>
    );
  }

  if (contextId === 'grocery_store') {
    return (
      <div className="relative w-full h-36 sm:h-44 bg-gradient-to-b from-amber-50 to-orange-100 rounded-2xl p-4 overflow-hidden border border-amber-200/80 shadow-xs flex items-center justify-between">
        {/* Soft Background Decor */}
        <div className="absolute top-2 left-6 flex gap-2 opacity-50">
          <div className="w-8 h-14 bg-amber-300 rounded-md border border-amber-400"></div>
          <div className="w-8 h-14 bg-orange-300 rounded-md border border-orange-400"></div>
          <div className="w-8 h-14 bg-yellow-300 rounded-md border border-yellow-400"></div>
        </div>
        <div className="absolute top-3 right-8 w-20 h-10 bg-white/60 rounded-lg border border-amber-300 flex items-center justify-center shadow-xs">
          <span className="text-xs font-bold text-amber-900">AISLE 4 🛒</span>
        </div>

        {/* Scene Foreground */}
        <div className="relative z-10 flex items-center gap-3 pl-2 sm:pl-6">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white border-2 border-amber-400 flex items-center justify-center text-3xl shadow-sm">
            🧺
          </div>
          <div>
            <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full bg-amber-200 text-amber-900 mb-1">
              Store Environment
            </span>
            <p className="text-sm sm:text-base font-bold text-slate-800">
              {characterName} <span className="text-xs font-normal text-slate-600">({characterRole})</span>
            </p>
          </div>
        </div>

        <div className="relative z-10 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-amber-200 text-xs font-medium text-amber-900 shadow-xs hidden sm:flex items-center gap-1.5 mr-2">
          <span>🛒</span> Public Community Place
        </div>
      </div>
    );
  }

  // Playground Environment
  return (
    <div className="relative w-full h-36 sm:h-44 bg-gradient-to-b from-sky-50 to-teal-100 rounded-2xl p-4 overflow-hidden border border-teal-200/80 shadow-xs flex items-center justify-between">
      {/* Background Decor */}
      <div className="absolute -bottom-4 -left-6 w-32 h-20 bg-teal-200/50 rounded-full"></div>
      <div className="absolute top-2 right-12 text-2xl opacity-70">
        ☀️ 🌳
      </div>

      {/* Scene Foreground */}
      <div className="relative z-10 flex items-center gap-3 pl-2 sm:pl-6">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white border-2 border-teal-400 flex items-center justify-center text-3xl shadow-sm">
          🛝
        </div>
        <div>
          <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full bg-teal-200 text-teal-900 mb-1">
            Playground Environment
          </span>
          <p className="text-sm sm:text-base font-bold text-slate-800">
            {characterName} <span className="text-xs font-normal text-slate-600">({characterRole})</span>
          </p>
        </div>
      </div>

      <div className="relative z-10 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-teal-200 text-xs font-medium text-teal-900 shadow-xs hidden sm:flex items-center gap-1.5 mr-2">
        <span>⚽</span> Outdoor Rec Space
      </div>
    </div>
  );
};
