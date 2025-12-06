
import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Tooltip } from 'recharts';
import { SwingAnalysisResult, CoachPersona } from '../types';
import { Button } from './Button';

interface AnalysisResultProps {
  result: SwingAnalysisResult;
  imageSrc: string;
  coach: CoachPersona;
  onReset: () => void;
}

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, imageSrc, coach, onReset }) => {
  
  const chartData = [
    { subject: 'Tempo', fullMark: 100, A: Math.min(100, result.score + 5) },
    { subject: 'Balance', fullMark: 100, A: Math.min(100, result.score - 5) },
    { subject: 'Path', fullMark: 100, A: Math.min(100, result.score + 2) },
    { subject: 'Power', fullMark: 100, A: Math.min(100, result.score - 2) },
    { subject: 'Face', fullMark: 100, A: Math.min(100, result.score) },
  ];

  return (
    <div className="bg-stone-50 min-h-full pb-20 font-sans">
        {/* Visual Analysis View */}
        <div className="relative h-72 bg-black w-full overflow-hidden">
            <img src={imageSrc} alt="Swing Capture" className="w-full h-full object-cover opacity-60 blur-sm scale-105" />
            
            {/* Overlay Result */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 z-10">
                 <h3 className="text-white/70 text-xs font-bold uppercase tracking-[0.2em] mb-2 bg-black/30 px-3 py-1 rounded-full backdrop-blur-md">
                    스윙 점수 <span className="opacity-70 ml-1">SCORE</span>
                 </h3>
                 <div className="text-7xl font-bold text-augusta-yellow drop-shadow-2xl font-feature-settings tracking-tight">{result.score}</div>
            </div>

            {/* Simulated Skeleton Overlay */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" viewBox="0 0 100 100">
                 <polyline points="50,20 50,50 30,70" fill="none" stroke="#FDB927" strokeWidth="1" strokeDasharray="4" />
                 <polyline points="50,50 70,70" fill="none" stroke="#FDB927" strokeWidth="1" strokeDasharray="4" />
                 <circle cx="50" cy="20" r="4" stroke="#00573F" strokeWidth="1" fill="none" />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-t from-stone-50 via-transparent to-black/40"></div>
        </div>

        <div className="p-6 space-y-8 -mt-10 relative z-20">
            {/* Coach Feedback Bubble */}
            <div className="flex gap-4 items-start">
                 <div className="flex-shrink-0 relative">
                    <img 
                        src={`https://picsum.photos/id/${coach.avatarId}/100/100`} 
                        className="w-14 h-14 rounded-full border-2 border-white shadow-md object-cover"
                        alt="Coach"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-augusta-green text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold border border-white">
                        AI
                    </div>
                 </div>
                 
                 <div className="bg-white p-5 rounded-2xl rounded-tl-none shadow-lg border border-stone-100 flex-1 relative top-4">
                     <h4 className="font-bold text-stone-900 text-sm mb-2 flex items-center justify-between">
                        <span>{coach.nameKo} 코치의 피드백</span>
                     </h4>
                     <p className="text-stone-600 text-sm leading-relaxed break-keep">{result.summary}</p>
                 </div>
            </div>

            {/* Radar Chart */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 mt-6">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="font-bold text-stone-900 text-base">메커니즘 분석</h4>
                    <span className="text-[10px] text-stone-400 font-medium uppercase tracking-wide">Mechanics</span>
                </div>
                <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
                        <PolarGrid stroke="#f0f0f0" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#78716c', fontSize: 10, fontWeight: 500 }} />
                        <Radar name="Swing" dataKey="A" stroke="#00573F" fill="#00573F" fillOpacity={0.1} />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Faults & Corrections */}
            <div className="space-y-4">
                <div className="flex items-baseline gap-2 mb-1">
                    <h4 className="font-bold text-xl text-stone-900">교정 솔루션</h4>
                    <span className="text-xs text-stone-400">Corrective Action</span>
                </div>
                
                {result.faults.map((fault, idx) => (
                    <div key={idx} className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
                        <div className="p-4 border-l-4 border-red-500">
                            <div className="flex justify-between items-center mb-2">
                                 <h5 className="font-bold text-stone-800 text-base">{fault.name}</h5>
                                 <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                                     fault.severity === 'High' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'
                                 }`}>
                                    {fault.severity === 'High' ? '높음' : '보통'}
                                 </span>
                            </div>
                            <p className="text-sm text-stone-600 mb-4 break-keep leading-relaxed">{fault.description}</p>
                            
                            {/* Linked Correction */}
                            {result.corrections[idx] && (
                                 <div className="bg-stone-50 rounded-lg p-3">
                                     <div className="flex items-center gap-2 text-augusta-green mb-1.5">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>
                                        <span className="font-bold text-xs uppercase tracking-wide">추천 드릴</span>
                                     </div>
                                     <div className="pl-6 mb-3">
                                         <p className="font-bold text-stone-800 text-sm mb-0.5">{result.corrections[idx].title}</p>
                                         <p className="text-xs text-stone-500 break-keep mb-3">{result.corrections[idx].drill}</p>
                                     </div>
                                     
                                     {/* YouTube Link Button */}
                                     {result.corrections[idx].youtubeSearchQuery && (
                                         <a 
                                            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(result.corrections[idx].youtubeSearchQuery)}`} 
                                            target="_blank" 
                                            rel="noreferrer"
                                            className="block w-full"
                                         >
                                            <button className="w-full flex items-center justify-center gap-2 bg-white border border-stone-200 hover:bg-red-50 hover:border-red-200 hover:text-red-600 text-stone-600 py-2.5 rounded-lg text-xs font-bold transition-colors">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-red-600"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                                                <span>드릴 영상 보기</span>
                                                <span className="opacity-50 font-normal">(YouTube)</span>
                                            </button>
                                         </a>
                                     )}
                                 </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

             {/* Pro Comparison */}
             <div className="bg-gradient-to-r from-augusta-green to-emerald-800 p-5 rounded-xl text-white shadow-lg">
                 <h5 className="font-bold text-white mb-2 text-sm flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
                    프로 비교 <span className="text-[10px] font-normal opacity-70">Pro Comparison</span>
                 </h5>
                 <p className="text-sm text-emerald-100 break-keep leading-relaxed">{result.comparison}</p>
             </div>

             <div className="pt-6">
                 <Button fullWidth onClick={onReset} className="shadow-xl">
                    <div className="flex flex-col items-center leading-none gap-1">
                        <span>다시 연습하기</span>
                        <span className="text-[10px] opacity-70 font-normal">Practice Again</span>
                    </div>
                 </Button>
             </div>
        </div>
    </div>
  );
};
