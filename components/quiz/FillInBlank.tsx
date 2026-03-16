// components/quiz/FillInBlank.tsx
'use client'
import { useState, useRef, useEffect } from 'react'
import { QuizQuestion } from '@/types'
import { normalizeAnswer } from '@/lib/utils'
import { CheckCircle, XCircle, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface FillInBlankProps {
  question: QuizQuestion
  onAnswer: (answer: string, isCorrect: boolean) => void
  answered: boolean
  userAnswer?: string
}

export function FillInBlank({ question, onAnswer, answered, userAnswer }: FillInBlankProps) {
  const [input, setInput] = useState(userAnswer || '')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!answered && inputRef.current) {
      inputRef.current.focus()
    }
  }, [answered])

  const isCorrect = answered && normalizeAnswer(input) === normalizeAnswer(question.correctAnswer)

  const handleSubmit = () => {
    if (!input.trim() || answered) return
    const correct = normalizeAnswer(input) === normalizeAnswer(question.correctAnswer)
    onAnswer(input, correct)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit()
  }

  // Render question text with blank highlighted
  const parts = question.questionText.split('______')

  return (
    <div className="space-y-6">
      {/* Question */}
      <div className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700/50">
        <p className="text-xs uppercase tracking-widest text-slate-500 mb-3 font-semibold">
          Fill in the blank
        </p>
        <p className="text-slate-100 text-lg leading-relaxed font-medium">
          {parts[0]}
          <span className="inline-flex items-center">
            <span className="inline-block min-w-[140px] mx-1 border-b-2 border-amber-400/80 px-2 text-center text-amber-400 font-bold">
              {answered ? input || '______' : '______'}
            </span>
          </span>
          {parts[1] || ''}
        </p>
      </div>

      {/* Input */}
      {!answered && (
        <div className="space-y-3">
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your answer..."
              className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-4 py-3.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 transition-all duration-200 text-base"
              disabled={answered}
            />
          </div>
          <Button
            onClick={handleSubmit}
            disabled={!input.trim()}
            size="lg"
            className="w-full"
          >
            Check Answer
          </Button>
        </div>
      )}

      {/* Feedback */}
      {answered && (
        <div
          className={`rounded-2xl p-5 border ${
            isCorrect
              ? 'bg-emerald-500/10 border-emerald-500/30'
              : 'bg-rose-500/10 border-rose-500/30'
          }`}
        >
          <div className="flex items-start gap-3">
            {isCorrect ? (
              <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <p className={`font-bold ${isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                {isCorrect ? 'Correct!' : 'Incorrect'}
              </p>
              {!isCorrect && (
                <p className="text-slate-300 text-sm">
                  Correct answer:{' '}
                  <span className="font-bold text-amber-400">{question.correctAnswer}</span>
                </p>
              )}
              {question.explanation && (
                <div className="flex items-start gap-1.5 mt-2 pt-2 border-t border-white/5">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-400 text-xs leading-relaxed">{question.explanation}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
