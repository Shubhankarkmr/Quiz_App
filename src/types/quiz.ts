export type Difficulty = 'easy' | 'medium' | 'hard';

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: Difficulty;
}

export interface KeyEntities {
  people: string[];
  organizations: string[];
  locations: string[];
}

export interface QuizData {
  id: number;
  url: string;
  title: string;
  summary: string;
  keyEntities: KeyEntities;
  sections: string[];
  quiz: QuizQuestion[];
  relatedTopics: string[];
  createdAt: string;
}

export interface QuizAttempt {
  questionId: number;
  selectedAnswer: string | null;
  isCorrect: boolean | null;
}
