'use client'
import { useFieldArray, useFormContext } from 'react-hook-form'
import { Plus, Trash2, GripVertical } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import type { Resume } from '@/lib/validations/resume'

const DEGREE_OPTIONS = [
  { value: 'MD', label: 'MD — Doctor of Medicine' },
  { value: 'DO', label: 'DO — Doctor of Osteopathic Medicine' },
  { value: 'PhD', label: 'PhD — Doctor of Philosophy' },
  { value: 'BS', label: 'BS — Bachelor of Science' },
  { value: 'BA', label: 'BA — Bachelor of Arts' },
  { value: 'MS', label: 'MS — Master of Science' },
  { value: 'MPH', label: 'MPH — Master of Public Health' },
  { value: 'MBA', label: 'MBA — Master of Business Administration' },
  { value: 'Residency', label: 'Residency' },
  { value: 'Fellowship', label: 'Fellowship' },
  { value: 'Other', label: 'Other' },
]

export function Education() {
  const { register, control, watch, formState: { errors } } = useFormContext<Resume>()
  const { fields, append, remove } = useFieldArray({ control, name: 'educations' })

  const addEducation = () => {
    append({ institution: '', degree: '', start_date: '', is_current: false, field: '', location: '', end_date: '', gpa: '', honors: '' })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold text-navy-900">Education & Training</h2>
          <p className="text-sm text-navy-900/55 font-body mt-0.5">Medical school, residency, fellowship, and degrees</p>
        </div>
        <Button type="button" size="sm" variant="outline" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={addEducation}>
          Add Education
        </Button>
      </div>

      {fields.length === 0 && (
        <div className="border-2 border-dashed border-navy-900/15 rounded-2xl p-10 text-center">
          <p className="text-navy-900/40 font-body text-sm mb-3">No education entries added</p>
          <Button type="button" size="sm" variant="secondary" onClick={addEducation}>Add education</Button>
        </div>
      )}

      <div className="space-y-4">
        {fields.map((field, i) => {
          const isCurrent = watch(`educations.${i}.is_current`)
          return (
            <div key={field.id} className="border border-navy-900/10 rounded-2xl p-5 bg-white space-y-4 relative group">
              <div className="flex items-start justify-between gap-4">
                <GripVertical className="w-4 h-4 text-navy-900/25 mt-1 flex-shrink-0 cursor-grab" />
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Institution" placeholder="Harvard Medical School" required
                    {...register(`educations.${i}.institution`)}
                    error={errors.educations?.[i]?.institution?.message} />
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-navy-900/80 font-body block">
                      Degree <span className="text-teal-500">*</span>
                    </label>
                    <select {...register(`educations.${i}.degree`)}
                      className="w-full rounded-xl border border-navy-900/15 bg-white px-3.5 py-2.5 text-sm text-navy-900 font-body focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 hover:border-navy-900/30 transition-all">
                      <option value="">Select degree type</option>
                      {DEGREE_OPTIONS.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
                    </select>
                  </div>
                  <Input label="Field of Study" placeholder="Internal Medicine"
                    {...register(`educations.${i}.field`)} />
                  <Input label="Location" placeholder="Boston, MA"
                    {...register(`educations.${i}.location`)} />
                  <Input label="Start Date" type="month" required
                    {...register(`educations.${i}.start_date`)}
                    error={errors.educations?.[i]?.start_date?.message} />
                  <div className="space-y-2">
                    <Input label="End Date" type="month" disabled={isCurrent}
                      {...register(`educations.${i}.end_date`)} />
                    <label className="flex items-center gap-2 text-sm font-body text-navy-900/70 cursor-pointer">
                      <input type="checkbox" {...register(`educations.${i}.is_current`)}
                        className="rounded border-navy-900/30 text-teal-500 focus:ring-teal-500" />
                      Currently enrolled
                    </label>
                  </div>
                  <Input label="GPA / Honors" placeholder="3.9 / 4.0, Alpha Omega Alpha"
                    {...register(`educations.${i}.honors`)} />
                </div>
                <button type="button" onClick={() => remove(i)}
                  className="p-1.5 text-navy-900/25 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
