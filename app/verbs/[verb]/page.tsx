// app/verbs/[verb]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { verbService } from '@/services/verbService'
import { quizService } from '@/services/quizService'
import { PhrasalVerbList } from '@/components/verb/PhrasalVerbList'
import { QuizSection } from '@/components/quiz/QuizSection'
import { BookOpen, ArrowLeft, Brain, Layers } from 'lucide-react'

export const dynamic = 'force-dynamic'

interface PageProps {
  params: { verb: string }
}

export async function generateMetadata({ params }: PageProps) {
  return {
    title: `${params.verb.charAt(0).toUpperCase() + params.verb.slice(1)} Phrasal Verbs — PhrasalPro`,
  }
}

export default async function VerbDetailPage({ params }: PageProps) {
  const verbDetail = await verbService.getVerbDetail(params.verb)

  if (!verbDetail) {
    notFound()
  }

  const { baseVerb, phrasalVerbs } = verbDetail

  // Fetch quiz questions server-side
  const questions = await quizService.getQuizQuestions(baseVerb.id)

  return (
    <div className="min-h-screen mesh-bg grain-overlay">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-[#0a0a0f]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-400 hover:text-slate-100 transition-colors text-sm font-medium group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span className="hidden sm:inline">Back to verbs</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-amber-400 rounded-lg flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-slate-900" />
            </div>
            <span className="font-display font-bold text-slate-100 text-lg tracking-tight">
              Phrasal<span className="text-amber-400">Pro</span>
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Hero */}
        <div className="mb-10 animate-in">
          <p className="text-xs uppercase tracking-widest text-amber-400/60 font-semibold mb-2">
            Base Verb
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-black tracking-tight text-slate-100 leading-none mb-3">
            {baseVerb.verb}
          </h1>
          {baseVerb.description && (
            <p className="text-slate-400 text-base max-w-lg leading-relaxed">
              {baseVerb.description}
            </p>
          )}
          <div className="flex items-center gap-4 mt-4 text-sm">
            <span className="flex items-center gap-1.5 text-slate-500">
              <Layers className="w-4 h-4 text-amber-400/60" />
              <span>
                <span className="text-amber-400 font-bold">{phrasalVerbs.length}</span> phrasal verbs
              </span>
            </span>
            <span className="flex items-center gap-1.5 text-slate-500">
              <Brain className="w-4 h-4 text-amber-400/60" />
              <span>
                <span className="text-amber-400 font-bold">{questions.length}</span> quiz questions
              </span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in stagger-1">
          {/* Left: Phrasal Verbs */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-amber-400/10 rounded-lg">
                <Layers className="w-4 h-4 text-amber-400" />
              </div>
              <h2 className="font-display text-xl font-black text-slate-100">Phrasal Verbs</h2>
            </div>
            <PhrasalVerbList phrasalVerbs={phrasalVerbs} baseVerb={baseVerb.verb} />
          </div>

          {/* Right: Quiz */}
          <div>
            <div className="sticky top-20">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-amber-400/10 rounded-lg">
                  <Brain className="w-4 h-4 text-amber-400" />
                </div>
                <h2 className="font-display text-xl font-black text-slate-100">Practice Quiz</h2>
              </div>
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 backdrop-blur-sm">
                <QuizSection
                  allQuestions={questions}
                  baseVerbName={baseVerb.verb}
                  baseVerbId={baseVerb.id}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 text-center text-slate-600 text-xs">
          PhrasalPro — Built for English learners worldwide
        </div>
      </footer>
    </div>
  )
}
