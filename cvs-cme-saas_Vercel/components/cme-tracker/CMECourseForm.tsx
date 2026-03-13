'use client'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CMEEntrySchema, type CMEEntry } from '@/lib/validations/cme'
import { CME_CATEGORIES, CME_ACTIVITY_TYPES, SPECIALTIES } from '@/lib/utils/constants'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'

// initial can include an id (when editing an existing row)
export type CMEFormEntry = CMEEntry & { id?: string }

interface CMECourseFormProps {
  open:     boolean
  onClose:  () => void
  onSubmit: (data: CMEEntry) => Promise<void>
  initial?: CMEFormEntry
  loading?: boolean
}

const empty: CMEEntry = {
  title: '', provider: '', activity_type: '', category: '',
  credits: 1, completion_date: '', notes: '',
  expiry_date: '', specialty: '', accreditation: '', certificate_url: '',
}

export function CMECourseForm({ open, onClose, onSubmit, initial, loading }: CMECourseFormProps) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<CMEEntry>({
    resolver: zodResolver(CMEEntrySchema),
    defaultValues: empty,
  })

  // Reset form whenever the modal opens with new data
  useEffect(() => {
    if (open) {
      reset(initial ? { ...empty, ...initial } : empty)
    }
  }, [open, initial, reset])

  const handleClose = () => { reset(empty); onClose() }
  const isEditing = Boolean(initial?.id)

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={isEditing ? 'Edit CME Activity' : 'Log CME Activity'}
      description="Record a completed continuing medical education activity"
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={handleClose} disabled={loading}>Cancel</Button>
          <Button variant="secondary" loading={loading} onClick={handleSubmit(onSubmit)}>
            {isEditing ? 'Update Activity' : 'Log Activity'}
          </Button>
        </>
      }
    >
      <form className="space-y-4" onSubmit={e => e.preventDefault()}>
        <Input label="Activity Title" placeholder="Managing Heart Failure in 2024" required
          {...register('title')} error={errors.title?.message} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Provider / Organizer" placeholder="ACC, AHA, UpToDate..." required
            {...register('provider')} error={errors.provider?.message} />
          <div>
            <label className="text-sm font-medium text-navy-900/80 font-body block mb-1.5">
              Credits <span className="text-teal-500">*</span>
            </label>
            <input type="number" step="0.25" min="0.25" max="99"
              className="w-full rounded-xl border border-navy-900/15 bg-white px-3.5 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
              {...register('credits', { valueAsNumber: true })}
            />
            {errors.credits && <p className="text-xs text-red-500 mt-1">{errors.credits.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select label="CME Category" required
            options={CME_CATEGORIES.map(c => ({ value: c, label: c }))}
            placeholder="Select category"
            {...register('category')} error={errors.category?.message} />
          <Select label="Activity Type" required
            options={CME_ACTIVITY_TYPES.map(t => ({ value: t, label: t }))}
            placeholder="Select type"
            {...register('activity_type')} error={errors.activity_type?.message} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Completion Date" type="date" required
            {...register('completion_date')} error={errors.completion_date?.message} />
          <Input label="Expiry Date (optional)" type="date"
            {...register('expiry_date')} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select label="Specialty (optional)"
            options={SPECIALTIES.map(s => ({ value: s, label: s }))}
            placeholder="Select specialty"
            {...register('specialty')} />
          <Input label="Accreditation Body" placeholder="ACCME, ANCC..."
            {...register('accreditation')} />
        </div>

        <Input label="Certificate URL (optional)" type="url" placeholder="https://..."
          {...register('certificate_url')} error={errors.certificate_url?.message} />

        <Textarea label="Notes (optional)" placeholder="Additional notes about this activity..."
          {...register('notes')} />
      </form>
    </Modal>
  )
}
