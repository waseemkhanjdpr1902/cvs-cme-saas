'use client'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import { Save, ChevronLeft, ChevronRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { ResumeSchema, type Resume } from '@/lib/validations/resume'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { PersonalInfo } from '@/components/cv-builder/PersonalInfo'
import { Experience } from '@/components/cv-builder/Experience'
import { Education } from '@/components/cv-builder/Education'
import { Skills } from '@/components/cv-builder/Skills'
import { ResumePreview } from '@/components/cv-builder/ResumePreview'
import { cn } from '@/lib/utils/helpers'

const STEPS = [
  { id: 'personal',    label: 'Personal Info' },
  { id: 'experience',  label: 'Experience' },
  { id: 'education',   label: 'Education' },
  { id: 'skills',      label: 'Skills' },
]

// Inner component that safely uses useSearchParams inside Suspense
function CVBuilderInner() {
  const searchParams = useSearchParams()
  const resumeId = searchParams.get('id')
  const [step, setStep] = useState(0)
  const [saving, setSaving] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const supabase = createClient()

  const methods = useForm<Resume>({
    resolver: zodResolver(ResumeSchema),
    defaultValues: {
      title: 'My CV',
      template: 'modern',
      personal_info: { full_name: '', title: '', specialty: '', email: '' },
      experiences: [],
      educations: [],
      skills: [],
      publications: [],
      certifications: [],
    },
  })

  useEffect(() => {
    if (!resumeId) return
    const load = async () => {
      const { data } = await supabase.from('resumes').select('*').eq('id', resumeId).single()
      if (data) methods.reset(data.data as Resume)
    }
    load()
  }, [resumeId])

  const onSave = async () => {
    setSaving(true)
    const values = methods.getValues()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    if (resumeId) {
      const { error } = await supabase.from('resumes').update({
        title: values.title,
        data: values,
        updated_at: new Date().toISOString(),
      }).eq('id', resumeId)
      if (error) toast.error('Failed to save')
      else toast.success('Resume saved!')
    } else {
      const { error } = await supabase.from('resumes').insert({
        user_id: user.id,
        title: values.title,
        data: values,
        template: values.template,
      })
      if (error) toast.error('Failed to save')
      else toast.success('Resume created!')
    }
    setSaving(false)
  }

  return (
    <FormProvider {...methods}>
      <div className="flex flex-col h-[calc(100vh-4rem)]">
        {/* Top bar */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 max-w-xs">
            <Input placeholder="Resume title" {...methods.register('title')} className="font-display font-semibold" />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button type="button" size="sm" variant="outline" onClick={() => setShowPreview(p => !p)}>
              {showPreview ? 'Hide Preview' : 'Show Preview'}
            </Button>
            <Button type="button" size="sm" variant="primary" leftIcon={<Save className="w-3.5 h-3.5" />} loading={saving} onClick={onSave}>
              Save
            </Button>
          </div>
        </div>

        <div className={cn('flex flex-1 gap-6 overflow-hidden', showPreview && 'grid grid-cols-2')}>
          {/* Left: steps + form */}
          <div className="flex flex-col min-w-0">
            {/* Step tabs */}
            <div className="flex gap-1 mb-6 bg-navy-900/5 rounded-xl p-1 w-fit">
              {STEPS.map((s, i) => (
                <button key={s.id} type="button" onClick={() => setStep(i)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm font-body font-medium transition-all',
                    i === step
                      ? 'bg-white text-navy-900 shadow-sm'
                      : 'text-navy-900/50 hover:text-navy-900'
                  )}>
                  {s.label}
                </button>
              ))}
            </div>

            {/* Step content */}
            <div className="flex-1 overflow-y-auto bg-white rounded-2xl border border-navy-900/8 p-6">
              {step === 0 && <PersonalInfo />}
              {step === 1 && <Experience />}
              {step === 2 && <Education />}
              {step === 3 && <Skills />}
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-4">
              <Button type="button" size="sm" variant="ghost" leftIcon={<ChevronLeft className="w-3.5 h-3.5" />}
                disabled={step === 0} onClick={() => setStep(p => p - 1)}>
                Previous
              </Button>
              <Button type="button" size="sm" variant={step === STEPS.length - 1 ? 'secondary' : 'primary'}
                rightIcon={<ChevronRight className="w-3.5 h-3.5" />}
                onClick={() => step < STEPS.length - 1 ? setStep(p => p + 1) : onSave()}>
                {step === STEPS.length - 1 ? 'Save Resume' : 'Next'}
              </Button>
            </div>
          </div>

          {/* Right: preview */}
          {showPreview && (
            <div className="flex flex-col overflow-hidden">
              <ResumePreview />
            </div>
          )}
        </div>
      </div>
    </FormProvider>
  )
}

// Wrap in Suspense — required by Next.js 14 when using useSearchParams
export default function CVBuilderPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <CVBuilderInner />
    </Suspense>
  )
}
