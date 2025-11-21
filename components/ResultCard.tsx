import React from 'react';
import { NameOriginResult, Translation } from '../types';

interface ResultCardProps {
  data: NameOriginResult;
  t: Translation;
}

export const ResultCard: React.FC<ResultCardProps> = ({ data, t }) => {
  return (
    <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden transform transition-all duration-500 ease-out animate-fade-in-up">
      {/* Header of the card */}
      <div className="bg-slate-50/80 p-8 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div className="text-5xl shadow-sm bg-white p-3 rounded-2xl w-20 h-20 flex items-center justify-center border border-slate-100 shrink-0">
          {data.emoji}
        </div>
        <div className="flex-grow">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 serif-font tracking-wide mb-2">
            {data.name}
          </h2>
          
          {/* Main Influence - Highlighted */}
          <div>
             <span className="text-slate-400 text-xs font-bold uppercase tracking-widest block mb-1">
               {t.labelInfluence}
             </span>
             <div className="inline-block bg-emerald-100/80 text-emerald-900 px-3 py-1.5 rounded-lg text-sm sm:text-base font-semibold border border-emerald-200 shadow-sm">
               {data.mainInfluence}
             </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-8">
        <div className="group">
          <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2 group-hover:text-emerald-600 transition-colors flex items-center gap-2">
            <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
            {t.labelMeaning}
          </h3>
          <p className="text-lg text-slate-800 leading-relaxed font-medium">
            {data.meaning}
          </p>
        </div>

        <div className="w-full h-px bg-slate-100"></div>

        <div className="group">
           <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2 group-hover:text-emerald-600 transition-colors flex items-center gap-2">
            <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
            {t.labelOrigin}
          </h3>
          <p className="text-slate-700 leading-relaxed">
            {data.origin}
          </p>
        </div>

        <div className="w-full h-px bg-slate-100"></div>

        <div className="group">
           <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2 group-hover:text-emerald-600 transition-colors flex items-center gap-2">
            <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
            {t.labelContext}
          </h3>
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-200 rounded-full"></div>
            <p className="pl-4 text-slate-700 italic text-lg leading-relaxed">
              "{data.inContext}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};