import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Button } from './Button';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    handicap: 18,
    painPoints: [],
    shotTendency: 'Straight',
  });

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else onComplete(profile);
  };

  const togglePainPoint = (point: string) => {
    setProfile(prev => ({
      ...prev,
      painPoints: prev.painPoints.includes(point)
        ? prev.painPoints.filter(p => p !== point)
        : [...prev.painPoints, point]
    }));
  };

  const painPointLabels: Record<string, string> = {
    'Lower Back': '허리 (Lower Back)',
    'Shoulders': '어깨 (Shoulders)',
    'Wrists': '손목 (Wrists)',
    'Knees': '무릎 (Knees)'
  };

  return (
    <div className="p-6 flex flex-col h-full justify-between min-h-[600px]">
      <div>
        <div className="mb-8">
            <div className="h-1.5 w-full bg-stone-100 rounded-full mb-2 overflow-hidden">
                <div 
                    className="h-full bg-augusta-green rounded-full transition-all duration-500 ease-out" 
                    style={{ width: `${(step / 3) * 100}%` }}
                />
            </div>
            <div className="flex justify-between items-center">
                <p className="text-xs font-bold text-augusta-green">단계 {step} / 3</p>
                <p className="text-[10px] font-normal text-stone-400">Step {step} of 3</p>
            </div>
        </div>

        {step === 1 && (
          <div className="space-y-8 animate-fadeIn">
            <div>
                <h3 className="text-2xl font-bold text-stone-900 mb-1 leading-tight">레전드 AI 골프 클럽에<br/>오신 것을 환영합니다</h3>
                <p className="text-xs text-stone-400 font-medium tracking-wide uppercase">Welcome to Legend AI Golf Club</p>
            </div>
            <div className="space-y-4">
                <p className="text-stone-600 text-sm leading-relaxed">
                    시작하기 전에, 회원님에 대해 알려주세요.<br/>
                    어떻게 불러드리면 될까요?
                </p>
                <div className="pt-2 relative group">
                    <input
                    type="text"
                    placeholder="이름을 입력하세요 (Name)"
                    className={`w-full p-4 text-lg border-b-2 bg-transparent placeholder-stone-300 transition-all duration-300 focus:outline-none ${
                        profile.name ? 'border-augusta-green pl-2' : 'border-stone-200 focus:border-augusta-green'
                    }`}
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    />
                     {/* Visual flair icon that appears when typing */}
                    <div className={`absolute right-2 top-4 transition-all duration-500 transform ${profile.name ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-4 scale-50'}`}>
                        <span className="text-augusta-green text-xl">⛳️</span>
                    </div>
                </div>
                
                 {/* Dynamic Personalized Greeting */}
                 <div className={`transition-all duration-500 ease-out overflow-hidden transform ${profile.name ? 'max-h-24 opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-2'}`}>
                    <div className="bg-stone-100 rounded-xl p-4 border border-stone-200 mt-2">
                        <p className="text-lg font-bold text-augusta-green">
                            반갑습니다, {profile.name}님!
                        </p>
                         <p className="text-xs text-stone-500 mt-1">
                            당신의 잠재력을 깨울 준비가 되셨나요?
                        </p>
                    </div>
                </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-fadeIn">
            <div>
                <h3 className="text-2xl font-bold text-stone-900 mb-1">신체 진단</h3>
                <p className="text-xs text-stone-400 font-medium tracking-wide uppercase">Physical Check</p>
            </div>
            <div className="space-y-4">
                <p className="text-stone-600 text-sm">
                    안전이 최우선입니다.<br/>
                    불편하거나 통증이 있는 부위가 있나요?
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                {['Lower Back', 'Shoulders', 'Wrists', 'Knees'].map((point) => (
                    <button
                    key={point}
                    onClick={() => togglePainPoint(point)}
                    className={`p-4 rounded-xl border text-sm font-medium transition-all ${
                        profile.painPoints.includes(point)
                        ? 'bg-red-50 border-red-500 text-red-600 shadow-sm transform scale-[1.02]'
                        : 'bg-white border-stone-200 text-stone-500 hover:border-augusta-green hover:text-augusta-green'
                    }`}
                    >
                    {painPointLabels[point]}
                    </button>
                ))}
                </div>
                <p className="text-[10px] text-stone-400 mt-4">* 해당 부위에 무리가 가지 않도록 맞춤형 조언을 제공합니다.</p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-fadeIn">
            <div>
                <h3 className="text-2xl font-bold text-stone-900 mb-1">실력 진단</h3>
                <p className="text-xs text-stone-400 font-medium tracking-wide uppercase">Skill Level</p>
            </div>
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-end mb-4">
                    <label className="text-sm font-bold text-stone-700">
                        예상 핸디캡 <span className="font-normal text-[10px] text-stone-400 ml-1">Handicap</span>
                    </label>
                    <span className="text-2xl font-bold text-augusta-green font-feature-settings">{profile.handicap}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="36"
                  value={profile.handicap}
                  onChange={(e) => setProfile({ ...profile, handicap: parseInt(e.target.value) })}
                  className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-augusta-green"
                />
                <div className="flex justify-between mt-2 text-[10px] text-stone-400">
                    <span>Pro (0)</span>
                    <span>Beginner (36)</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-3">
                    주 구질 <span className="font-normal text-[10px] text-stone-400 ml-1">Shot Shape</span>
                </label>
                <div className="relative">
                    <select
                    value={profile.shotTendency}
                    onChange={(e) => setProfile({ ...profile, shotTendency: e.target.value as any })}
                    className="w-full p-4 pr-10 rounded-xl border border-stone-200 bg-white text-stone-800 appearance-none focus:outline-none focus:ring-1 focus:ring-augusta-green focus:border-augusta-green transition-shadow"
                    >
                    <option value="Straight">스트레이트 (Straight)</option>
                    <option value="Slice">슬라이스 (Slice)</option>
                    <option value="Hook">훅 (Hook)</option>
                    <option value="Draw">드로우 (Draw)</option>
                    <option value="Fade">페이드 (Fade)</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-stone-500">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="pt-8">
        <Button 
            fullWidth 
            onClick={handleNext}
            disabled={step === 1 && !profile.name}
            className="h-14"
        >
            {step === 3 ? (
                <div className="flex flex-col items-center leading-none gap-1">
                    <span>코치 만나기</span>
                    <span className="text-[10px] opacity-70 font-normal">Meet Your Coach</span>
                </div>
            ) : (
                <div className="flex flex-col items-center leading-none gap-1">
                    <span>계속하기</span>
                    <span className="text-[10px] opacity-70 font-normal">Continue</span>
                </div>
            )}
        </Button>
      </div>
    </div>
  );
};