// components/verb/VerbCard.tsx
import Link from 'next/link'
import { BaseVerbDTO, Difficulty } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { BookOpen, ChevronRight } from 'lucide-react'

interface VerbCardProps {
  verb: BaseVerbDTO
  index: number
}

const VERB_COLORS = [
  'from-amber-500/10 to-amber-500/5 border-amber-500/20 hover:border-amber-400/50',
  'from-violet-500/10 to-violet-500/5 border-violet-500/20 hover:border-violet-400/50',
  'from-cyan-500/10 to-cyan-500/5 border-cyan-500/20 hover:border-cyan-400/50',
  'from-rose-500/10 to-rose-500/5 border-rose-500/20 hover:border-rose-400/50',
  'from-emerald-500/10 to-emerald-500/5 border-emerald-500/20 hover:border-emerald-400/50',
  'from-orange-500/10 to-orange-500/5 border-orange-500/20 hover:border-orange-400/50',
]

const VERB_TEXT_COLORS = [
  'text-amber-400',
  'text-violet-400',
  'text-cyan-400',
  'text-rose-400',
  'text-emerald-400',
  'text-orange-400',
]

export function VerbCard({ verb, index }: VerbCardProps) {
  const colorIndex = index % VERB_COLORS.length
  const colorClass = VERB_COLORS[colorIndex]
  const textColorClass = VERB_TEXT_COLORS[colorIndex]

  return (
    <Link href={`/verbs/${verb.slug}`}>
      <div
        className={`group relative bg-gradient-to-br ${colorClass} border rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-pointer overflow-hidden`}
      >
        {/* Background letter decoration */}
        <div className="absolute -right-2 -top-4 text-8xl font-black opacity-5 select-none pointer-events-none">
          {verb.verb.charAt(0)}
        </div>

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-3">
            <div className={`p-2 rounded-xl bg-white/5`}>
              <BookOpen className={`w-5 h-5 ${textColorClass}`} />
            </div>
            <ChevronRight
              className={`w-5 h-5 text-slate-600 group-hover:${textColorClass} group-hover:translate-x-0.5 transition-all duration-200`}
            />
          </div>

          <h3 className={`text-2xl font-black tracking-tight ${textColorClass} mb-1`}>
            {verb.verb}
          </h3>

          {verb.description && (
            <p className="text-slate-400 text-xs line-clamp-2 mb-3 leading-relaxed">
              {verb.description}
            </p>
          )}

          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5">
            <span className="text-xs text-slate-500">
              <span className={`font-bold ${textColorClass}`}>{verb.phrasalVerbCount}</span>
              {' '}phrasal verbs
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
