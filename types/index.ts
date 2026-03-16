// types/index.ts
export enum QuestionType {
  FILL_IN_BLANK = 'FILL_IN_BLANK',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
}

export enum Difficulty {
  BEGINNER = 'BEGINNER',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED',
}

// DTOs
export interface BaseVerbDTO {
  id: string
  verb: string
  slug: string
  description: string | null
  phrasalVerbCount?: number
}

export interface PhrasalVerbDTO {
  id: string
  phrase: string
  definition: string
  example: string
  difficulty: Difficulty
  baseVerbId: string
}

export interface OptionDTO {
  id: string
  text: string
}

export interface QuestionDTO {
  id: string
  questionType: QuestionType
  questionText: string
  correctAnswer: string
  explanation: string | null
  difficulty: Difficulty
  phrasalVerbId: string
  options: OptionDTO[]
  phrasalVerb?: PhrasalVerbDTO
}

export interface VerbDetailDTO {
  baseVerb: BaseVerbDTO
  phrasalVerbs: PhrasalVerbDTO[]
  questions: QuestionDTO[]
}

// Quiz types
export interface QuizQuestion extends QuestionDTO {
  shuffledOptions?: string[]
}

export interface QuizState {
  questions: QuizQuestion[]
  currentIndex: number
  answers: Record<string, string>
  completed: boolean
  score: number
}

export interface QuizResult {
  questionId: string
  userAnswer: string
  correctAnswer: string
  isCorrect: boolean
  explanation: string | null
}

export interface QuizSummary {
  totalQuestions: number
  correctAnswers: number
  score: number
  percentage: number
  results: QuizResult[]
  difficulty: Difficulty
}

// Filter types
export interface QuizFilters {
  type?: QuestionType
  difficulty?: Difficulty
  count?: number
}

// API Response types
export interface ApiResponse<T> {
  data: T | null
  error: string | null
  success: boolean
}
