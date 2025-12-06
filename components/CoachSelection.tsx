import React from 'react';
import { COACHES } from '../constants';
import { CoachPersona } from '../types';
import { Button } from './Button';

interface CoachSelectionProps {
  onSelect: (coach: CoachPersona) => void;
}

export const CoachSelection: React.FC<CoachSelectionProps> = ({ onSelect }) => {
  return (
    <div className="p-6 space-y-6 pb-20">
      <div className="space-y-1 pt-2">
        <h2 className="text-2xl font-bold text-augusta-green">
            코치를 선택하세요
        </h2>
        <p className="text-sm text-stone-500">
            목표에 맞는 전담 멘토를 선택하세요.<br/>
            <span className="text-xs text-stone-400">Choose Your Legend</span>
        </p>
      </div>

      <div className="space-y-5">
        {COACHES.map((coach) => (
          <div 
            key={coach.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-200 hover:shadow-md hover:border-augusta-green transition-all duration-300"
          >
            <div className="flex">
              <div className="w-[110px] min-w-[110px] relative bg-stone-100">
                <img 
                  src={`https://picsum.photos/id/${coach.avatarId}/200/300`} 
                  alt={coach.name}
                  className="w-full h-full object-cover mix-blend-multiply"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="flex-1 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold text-stone-900 leading-tight">
                        {coach.nameKo}
                    </h3>
                    <span className="text-[10px] font-medium px-2 py-0.5 bg-stone-100 text-stone-500 rounded-full">
                        {coach.name}
                    </span>
                  </div>
                  
                  <p className="text-xs font-bold text-augusta-green/80 uppercase tracking-wide mb-2">
                    {coach.titleKo}
                  </p>
                  <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed break-keep mb-3">
                    {coach.descriptionKo}
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-augusta-green/10 text-augusta-green">
                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                    </span>
                    <span className="text-[10px] font-semibold text-stone-600">
                        {coach.specialtyKo}
                    </span>
                </div>
              </div>
            </div>
            <button 
                className="w-full py-3 bg-stone-50 border-t border-stone-100 text-xs font-bold text-augusta-green hover:bg-augusta-green hover:text-white transition-colors flex items-center justify-center gap-1"
                onClick={() => onSelect(coach)}
            >
                선택하기 <span className="opacity-60 font-normal font-sans">(Select)</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};