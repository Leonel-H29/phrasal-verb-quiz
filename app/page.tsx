// app/page.tsx
import { verbService } from '@/services/verbService'
import { VerbCard } from '@/components/verb/VerbCard'
import { BookOpen, Sparkles, Zap } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const verbs = await verbService.getAllVerbs()

  const totalPhrases = verbs.reduce((sum, v) => sum + (v.phrasalVerbCount || 0), 0)

  return (
    <div className="min-h-screen mesh-bg grain-overlay">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-[#0a0a0f]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-amber-400 rounded-lg flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-slate-900" />
            </div>
            <span className="font-display font-bold text-slate-100 text-lg tracking-tight">
              Phrasal<span className="text-amber-400">Pro</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Zap className="w-3.5 h-3.5 text-amber-400/60" />
            <span>{totalPhrases} phrasal verbs</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        {/* Hero */}
        <div className="text-center mb-16 animate-in">
          <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 rounded-full px-4 py-1.5 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            English Mastery Platform
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-100 mb-4 leading-none">
            Master
            <span className="text-gradient"> Phrasal</span>
            <br />
            Verbs
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
            Choose a verb to explore all its phrasal forms, then test your knowledge with interactive quizzes.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-12 animate-in stagger-1">
          {[
            { label: 'Base Verbs', value: verbs.length, icon: '📚' },
            { label: 'Phrasal Verbs', value: totalPhrases, icon: '💬' },
            { label: 'Quiz Questions', value: totalPhrases * 2, icon: '❓' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 text-center"
            >
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-2xl font-black font-display text-amber-400">{stat.value}</div>
              <div className="text-xs text-slate-500 mt-0.5 uppercase tracking-wider font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Verb grid */}
        <div className="animate-in stagger-2">
          <h2 className="font-display text-sm uppercase tracking-widest text-slate-500 font-semibold mb-5">
            Select a verb to begin
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {verbs.map((verb, index) => (
              <VerbCard key={verb.id} verb={verb} index={index} />
            ))}
          </div>
        </div>

        {verbs.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🌱</div>
            <h3 className="font-display text-xl font-bold text-slate-400 mb-2">Database is empty</h3>
            <p className="text-slate-600 text-sm">
              Run{' '}
              <code className="bg-slate-800 px-2 py-0.5 rounded text-amber-400 font-mono text-xs">
                npm run setup
              </code>{' '}
              to seed the database.
            </p>
          </div>
        )}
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
