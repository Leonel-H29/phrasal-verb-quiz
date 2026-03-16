// services/quizService.ts
import { questionRepository, IQuestionRepository } from '@/repositories/questionRepository'
import {
  QuestionDTO,
  QuizFilters,
  QuizQuestion,
  QuizResult,
  QuizSummary,
  QuestionType,
  Difficulty,
} from '@/types'
import { shuffleArray, normalizeAnswer } from '@/lib/utils'

export interface IQuizService {
  getQuizQuestions(baseVerbId: string, filters?: QuizFilters): Promise<QuizQuestion[]>
  validateAnswer(question: QuestionDTO, userAnswer: string): boolean
  calculateScore(results: QuizResult[]): QuizSummary
}

export class QuizService implements IQuizService {
  constructor(private readonly questionRepo: IQuestionRepository) {}

  async getQuizQuestions(baseVerbId: string, filters?: QuizFilters): Promise<QuizQuestion[]> {
    const rawQuestions = await this.questionRepo.findByBaseVerbId(baseVerbId, {
      type: filters?.type,
      difficulty: filters?.difficulty,
    })

    // Shuffle questions
    const shuffled = shuffleArray(rawQuestions)

    // Apply count limit
    const limited = filters?.count ? shuffled.slice(0, filters.count) : shuffled

    // Prepare quiz questions with shuffled options for multiple choice
    return limited.map((q) => this.prepareQuestion(q))
  }

  private prepareQuestion(question: QuestionDTO): QuizQuestion {
    if (question.questionType === QuestionType.MULTIPLE_CHOICE && question.options.length > 0) {
      const optionTexts = question.options.map((o) => o.text)
      const shuffledOptions = shuffleArray(optionTexts)
      return { ...question, shuffledOptions }
    }
    return question
  }

  validateAnswer(question: QuestionDTO, userAnswer: string): boolean {
    const normalized = normalizeAnswer(userAnswer)
    const correct = normalizeAnswer(question.correctAnswer)
    return normalized === correct
  }

  calculateScore(results: QuizResult[]): QuizSummary {
    const correctAnswers = results.filter((r) => r.isCorrect).length
    const totalQuestions = results.length
    const percentage = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0

    return {
      totalQuestions,
      correctAnswers,
      score: correctAnswers,
      percentage,
      results,
      difficulty: Difficulty.BEGINNER,
    }
  }
}

export const quizService = new QuizService(questionRepository)
