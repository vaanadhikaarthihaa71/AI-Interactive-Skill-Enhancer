import React from 'react';
import { Globe } from 'lucide-react';
import { AppLanguage } from '../types';
import { playGentleChime } from '../utils/audio';

interface LanguageSelectorProps {
  currentLanguage: AppLanguage;
  onSelectLanguage: (lang: AppLanguage) => void;
  variant?: 'pill' | 'header' | 'dropdown';
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  currentLanguage,
  onSelectLanguage,
  variant = 'header',
}) => {
  const languages: { code: AppLanguage; label: string; flag: string; nativeName: string }[] = [
    { code: 'en', label: 'English', flag: '🇬🇧', nativeName: 'English' },
    { code: 'ta', label: 'Tamil', flag: '🇮🇳', nativeName: 'தமிழ்' },
    { code: 'hi', label: 'Hindi', flag: '🇮🇳', nativeName: 'हिन्दी' },
  ];

  const handleSelect = (code: AppLanguage) => {
    playGentleChime('click');
    onSelectLanguage(code);
  };

  return (
    <div className="inline-flex items-center gap-1 bg-white/95 backdrop-blur-xs p-1 rounded-full border border-slate-300 shadow-xs">
      <div className="pl-2 pr-1 text-slate-500 flex items-center gap-1">
        <Globe className="w-3.5 h-3.5 text-blue-600" />
      </div>
      <div className="flex items-center gap-1">
        {languages.map((lang) => {
          const isSelected = currentLanguage === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => handleSelect(lang.code)}
              className={`py-1 px-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-xs scale-105'
                  : 'bg-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
              title={`Switch language to ${lang.label} (${lang.nativeName})`}
            >
              <span>{lang.flag}</span>
              <span>{lang.nativeName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
