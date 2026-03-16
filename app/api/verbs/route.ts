// app/api/verbs/route.ts
import { NextResponse } from 'next/server'
import { verbService } from '@/services/verbService'
import { ApiResponse, BaseVerbDTO } from '@/types'

export async function GET() {
  try {
    const verbs = await verbService.getAllVerbs()
    const response: ApiResponse<BaseVerbDTO[]> = {
      data: verbs,
      error: null,
      success: true,
    }
    return NextResponse.json(response)
  } catch (error) {
    const response: ApiResponse<null> = {
      data: null,
      error: 'Failed to fetch verbs',
      success: false,
    }
    return NextResponse.json(response, { status: 500 })
  }
}
