'use client'
import { useFormContext } from 'react-hook-form'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { SPECIALTIES, US_STATES } from '@/lib/utils/constants'
import type { Resume } from '@/lib/validations/resume'

export function PersonalInfo() {
  const { register, formState: { errors } } = useFormContext<Resume>()
  const e = errors.personal_info

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold text-navy-900 mb-1">Personal Information</h2>
        <p className="text-sm text-navy-900/55 font-body">Your contact details and professional headline</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Full Name" placeholder="Dr. Jane Smith" required
          {...register('personal_info.full_name')} error={e?.full_name?.message} />
        <Input label="Professional Title" placeholder="Cardiologist" required
          {...register('personal_info.title')} error={e?.title?.message} />
      </div>

      <Select
        label="Specialty" required
        options={SPECIALTIES.map(s => ({ value: s, label: s }))}
        placeholder="Select your specialty"
        {...register('personal_info.specialty')}
        error={e?.specialty?.message}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Email" type="email" placeholder="dr.smith@hospital.org" required
          {...register('personal_info.email')} error={e?.email?.message} />
        <Input label="Phone" type="tel" placeholder="+1 (555) 000-0000"
          {...register('personal_info.phone')} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <Input label="City" placeholder="San Francisco"
          {...register('personal_info.city')} />
        <Select
          label="State"
          options={US_STATES.map(s => ({ value: s, label: s }))}
          placeholder="Select state"
          {...register('personal_info.state')}
        />
        <Input label="ZIP" placeholder="94102"
          {...register('personal_info.zip')} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="LinkedIn URL" type="url" placeholder="https://linkedin.com/in/..."
          {...register('personal_info.linkedin_url')} error={e?.linkedin_url?.message} />
        <Input label="Website / Portfolio" type="url" placeholder="https://..."
          {...register('personal_info.website_url')} error={e?.website_url?.message} />
      </div>

      <Textarea
        label="Professional Summary"
        placeholder="Brief summary of your clinical expertise, research interests, and career goals..."
        hint="Aim for 3–5 sentences. Keep it focused on your most notable achievements."
        {...register('personal_info.summary')}
      />
    </div>
  )
}
