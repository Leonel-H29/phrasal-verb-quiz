// app/not-found.tsx
import Link from 'next/link'
import { BookOpen } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen mesh-bg flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-7xl mb-6">📚</div>
        <h1 className="font-display text-4xl font-black text-slate-100 mb-3">Verb Not Found</h1>
        <p className="text-slate-400 mb-8">
          This verb doesn&apos;t exist in our database yet.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-amber-400 text-slate-900 font-bold px-6 py-3 rounded-xl hover:bg-amber-300 transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  )
}
