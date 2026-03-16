// components/quiz/ScoreCard.tsx
'use client'
import { QuizSummary, QuizResult } from '@/types'
import { Button } from '@/components/ui/Button'
import { CheckCircle, XCircle, RotateCcw, Trophy, Target } from 'lucide-react'
import { getScoreMessage, getScoreColor } from '@/lib/utils'

interface ScoreCardProps {
  summary: QuizSummary
  onRestart: () => void
}

function ResultRow({ result }: { result: QuizResult }) {
  return (
    <div
      className={`flex items-start gap-3 p-3 rounded-xl border ${
        result.isCorrect
          ? 'border-emerald-500/20 bg-emerald-500/5'
          : 'border-rose-500/20 bg-rose-500/5'
      }`}
    >
      {result.isCorrect ? (
        <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
      ) : (
        <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
      )}
      <div className="min-w-0">
        <p className="text-slate-300 text-sm leading-snug truncate">{result.userAnswer || '(blank)'}</p>
        {!result.isCorrect && (
          <p className="text-xs text-slate-500 mt-0.5">
            Answer: <span className="text-amber-400 font-medium">{result.correctAnswer}</span>
          </p>
        )}
      </div>
    </div>
  )
}

export function ScoreCard({ summary, onRestart }: ScoreCardProps) {
  const message = getScoreMessage(summary.percentage)
  const scoreColor = getScoreColor(summary.percentage)

  const circumference = 2 * Math.PI * 38
  const dashOffset = circumference - (summary.percentage / 100) * circumference

  return (
    <div className="space-y-6">
      {/* Score circle */}
      <div className="flex flex-col items-center py-6">
        <div className="relative w-28 h-28 mb-4">
          <svg className="w-28 h-28 -rotate-90" viewBox="0 0 88 88">
            <circle cx="44" cy="44" r="38" fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-800" />
            <circle
              cx="44"
              cy="44"
              r="38"
              fill="none"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className={
                summary.percentage >= 80
                  ? 'stroke-emerald-400'
                  : summary.percentage >= 60
                  ? 'stroke-amber-400'
                  : 'stroke-rose-400'
              }
              style={{ transition: 'stroke-dashoffset 1s ease-out' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-2xl font-black ${scoreColor}`}>{summary.percentage}%</span>
          </div>
        </div>
        <h3 className="text-xl font-black text-slate-100">{message}</h3>
        <p className="text-slate-500 text-sm mt-1">
          {summary.correctAnswers} / {summary.totalQuestions} correct
        </p>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-slate-800/60 rounded-xl p-3 text-center border border-slate-700/50">
          <p className="text-2xl font-black text-amber-400">{summary.totalQuestions}</p>
          <p className="text-xs text-slate-500 mt-0.5">Questions</p>
        </div>
        <div className="bg-slate-800/60 rounded-xl p-3 text-center border border-emerald-500/20">
          <p className="text-2xl font-black text-emerald-400">{summary.correctAnswers}</p>
          <p className="text-xs text-slate-500 mt-0.5">Correct</p>
        </div>
        <div className="bg-slate-800/60 rounded-xl p-3 text-center border border-rose-500/20">
          <p className="text-2xl font-black text-rose-400">
            {summary.totalQuestions - summary.correctAnswers}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">Wrong</p>
        </div>
      </div>

      {/* Results list */}
      {summary.results.length > 0 && (
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-600 mb-2 font-semibold">Review</p>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {summary.results.map((result, idx) => (
              <ResultRow key={idx} result={result} />
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <Button onClick={onRestart} size="lg" className="w-full" variant="primary">
        <RotateCcw className="w-4 h-4" />
        Try Again
      </Button>
    </div>
  )
}
