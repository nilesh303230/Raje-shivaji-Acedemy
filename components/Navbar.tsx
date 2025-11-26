import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen, Globe } from 'lucide-react';
import { UI_TEXT } from '../constants';
import { Language } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  setShowAdminLogin: (show: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, setShowAdminLogin }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = (key: string) => UI_TEXT[key] ? UI_TEXT[key][lang] : key;

  const navLinks = [
    { name: t('home'), href: '#home' },
    { name: t('about'), href: '#about' },
    { name: t('courses'), href: '#courses' },
    { name: t('results'), href: '#results' },
    { name: t('contact'), href: '#contact' },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'mr', label: 'मराठी' },
    { code: 'hi', label: 'हिंदी' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg py-2 border-b border-slate-800' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-heading text-white tracking-wide leading-none">
                RAJESHIVAJI
              </span>
              <span className="text-xs text-amber-500 font-bold tracking-[0.2em]">CAREER ACADEMY</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex items-baseline space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-300 hover:text-amber-400 hover:bg-white/5 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Language Selector */}
            <div className="relative">
              <button 
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center space-x-1 text-slate-300 hover:text-white px-3 py-2 rounded-md transition-colors"
              >
                <Globe size={18} />
                <span className="uppercase font-bold text-sm">{lang}</span>
              </button>
              
              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-slate-800 rounded-lg shadow-xl border border-slate-700 overflow-hidden py-1">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangMenuOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-slate-700 ${lang === l.code ? 'text-amber-500 font-bold' : 'text-slate-300'}`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-bold py-2.5 px-6 rounded-lg transition-all duration-200 transform hover:-translate-y-0.5 shadow-[0_4px_14px_0_rgba(245,158,11,0.39)]">
              {t('enroll')}
            </button>
          </div>

          <div className="lg:hidden flex items-center space-x-4">
            <button 
                onClick={() => setLang(lang === 'en' ? 'mr' : lang === 'mr' ? 'hi' : 'en')}
                className="text-slate-300 font-bold uppercase"
            >
                {lang}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-slate-300 hover:text-amber-500 block px-3 py-3 rounded-md text-base font-medium border-b border-slate-800/50"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 pb-2">
            <button className="w-full text-center bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-3 px-6 rounded-lg shadow-lg">
              {t('enroll')}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
