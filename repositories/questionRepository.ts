// repositories/questionRepository.ts
import prisma from '@/lib/prisma'
import { QuestionDTO, QuestionType, Difficulty } from '@/types'

export interface IQuestionRepository {
  findByBaseVerbId(baseVerbId: string, filters?: QuestionFilters): Promise<QuestionDTO[]>
  findByPhrasalVerbId(phrasalVerbId: string): Promise<QuestionDTO[]>
}

export interface QuestionFilters {
  type?: QuestionType
  difficulty?: Difficulty
  limit?: number
}

export class QuestionRepository implements IQuestionRepository {
  async findByBaseVerbId(baseVerbId: string, filters?: QuestionFilters): Promise<QuestionDTO[]> {
    const questions = await prisma.question.findMany({
      where: {
        phrasalVerb: {
          baseVerbId,
        },
        ...(filters?.type && { questionType: filters.type }),
        ...(filters?.difficulty && { difficulty: filters.difficulty }),
      },
      include: {
        options: true,
        phrasalVerb: true,
      },
      take: filters?.limit,
    })

    return questions.map((q) => ({
      id: q.id,
      questionType: q.questionType as QuestionType,
      questionText: q.questionText,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      difficulty: q.difficulty as Difficulty,
      phrasalVerbId: q.phrasalVerbId,
      options: q.options.map((o) => ({ id: o.id, text: o.text })),
      phrasalVerb: q.phrasalVerb
        ? {
            id: q.phrasalVerb.id,
            phrase: q.phrasalVerb.phrase,
            definition: q.phrasalVerb.definition,
            example: q.phrasalVerb.example,
            difficulty: q.phrasalVerb.difficulty as Difficulty,
            baseVerbId: q.phrasalVerb.baseVerbId,
          }
        : undefined,
    }))
  }

  async findByPhrasalVerbId(phrasalVerbId: string): Promise<QuestionDTO[]> {
    const questions = await prisma.question.findMany({
      where: { phrasalVerbId },
      include: { options: true },
    })

    return questions.map((q) => ({
      id: q.id,
      questionType: q.questionType as QuestionType,
      questionText: q.questionText,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      difficulty: q.difficulty as Difficulty,
      phrasalVerbId: q.phrasalVerbId,
      options: q.options.map((o) => ({ id: o.id, text: o.text })),
    }))
  }
}

export const questionRepository = new QuestionRepository()
