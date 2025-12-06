import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Onboarding } from './components/Onboarding';
import { CoachSelection } from './components/CoachSelection';
import { PracticeSession } from './components/PracticeSession';
import { AnalysisResult as AnalysisResultView } from './components/AnalysisResult';
import { AppPhase, CoachPersona, UserProfile, SwingAnalysisResult } from './types';

function App() {
  const [phase, setPhase] = useState<AppPhase>(AppPhase.ONBOARDING);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [selectedCoach, setSelectedCoach] = useState<CoachPersona | null>(null);
  const [lastAnalysis, setLastAnalysis] = useState<SwingAnalysisResult | null>(null);
  const [lastImage, setLastImage] = useState<string>('');

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    setPhase(AppPhase.COACH_SELECTION);
  };

  const handleCoachSelect = (coach: CoachPersona) => {
    setSelectedCoach(coach);
    setPhase(AppPhase.PRACTICE_SESSION);
  };

  const handleAnalysisComplete = (result: SwingAnalysisResult, imageSrc: string) => {
    setLastAnalysis(result);
    setLastImage(imageSrc);
    setPhase(AppPhase.ANALYSIS_RESULT);
  };

  const handleBack = () => {
    if (phase === AppPhase.COACH_SELECTION) setPhase(AppPhase.ONBOARDING);
    if (phase === AppPhase.PRACTICE_SESSION) setPhase(AppPhase.COACH_SELECTION);
    if (phase === AppPhase.ANALYSIS_RESULT) setPhase(AppPhase.PRACTICE_SESSION);
  };

  // Construct context string for Gemini
  const getUserContext = () => {
    if (!userProfile) return "";
    return `Name: ${userProfile.name}, Handicap: ${userProfile.handicap}, Shot Tendency: ${userProfile.shotTendency}, Pain Points: ${userProfile.painPoints.join(', ')}`;
  };

  // Helper to generate localized title for layout
  const getLayoutTitle = () => {
    if (phase === AppPhase.COACH_SELECTION) return undefined;
    if (phase === AppPhase.PRACTICE_SESSION && selectedCoach) {
      return (
        <div>
          {selectedCoach.nameKo} 세션
          <span className="block text-xs text-stone-400 font-sans font-normal">{selectedCoach.name} Session</span>
        </div>
      );
    }
    return undefined;
  };

  return (
    <Layout 
        title={getLayoutTitle()}
        showBack={phase !== AppPhase.ONBOARDING}
        onBack={handleBack}
    >
      {phase === AppPhase.ONBOARDING && (
        <Onboarding onComplete={handleOnboardingComplete} />
      )}

      {phase === AppPhase.COACH_SELECTION && (
        <CoachSelection onSelect={handleCoachSelect} />
      )}

      {phase === AppPhase.PRACTICE_SESSION && selectedCoach && (
        <PracticeSession 
            coach={selectedCoach} 
            userContext={getUserContext()}
            onAnalyzeComplete={handleAnalysisComplete} 
        />
      )}

      {phase === AppPhase.ANALYSIS_RESULT && lastAnalysis && selectedCoach && (
        <AnalysisResultView 
            result={lastAnalysis} 
            imageSrc={lastImage}
            coach={selectedCoach}
            onReset={() => setPhase(AppPhase.PRACTICE_SESSION)}
        />
      )}
    </Layout>
  );
}

export default App;