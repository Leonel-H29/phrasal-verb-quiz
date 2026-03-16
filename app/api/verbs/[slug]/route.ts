// app/api/verbs/[slug]/route.ts
import { NextResponse } from 'next/server'
import { verbService } from '@/services/verbService'
import { quizService } from '@/services/quizService'
import { ApiResponse, VerbDetailDTO, QuestionType, Difficulty } from '@/types'

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') as QuestionType | null
    const difficulty = searchParams.get('difficulty') as Difficulty | null
    const count = searchParams.get('count') ? parseInt(searchParams.get('count')!) : undefined

    const verbDetail = await verbService.getVerbDetail(params.slug)

    if (!verbDetail) {
      return NextResponse.json(
        { data: null, error: 'Verb not found', success: false },
        { status: 404 }
      )
    }

    const questions = await quizService.getQuizQuestions(verbDetail.baseVerb.id, {
      type: type || undefined,
      difficulty: difficulty || undefined,
      count,
    })

    const response: ApiResponse<VerbDetailDTO> = {
      data: { ...verbDetail, questions },
      error: null,
      success: true,
    }

    return NextResponse.json(response)
  } catch (error) {
    return NextResponse.json(
      { data: null, error: 'Internal server error', success: false },
      { status: 500 }
    )
  }
}
