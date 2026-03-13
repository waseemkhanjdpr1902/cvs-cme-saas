'use client'
import { calculateProgress, formatCredits } from '@/lib/utils/helpers'
import { CME_CATEGORIES } from '@/lib/utils/constants'
import type { CMEEntry } from '@/lib/validations/cme'

interface CreditsSummaryProps {
  entries:     (CMEEntry & { id: string })[]
  targetHours: number
  year:        number
}

export function CreditsSummary({ entries, targetHours, year }: CreditsSummaryProps) {
  const yearEntries = entries.filter(e => new Date(e.completion_date).getFullYear() === year)
  const totalCredits = yearEntries.reduce((sum, e) => sum + e.credits, 0)
  const progress = calculateProgress(totalCredits, targetHours)

  const byCategory = CME_CATEGORIES.map(cat => ({
    name: cat,
    credits: yearEntries.filter(e => e.category === cat).reduce((sum, e) => sum + e.credits, 0),
  })).filter(c => c.credits > 0)

  const remaining = Math.max(targetHours - totalCredits, 0)

  return (
    <div className="space-y-5">
      {/* Main progress ring */}
      <div className="flex items-center gap-6">
        <div className="relative w-20 h-20 flex-shrink-0">
          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(11,20,38,0.08)" strokeWidth="8" />
            <circle cx="40" cy="40" r="32" fill="none" stroke="#00C2CB" strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 32}`}
              strokeDashoffset={`${2 * Math.PI * 32 * (1 - progress / 100)}`}
              className="transition-all duration-700"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-display font-semibold text-navy-900">{progress}%</span>
          </div>
        </div>
        <div>
          <p className="font-display text-2xl font-semibold text-navy-900">{formatCredits(totalCredits)}</p>
          <p className="text-sm text-navy-900/55 font-body">of {targetHours} credits</p>
          {remaining > 0 && (
            <p className="text-xs text-navy-900/40 font-body mt-1">{formatCredits(remaining)} remaining</p>
          )}
          {remaining === 0 && (
            <p className="text-xs text-teal-600 font-body font-medium mt-1">Goal achieved! 🎉</p>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div>
        <div className="h-2.5 bg-navy-900/8 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-teal-400 to-teal-600 rounded-full transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-navy-900/40 font-body mt-1.5">
          <span>0</span>
          <span>{targetHours} credits</span>
        </div>
      </div>

      {/* By category */}
      {byCategory.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-navy-900/8">
          <p className="text-xs font-body font-semibold text-navy-900/50 uppercase tracking-widest">By Category</p>
          {byCategory.map(cat => (
            <div key={cat.name} className="flex items-center justify-between gap-3">
              <p className="text-xs font-body text-navy-900/70 truncate">{cat.name}</p>
              <span className="text-xs font-semibold font-body text-teal-600 flex-shrink-0">{formatCredits(cat.credits)} cr</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
