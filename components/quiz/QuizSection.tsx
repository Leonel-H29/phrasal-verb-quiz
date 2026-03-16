// components/quiz/QuizSection.tsx
'use client'
import { useState, useCallback } from 'react'
import { QuizQuestion, QuizResult, QuizSummary, QuestionType, Difficulty } from '@/types'
import { quizService } from '@/services/quizService'
import { FillInBlank } from './FillInBlank'
import { MultipleChoice } from './MultipleChoice'
import { ScoreCard } from './ScoreCard'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { shuffleArray } from '@/lib/utils'
import { Brain, ChevronRight, ListFilter, Zap } from 'lucide-react'

interface QuizSectionProps {
  allQuestions: QuizQuestion[]
  baseVerbName: string
  baseVerbId: string
}

type QuizPhase = 'config' | 'active' | 'complete'

interface QuizConfig {
  type: QuestionType | 'BOTH'
  difficulty: Difficulty | 'ALL'
  count: number
}

export function QuizSection({ allQuestions, baseVerbName, baseVerbId }: QuizSectionProps) {
  const [phase, setPhase] = useState<QuizPhase>('config')
  const [config, setConfig] = useState<QuizConfig>({
    type: 'BOTH',
    difficulty: 'ALL',
    count: 10,
  })
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, { answer: string; isCorrect: boolean }>>({})
  const [summary, setSummary] = useState<QuizSummary | null>(null)

  const filteredCount = allQuestions.filter((q) => {
    const typeMatch = config.type === 'BOTH' || q.questionType === config.type
    const diffMatch = config.difficulty === 'ALL' || q.difficulty === config.difficulty
    return typeMatch && diffMatch
  }).length

  const startQuiz = () => {
    let filtered = allQuestions.filter((q) => {
      const typeMatch = config.type === 'BOTH' || q.questionType === config.type
      const diffMatch = config.difficulty === 'ALL' || q.difficulty === config.difficulty
      return typeMatch && diffMatch
    })
    filtered = shuffleArray(filtered).slice(0, config.count)

    if (filtered.length === 0) return

    setQuestions(filtered)
    setCurrentIndex(0)
    setAnswers({})
    setSummary(null)
    setPhase('active')
  }

  const handleAnswer = useCallback(
    (answer: string, isCorrect: boolean) => {
      const question = questions[currentIndex]
      setAnswers((prev) => ({
        ...prev,
        [question.id]: { answer, isCorrect },
      }))
    },
    [questions, currentIndex]
  )

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      // Complete quiz
      const results: QuizResult[] = questions.map((q) => ({
        questionId: q.id,
        userAnswer: answers[q.id]?.answer || '',
        correctAnswer: q.correctAnswer,
        isCorrect: answers[q.id]?.isCorrect || false,
        explanation: q.explanation,
      }))
      const s = quizService.calculateScore(results)
      setSummary(s)
      setPhase('complete')
    }
  }

  const handleRestart = () => {
    setPhase('config')
    setCurrentIndex(0)
    setAnswers({})
    setSummary(null)
  }

  const currentQuestion = questions[currentIndex]
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined
  const isCurrentAnswered = !!currentAnswer

  // ---- CONFIG PHASE ----
  if (phase === 'config') {
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 bg-amber-400/10 rounded-xl">
            <Brain className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-100">Configure Quiz</h2>
            <p className="text-xs text-slate-500">{allQuestions.length} questions available</p>
          </div>
        </div>

        {/* Question Type */}
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-600 mb-2.5 font-semibold flex items-center gap-1.5">
            <ListFilter className="w-3 h-3" /> Question type
          </p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: 'BOTH', label: 'Both' },
              { value: QuestionType.FILL_IN_BLANK, label: 'Fill blank' },
              { value: QuestionType.MULTIPLE_CHOICE, label: 'Multiple choice' },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => setConfig((c) => ({ ...c, type: opt.value as any }))}
                className={`py-2.5 px-3 rounded-xl text-sm font-medium border transition-all duration-150 ${
                  config.type === opt.value
                    ? 'bg-amber-400 text-slate-900 border-amber-400 font-bold'
                    : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:border-slate-600 hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty */}
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-600 mb-2.5 font-semibold flex items-center gap-1.5">
            <Zap className="w-3 h-3" /> Difficulty
          </p>
          <div className="grid grid-cols-4 gap-2">
            {[
              { value: 'ALL', label: 'All' },
              { value: Difficulty.BEGINNER, label: 'Beginner' },
              { value: Difficulty.INTERMEDIATE, label: 'Intermediate' },
              { value: Difficulty.ADVANCED, label: 'Advanced' },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => setConfig((c) => ({ ...c, difficulty: opt.value as any }))}
                className={`py-2.5 px-2 rounded-xl text-xs font-medium border transition-all duration-150 ${
                  config.difficulty === opt.value
                    ? 'bg-amber-400 text-slate-900 border-amber-400 font-bold'
                    : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:border-slate-600 hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Question count */}
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-600 mb-2.5 font-semibold">
            Number of questions:{' '}
            <span className="text-amber-400 normal-case tracking-normal">
              {Math.min(config.count, filteredCount)}
            </span>
          </p>
          <div className="flex gap-2 flex-wrap">
            {[5, 10, 14].map((n) => (
              <button
                key={n}
                onClick={() => setConfig((c) => ({ ...c, count: n }))}
                className={`w-14 py-2 rounded-xl text-sm font-bold border transition-all duration-150 ${
                  config.count === n
                    ? 'bg-amber-400 text-slate-900 border-amber-400'
                    : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:border-slate-600 hover:text-slate-200'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <Button
          onClick={startQuiz}
          disabled={filteredCount === 0}
          size="lg"
          className="w-full mt-2"
        >
          Start Quiz
          <ChevronRight className="w-5 h-5" />
        </Button>

        {filteredCount === 0 && (
          <p className="text-center text-rose-400 text-sm">
            No questions match the selected filters.
          </p>
        )}
      </div>
    )
  }

  // ---- COMPLETE PHASE ----
  if (phase === 'complete' && summary) {
    return <ScoreCard summary={summary} onRestart={handleRestart} />
  }

  // ---- ACTIVE PHASE ----
  if (!currentQuestion) return null

  return (
    <div className="space-y-5">
      <ProgressBar
        value={currentIndex + 1}
        max={questions.length}
        showLabel
      />

      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-widest text-slate-600 font-semibold">
          {currentQuestion.questionType === QuestionType.FILL_IN_BLANK
            ? 'Fill in the blank'
            : 'Multiple choice'}
        </span>
        <span
          className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
            currentAnswer
              ? currentAnswer.isCorrect
                ? 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20'
                : 'text-rose-400 bg-rose-400/10 border-rose-400/20'
              : 'text-slate-500 bg-slate-800/50 border-slate-700'
          }`}
        >
          {currentAnswer ? (currentAnswer.isCorrect ? '✓ Correct' : '✗ Wrong') : 'Pending'}
        </span>
      </div>

      {currentQuestion.questionType === QuestionType.FILL_IN_BLANK ? (
        <FillInBlank
          question={currentQuestion}
          onAnswer={handleAnswer}
          answered={isCurrentAnswered}
          userAnswer={currentAnswer?.answer}
        />
      ) : (
        <MultipleChoice
          question={currentQuestion}
          onAnswer={handleAnswer}
          answered={isCurrentAnswered}
          userAnswer={currentAnswer?.answer}
        />
      )}

      {isCurrentAnswered && (
        <Button onClick={handleNext} size="lg" className="w-full" variant="primary">
          {currentIndex < questions.length - 1 ? (
            <>
              Next Question
              <ChevronRight className="w-5 h-5" />
            </>
          ) : (
            'See Results'
          )}
        </Button>
      )}
    </div>
  )
}
