import React, { useState } from 'react';
import { APP_TRANSLATIONS } from './constants';
import { Language, NameOriginResult } from './types';
import { fetchNameOrigin } from './services/geminiService';
import { ResultCard } from './components/ResultCard';

// Icons
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const LoadingSpinner = () => (
  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [searchTerm, setSearchTerm] = useState('');
  const [result, setResult] = useState<NameOriginResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = APP_TRANSLATIONS[language];

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchTerm.trim()) {
      setError(t.errorEmpty);
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await fetchNameOrigin(searchTerm, language);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError(t.errorGeneric);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'pt' : 'en';
    setLanguage(newLang);
    // Optionally clear result if language changes, or refetch.
    // For simplicity, let's clear result to prompt user to search in new language context.
    if (result) {
       setResult(null);
       setSearchTerm('');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 bg-[url('https://www.transparenttextures.com/patterns/cream-dust.png')]">
      
      {/* Top Bar / Language Switch */}
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8">
        <button 
          onClick={toggleLanguage}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full shadow-sm text-sm font-semibold text-slate-600 hover:text-emerald-600 hover:border-emerald-300 transition-all"
        >
          <span className={language === 'pt' ? 'text-emerald-600' : 'text-slate-400'}>PT</span>
          <span className="w-px h-4 bg-slate-200"></span>
          <span className={language === 'en' ? 'text-emerald-600' : 'text-slate-400'}>EN</span>
        </button>
      </div>

      <div className="max-w-3xl w-full flex flex-col items-center space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-in">
          <div className="inline-flex items-center justify-center p-3 bg-emerald-100 rounded-full mb-2">
            <span className="text-4xl">🇵🇹</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight serif-font">
            {t.title}
          </h1>
          <p className="text-lg sm:text-xl text-slate-500 max-w-lg mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Search Input */}
        <div className="w-full max-w-xl relative group z-10">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-200"></div>
            <form onSubmit={handleSearch} className="relative flex flex-col sm:flex-row gap-2 p-2 bg-white rounded-xl shadow-xl">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t.inputPlaceholder}
                className="w-full px-6 py-4 text-lg text-slate-800 placeholder-slate-400 bg-transparent border-none outline-none focus:ring-0 rounded-lg"
                autoFocus
              />
              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center justify-center gap-2 px-8 py-3 sm:py-0 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-all transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <LoadingSpinner />
                ) : (
                  <SearchIcon />
                )}
                <span className="whitespace-nowrap">
                  {isLoading ? t.buttonLoading : t.buttonSearch}
                </span>
              </button>
            </form>
        </div>

        {/* Error Message */}
        {error && (
          <div className="w-full max-w-lg p-4 bg-red-50 border border-red-100 text-red-600 rounded-lg flex items-center gap-3 animate-pulse">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        )}

        {/* Result Area */}
        <div className="w-full flex justify-center min-h-[200px]">
          {result ? (
             <ResultCard data={result} t={t} />
          ) : (
            !isLoading && !error && (
              <div className="text-center text-slate-400 mt-12 opacity-60">
                <div className="mb-4 flex justify-center">
                   <svg className="w-16 h-16 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                </div>
                <p>
                  {language === 'en' ? 'History awaits.' : 'A história aguarda.'}
                </p>
              </div>
            )
          )}
        </div>
      </div>
      
      {/* Simple Fade In Animation via inline style or just standard CSS if needed. Tailwind has animation utilities. */}
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
         @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;