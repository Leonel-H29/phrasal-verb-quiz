// services/verbService.ts
import { verbRepository, IVerbRepository } from '@/repositories/verbRepository'
import { BaseVerbDTO, PhrasalVerbDTO, VerbDetailDTO } from '@/types'

export interface IVerbService {
  getAllVerbs(): Promise<BaseVerbDTO[]>
  getVerbDetail(slug: string): Promise<VerbDetailDTO | null>
}

export class VerbService implements IVerbService {
  constructor(private readonly verbRepo: IVerbRepository) {}

  async getAllVerbs(): Promise<BaseVerbDTO[]> {
    return this.verbRepo.findAll()
  }

  async getVerbDetail(slug: string): Promise<VerbDetailDTO | null> {
    const baseVerb = await this.verbRepo.findBySlug(slug)
    if (!baseVerb) return null

    const phrasalVerbs = await this.verbRepo.findPhrasalVerbs(baseVerb.id)

    return {
      baseVerb,
      phrasalVerbs,
      questions: [], // Questions fetched separately via quiz service
    }
  }
}

export const verbService = new VerbService(verbRepository)
