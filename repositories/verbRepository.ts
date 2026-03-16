// repositories/verbRepository.ts
import prisma from '@/lib/prisma'
import { BaseVerbDTO, PhrasalVerbDTO } from '@/types'

export interface IVerbRepository {
  findAll(): Promise<BaseVerbDTO[]>
  findBySlug(slug: string): Promise<BaseVerbDTO | null>
  findPhrasalVerbs(baseVerbId: string): Promise<PhrasalVerbDTO[]>
}

export class VerbRepository implements IVerbRepository {
  async findAll(): Promise<BaseVerbDTO[]> {
    const verbs = await prisma.baseVerb.findMany({
      orderBy: { verb: 'asc' },
      include: {
        _count: {
          select: { phrasalVerbs: true },
        },
      },
    })

    return verbs.map((v) => ({
      id: v.id,
      verb: v.verb,
      slug: v.slug,
      description: v.description,
      phrasalVerbCount: v._count.phrasalVerbs,
    }))
  }

  async findBySlug(slug: string): Promise<BaseVerbDTO | null> {
    const verb = await prisma.baseVerb.findUnique({
      where: { slug },
      include: {
        _count: {
          select: { phrasalVerbs: true },
        },
      },
    })

    if (!verb) return null

    return {
      id: verb.id,
      verb: verb.verb,
      slug: verb.slug,
      description: verb.description,
      phrasalVerbCount: verb._count.phrasalVerbs,
    }
  }

  async findPhrasalVerbs(baseVerbId: string): Promise<PhrasalVerbDTO[]> {
    const phrasalVerbs = await prisma.phrasalVerb.findMany({
      where: { baseVerbId },
      orderBy: { phrase: 'asc' },
    })

    return phrasalVerbs.map((pv) => ({
      id: pv.id,
      phrase: pv.phrase,
      definition: pv.definition,
      example: pv.example,
      difficulty: pv.difficulty as any,
      baseVerbId: pv.baseVerbId,
    }))
  }
}

export const verbRepository = new VerbRepository()
