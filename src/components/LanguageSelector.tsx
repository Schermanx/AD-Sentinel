import React from 'react';
import { useLanguage, Language } from '../context/LanguageContext';
import { Globe, ChevronDown } from 'lucide-react';

interface LanguageSelectorProps {
  variant?: 'light' | 'dark' | 'glass';
  className?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ 
  variant = 'light',
  className = ''
}) => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const languages: { id: Language; label: string; flag: string; countryCode: string }[] = [
    { id: 'pt', label: 'Português (Brasil)', flag: '🇧🇷', countryCode: 'PT-BR' },
    { id: 'en', label: 'English (US/Global)', flag: '🇺🇸', countryCode: 'ENG' }
  ];

  const current = languages.find(l => l.id === language) || languages[0];

  const buttonStyle = {
    dark: 'bg-slate-800/80 hover:bg-slate-700/90 text-white border-slate-700 shadow-xs',
    glass: 'bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-md shadow-xs',
    light: 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200 shadow-xs'
  }[variant];

  return (
    <div className={`relative inline-block ${className}`} ref={menuRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${buttonStyle}`}
        title="Alterar Idioma / Switch Language"
        aria-label="Selecionar Idioma"
      >
        <span className="text-base leading-none select-none">{current.flag}</span>
        <span className="tracking-wide font-mono text-[11px]">{current.countryCode}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180 opacity-80' : 'opacity-50'}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-50 animate-in fade-in zoom-in-95">
          <div className="px-3 py-1.5 border-b border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono uppercase tracking-wider">
            <span>Idioma / Language</span>
            <Globe className="w-3 h-3 text-slate-400" />
          </div>
          {languages.map((l) => (
            <button
              key={l.id}
              onClick={() => {
                setLanguage(l.id);
                setIsOpen(false);
              }}
              className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                language === l.id 
                  ? 'bg-[#635BFF]/10 text-[#635BFF] font-bold' 
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <span className="text-lg leading-none">{l.flag}</span>
                <span className="font-semibold">{l.label}</span>
              </div>
              {language === l.id && (
                <span className="w-2 h-2 rounded-full bg-[#635BFF]"></span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
