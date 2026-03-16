// components/verb/PhrasalVerbList.tsx
'use client'
import { useState } from 'react'
import { PhrasalVerbDTO, Difficulty } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { ChevronDown, ChevronUp, BookOpen } from 'lucide-react'
import { getDifficultyColor, getDifficultyLabel } from '@/lib/utils'

interface PhrasalVerbListProps {
  phrasalVerbs: PhrasalVerbDTO[]
  baseVerb: string
}

function PhrasalVerbItem({ pv }: { pv: PhrasalVerbDTO }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-colors duration-200">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-800/40 transition-colors duration-150"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-400/10 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-slate-100 font-bold text-lg tracking-tight">{pv.phrase}</span>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getDifficultyColor(pv.difficulty)}`}
          >
            {getDifficultyLabel(pv.difficulty)}
          </span>
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-slate-500 flex-shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 pt-0 border-t border-slate-800/80">
          <div className="pl-11 space-y-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-600 mb-1 font-semibold">Definition</p>
              <p className="text-slate-300 text-sm leading-relaxed">{pv.definition}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-600 mb-1 font-semibold">Example</p>
              <p className="text-slate-400 text-sm leading-relaxed italic">
                &ldquo;{pv.example}&rdquo;
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function PhrasalVerbList({ phrasalVerbs, baseVerb }: PhrasalVerbListProps) {
  const [filter, setFilter] = useState<Difficulty | 'ALL'>('ALL')

  const difficulties: Array<{ label: string; value: Difficulty | 'ALL' }> = [
    { label: 'All', value: 'ALL' },
    { label: 'Beginner', value: Difficulty.BEGINNER },
    { label: 'Intermediate', value: Difficulty.INTERMEDIATE },
    { label: 'Advanced', value: Difficulty.ADVANCED },
  ]

  const filtered =
    filter === 'ALL' ? phrasalVerbs : phrasalVerbs.filter((pv) => pv.difficulty === filter)

  return (
    <div>
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        {difficulties.map((d) => (
          <button
            key={d.value}
            onClick={() => setFilter(d.value)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
              filter === d.value
                ? 'bg-amber-400 text-slate-900'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
            }`}
          >
            {d.label}
            <span className="ml-1.5 opacity-60">
              {d.value === 'ALL'
                ? phrasalVerbs.length
                : phrasalVerbs.filter((pv) => pv.difficulty === d.value).length}
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map((pv) => (
          <PhrasalVerbItem key={pv.id} pv={pv} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-8 text-slate-500">
          No phrasal verbs at this difficulty level.
        </div>
      )}
    </div>
  )
}
