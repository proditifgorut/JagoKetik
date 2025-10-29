export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type Language = 'en' | 'id';
export type Theme = 'light' | 'dark';

export interface LevelConfig {
  id: DifficultyLevel;
  name: string;
  description: Record<Language, string>;
  targetWPM: number;
  targetAccuracy: number;
  color: string;
}

export interface TypingStats {
  wpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  totalChars: number;
  timeElapsed: number;
}

export interface TypingResult extends TypingStats {
  level: DifficultyLevel;
  passed: boolean;
  completedAt: Date;
}
