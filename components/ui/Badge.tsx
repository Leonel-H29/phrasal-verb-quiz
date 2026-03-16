// components/ui/Badge.tsx
import { cn } from '@/lib/utils'
import { Difficulty } from '@/types'
import { getDifficultyColor, getDifficultyLabel } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'difficulty'
  difficulty?: Difficulty
}

export function Badge({ children, className, variant = 'default', difficulty }: BadgeProps) {
  const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border uppercase tracking-wider'

  if (variant === 'difficulty' && difficulty) {
    return (
      <span className={cn(baseClasses, getDifficultyColor(difficulty), className)}>
        {getDifficultyLabel(difficulty)}
      </span>
    )
  }

  return (
    <span className={cn(baseClasses, 'bg-slate-700/50 text-slate-300 border-slate-600', className)}>
      {children}
    </span>
  )
}
