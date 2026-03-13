'use client'
import { useFieldArray, useFormContext } from 'react-hook-form'
import { Plus, Trash2, GripVertical } from 'lucide-react'
import { Input, Textarea } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import type { Resume } from '@/lib/validations/resume'

export function Experience() {
  const { register, control, watch, formState: { errors } } = useFormContext<Resume>()
  const { fields, append, remove } = useFieldArray({ control, name: 'experiences' })

  const addExperience = () => {
    append({
      institution: '', position: '', start_date: '', is_current: false,
      description: '', achievements: [], department: '', location: '', end_date: '',
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold text-navy-900">Clinical Experience</h2>
          <p className="text-sm text-navy-900/55 font-body mt-0.5">Positions, residencies, fellowships, and appointments</p>
        </div>
        <Button type="button" size="sm" variant="outline" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={addExperience}>
          Add Position
        </Button>
      </div>

      {fields.length === 0 && (
        <div className="border-2 border-dashed border-navy-900/15 rounded-2xl p-10 text-center">
          <p className="text-navy-900/40 font-body text-sm mb-3">No positions added yet</p>
          <Button type="button" size="sm" variant="secondary" onClick={addExperience}>
            Add your first position
          </Button>
        </div>
      )}

      <div className="space-y-4">
        {fields.map((field, i) => {
          const isCurrent = watch(`experiences.${i}.is_current`)
          return (
            <div key={field.id} className="border border-navy-900/10 rounded-2xl p-5 bg-white space-y-4 relative group">
              <div className="flex items-start justify-between gap-4">
                <GripVertical className="w-4 h-4 text-navy-900/25 mt-1 flex-shrink-0 cursor-grab" />
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Institution / Hospital" placeholder="Stanford Medical Center" required
                    {...register(`experiences.${i}.institution`)}
                    error={errors.experiences?.[i]?.institution?.message} />
                  <Input label="Department" placeholder="Department of Cardiology"
                    {...register(`experiences.${i}.department`)} />
                  <Input label="Position / Role" placeholder="Attending Physician" required
                    {...register(`experiences.${i}.position`)}
                    error={errors.experiences?.[i]?.position?.message} />
                  <Input label="Location" placeholder="Stanford, CA"
                    {...register(`experiences.${i}.location`)} />
                  <Input label="Start Date" type="month" required
                    {...register(`experiences.${i}.start_date`)}
                    error={errors.experiences?.[i]?.start_date?.message} />
                  <div className="space-y-2">
                    <Input label="End Date" type="month" disabled={isCurrent}
                      {...register(`experiences.${i}.end_date`)} />
                    <label className="flex items-center gap-2 text-sm font-body text-navy-900/70 cursor-pointer">
                      <input type="checkbox" {...register(`experiences.${i}.is_current`)}
                        className="rounded border-navy-900/30 text-teal-500 focus:ring-teal-500" />
                      Currently working here
                    </label>
                  </div>
                </div>
                <button type="button" onClick={() => remove(i)}
                  className="p-1.5 text-navy-900/25 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <Textarea label="Description" placeholder="Describe your responsibilities, patient population, procedures..."
                {...register(`experiences.${i}.description`)} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
