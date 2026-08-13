import React, { useState, useRef, useEffect } from 'react';
import { useLanguage, Language } from '../context/LanguageContext';
import { Globe, ChevronDown, Check } from 'lucide-react';

interface LanguageSelectorProps {
  variant?: 'light' | 'dark' | 'glass';
  className?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ 
  variant = 'light',
  className = ''
}) => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener('click', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }, 10);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  const languages: { id: Language; label: string; flag: string; countryCode: string; nativeName: string }[] = [
    { id: 'pt', label: 'Português (Brasil)', flag: '🇧🇷', countryCode: 'PT-BR', nativeName: 'Português' },
    { id: 'en', label: 'English (US/Global)', flag: '🇺🇸', countryCode: 'ENG', nativeName: 'English' }
  ];

  const current = languages.find(l => l.id === language) || languages[0];

  const handleSelect = (langId: Language, e?: React.SyntheticEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setLanguage(langId);
    setIsOpen(false);
  };

  const buttonStyle = {
    dark: 'bg-slate-800/90 hover:bg-slate-700 text-white border-slate-700 shadow-sm',
    glass: 'bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-md shadow-sm',
    light: 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200 shadow-xs'
  }[variant];

  return (
    <div className={`relative inline-block text-left ${className}`} ref={menuRef}>
      <button
        id="lang-selector-toggle-btn"
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(prev => !prev);
        }}
        className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer select-none ${buttonStyle}`}
        title="Alterar Idioma / Switch Language"
        aria-label="Selecionar Idioma"
        aria-expanded={isOpen}
      >
        <span className="text-base leading-none select-none">{current.flag}</span>
        <span className="tracking-wide font-mono text-[11px]">{current.countryCode}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180 opacity-80' : 'opacity-50'}`} />
      </button>

      {isOpen && (
        <div 
          className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-2xl border border-slate-200 py-1.5 z-50 animate-in fade-in zoom-in-95 pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-3.5 py-2 border-b border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono uppercase tracking-wider select-none">
            <span>Idioma / Language</span>
            <Globe className="w-3.5 h-3.5 text-slate-400" />
          </div>

          <div className="p-1 space-y-0.5">
            {languages.map((l) => {
              const isSelected = language === l.id;
              return (
                <button
                  id={`lang-option-${l.id}`}
                  key={l.id}
                  type="button"
                  onMouseDown={(e) => handleSelect(l.id, e)}
                  onTouchStart={(e) => handleSelect(l.id, e)}
                  onClick={(e) => handleSelect(l.id, e)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs flex items-center justify-between transition-all cursor-pointer select-none ${
                    isSelected 
                      ? 'bg-[#635BFF]/10 text-[#635BFF] font-bold' 
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center space-x-3 pointer-events-none">
                    <span className="text-xl leading-none">{l.flag}</span>
                    <div>
                      <span className="font-semibold block leading-tight">{l.label}</span>
                      <span className="text-[10px] text-slate-400 block font-normal">{l.countryCode}</span>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-[#635BFF] text-white flex items-center justify-center pointer-events-none shadow-xs">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

