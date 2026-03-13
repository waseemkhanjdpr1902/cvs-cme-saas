'use client'
import { useFieldArray, useFormContext } from 'react-hook-form'
import { Plus, X } from 'lucide-react'
import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils/helpers'
import type { Resume } from '@/lib/validations/resume'

const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'] as const

const levelColor: Record<string, string> = {
  Beginner:     'bg-navy-900/8 text-navy-900/60',
  Intermediate: 'bg-teal-500/10 text-teal-600',
  Advanced:     'bg-gold-400/10 text-gold-600',
  Expert:       'bg-navy-900 text-white',
}

export function Skills() {
  const { register, control, watch, setValue } = useFormContext<Resume>()
  const { fields, append, remove } = useFieldArray({ control, name: 'skills' })
  const [input, setInput] = useState('')

  const addSkill = (name?: string) => {
    const skillName = (name || input).trim()
    if (!skillName) return
    append({ name: skillName, category: 'Clinical', level: 'Advanced' })
    setInput('')
  }

  const QUICK_SKILLS = [
    'Electronic Health Records', 'ACLS', 'BLS', 'ATLS',
    'Echocardiography', 'Ultrasound', 'Laparoscopy', 'Endoscopy',
    'Clinical Research', 'Teaching', 'Telemedicine', 'Point-of-Care Testing',
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold text-navy-900">Skills & Competencies</h2>
        <p className="text-sm text-navy-900/55 font-body mt-0.5">Clinical procedures, research methods, technologies</p>
      </div>

      {/* Quick add */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill() } }}
          placeholder="Type a skill and press Enter"
          className="flex-1 rounded-xl border border-navy-900/15 bg-white px-3.5 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
        />
        <Button type="button" size="md" variant="outline" onClick={() => addSkill()} leftIcon={<Plus className="w-3.5 h-3.5" />}>
          Add
        </Button>
      </div>

      {/* Quick skills */}
      <div>
        <p className="text-xs font-body text-navy-900/45 uppercase tracking-widest mb-3">Quick add</p>
        <div className="flex flex-wrap gap-2">
          {QUICK_SKILLS.filter(s => !fields.find(f => f.name === s)).map(s => (
            <button key={s} type="button" onClick={() => addSkill(s)}
              className="text-xs font-body px-3 py-1.5 rounded-full border border-navy-900/15 text-navy-900/60 hover:border-teal-500 hover:text-teal-600 hover:bg-teal-500/5 transition-all">
              + {s}
            </button>
          ))}
        </div>
      </div>

      {/* Skills list */}
      {fields.length > 0 && (
        <div className="space-y-2">
          {fields.map((field, i) => {
            const level = watch(`skills.${i}.level`) ?? 'Advanced'
            return (
              <div key={field.id} className="flex items-center gap-3 p-3 rounded-xl border border-navy-900/10 bg-white group">
                <span className="flex-1 text-sm font-body font-medium text-navy-900">{watch(`skills.${i}.name`)}</span>
                <div className="flex gap-1">
                  {LEVELS.map(l => (
                    <button key={l} type="button"
                      onClick={() => setValue(`skills.${i}.level`, l)}
                      className={cn(
                        'text-[11px] font-body px-2 py-0.5 rounded-full transition-all',
                        level === l ? levelColor[l] : 'text-navy-900/40 hover:text-navy-900/60'
                      )}>
                      {l}
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => remove(i)}
                  className="p-1 text-navy-900/20 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
