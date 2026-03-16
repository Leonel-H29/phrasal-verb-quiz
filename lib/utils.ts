// lib/utils.ts
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { Difficulty } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function getDifficultyColor(difficulty: Difficulty): string {
  switch (difficulty) {
    case Difficulty.BEGINNER:
      return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20'
    case Difficulty.INTERMEDIATE:
      return 'text-amber-400 bg-amber-400/10 border-amber-400/20'
    case Difficulty.ADVANCED:
      return 'text-rose-400 bg-rose-400/10 border-rose-400/20'
    default:
      return 'text-slate-400 bg-slate-400/10 border-slate-400/20'
  }
}

export function getDifficultyLabel(difficulty: Difficulty): string {
  return difficulty.charAt(0) + difficulty.slice(1).toLowerCase()
}

export function getScoreMessage(percentage: number): string {
  if (percentage === 100) return 'Perfect Score! 🏆'
  if (percentage >= 80) return 'Excellent Work! ⭐'
  if (percentage >= 60) return 'Good Job! 👍'
  if (percentage >= 40) return 'Keep Practicing! 💪'
  return 'Don\'t Give Up! 📚'
}

export function getScoreColor(percentage: number): string {
  if (percentage >= 80) return 'text-emerald-400'
  if (percentage >= 60) return 'text-amber-400'
  return 'text-rose-400'
}

export function normalizeAnswer(answer: string): string {
  return answer.trim().toLowerCase().replace(/\s+/g, ' ')
}
