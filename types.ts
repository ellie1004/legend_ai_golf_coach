
export enum AppPhase {
  ONBOARDING = 'ONBOARDING',
  COACH_SELECTION = 'COACH_SELECTION',
  PRACTICE_SESSION = 'PRACTICE_SESSION',
  ANALYSIS_RESULT = 'ANALYSIS_RESULT',
}

export enum CoachId {
  GRACE = 'GRACE',
  LEO = 'LEO',
  TITAN = 'TITAN',
  SERENA = 'SERENA',
}

export interface CoachPersona {
  id: CoachId;
  name: string;
  nameKo: string;
  title: string;
  titleKo: string;
  specialty: string;
  specialtyKo: string;
  description: string;
  descriptionKo: string;
  avatarId: number; // For picsum
  color: string;
  systemInstruction: string;
}

export interface UserProfile {
  name: string;
  handicap: number;
  painPoints: string[];
  shotTendency: 'Straight' | 'Slice' | 'Hook' | 'Draw' | 'Fade';
}

export interface SwingAnalysisResult {
  score: number; // 0-100
  summary: string;
  faults: {
    name: string;
    description: string;
    severity: 'Low' | 'Medium' | 'High';
  }[];
  corrections: {
    title: string;
    drill: string;
    youtubeSearchQuery: string; // New field for YouTube search
  }[];
  comparison: string; // Text description of comparison to pro
}
