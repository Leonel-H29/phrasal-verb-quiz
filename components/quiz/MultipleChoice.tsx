// components/quiz/MultipleChoice.tsx
'use client'
import { QuizQuestion } from '@/types'
import { normalizeAnswer } from '@/lib/utils'
import { CheckCircle, XCircle, Lightbulb, Circle } from 'lucide-react'

interface MultipleChoiceProps {
  question: QuizQuestion
  onAnswer: (answer: string, isCorrect: boolean) => void
  answered: boolean
  userAnswer?: string
}

const OPTION_LABELS = ['A', 'B', 'C', 'D']

export function MultipleChoice({ question, onAnswer, answered, userAnswer }: MultipleChoiceProps) {
  const options = question.shuffledOptions || question.options.map((o) => o.text)

  const handleSelect = (option: string) => {
    if (answered) return
    const correct = normalizeAnswer(option) === normalizeAnswer(question.correctAnswer)
    onAnswer(option, correct)
  }

  const getOptionStyle = (option: string) => {
    if (!answered) {
      return 'border-slate-700 bg-slate-800/60 hover:border-amber-400/50 hover:bg-amber-400/5 hover:text-slate-100 cursor-pointer active:scale-[0.99]'
    }

    const isCorrectOption = normalizeAnswer(option) === normalizeAnswer(question.correctAnswer)
    const isUserAnswer = userAnswer && normalizeAnswer(option) === normalizeAnswer(userAnswer)

    if (isCorrectOption) {
      return 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400 cursor-default'
    }
    if (isUserAnswer && !isCorrectOption) {
      return 'border-rose-500/50 bg-rose-500/10 text-rose-400 cursor-default'
    }
    return 'border-slate-800 bg-slate-900/30 text-slate-600 cursor-default opacity-50'
  }

  const getLabelStyle = (option: string) => {
    if (!answered) return 'bg-slate-700 text-slate-400 group-hover:bg-amber-400/20 group-hover:text-amber-400'

    const isCorrectOption = normalizeAnswer(option) === normalizeAnswer(question.correctAnswer)
    const isUserAnswer = userAnswer && normalizeAnswer(option) === normalizeAnswer(userAnswer)

    if (isCorrectOption) return 'bg-emerald-500/20 text-emerald-400'
    if (isUserAnswer) return 'bg-rose-500/20 text-rose-400'
    return 'bg-slate-800 text-slate-600'
  }

  const isCorrect = answered && userAnswer && normalizeAnswer(userAnswer) === normalizeAnswer(question.correctAnswer)

  return (
    <div className="space-y-6">
      {/* Question */}
      <div className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700/50">
        <p className="text-xs uppercase tracking-widest text-slate-500 mb-3 font-semibold">
          Multiple choice
        </p>
        <p className="text-slate-100 text-lg leading-relaxed font-medium">
          {question.questionText.replace('______', '______')}
        </p>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {options.map((option, idx) => (
          <button
            key={option}
            onClick={() => handleSelect(option)}
            className={`group w-full flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 text-left ${getOptionStyle(option)}`}
          >
            <span
              className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black flex-shrink-0 transition-all duration-200 ${getLabelStyle(option)}`}
            >
              {OPTION_LABELS[idx]}
            </span>
            <span className="text-sm font-medium flex-1">{option}</span>
            {answered && normalizeAnswer(option) === normalizeAnswer(question.correctAnswer) && (
              <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            )}
            {answered &&
              userAnswer &&
              normalizeAnswer(option) === normalizeAnswer(userAnswer) &&
              normalizeAnswer(option) !== normalizeAnswer(question.correctAnswer) && (
                <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
              )}
          </button>
        ))}
      </div>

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
                {isCorrect ? 'Correct!' : `Incorrect — the answer is "${question.correctAnswer}"`}
              </p>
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
