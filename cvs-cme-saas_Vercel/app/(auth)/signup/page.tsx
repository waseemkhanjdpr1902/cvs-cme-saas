'use client'

export const dynamic = 'force-dynamic'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { User, Mail, Lock } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { SPECIALTIES } from '@/lib/utils/constants'

const schema = z.object({
  full_name:  z.string().min(2, 'Full name is required'),
  email:      z.string().email('Invalid email'),
  specialty:  z.string().min(1, 'Please select your specialty'),
  password:   z.string().min(8, 'Password must be at least 8 characters'),
  confirm:    z.string(),
}).refine(d => d.password === d.confirm, { message: "Passwords don't match", path: ['confirm'] })

type FormData = z.infer<typeof schema>

export default function SignupPage() {
  const router   = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    const { error } = await supabase.auth.signUp({
      email:    data.email,
      password: data.password,
      options: {
        data: { full_name: data.full_name, specialty: data.specialty },
      },
    })
    if (error) {
      toast.error(error.message)
      setLoading(false)
      return
    }
    toast.success('Account created! Check your email to confirm.')
    router.push('/dashboard')
  }

  const inputStyles = '[&_label]:text-white/70 [&_input]:bg-white/8 [&_input]:border-white/15 [&_input]:text-white [&_input::placeholder]:text-white/30 [&_input:focus]:border-teal-500'
  const selectStyles = '[&_label]:text-white/70 [&_select]:bg-white/8 [&_select]:border-white/15 [&_select]:text-white [&_select:focus]:border-teal-500'

  return (
    <div className="bg-white/8 backdrop-blur-sm border border-white/12 rounded-3xl p-8">
      <h1 className="font-display text-2xl font-semibold text-white mb-1">Create your account</h1>
      <p className="text-white/55 font-body text-sm mb-8">Start building your medical portfolio for free</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className={inputStyles}>
          <Input label="Full name" placeholder="Dr. Jane Smith" leftAddon={<User className="w-4 h-4" />}
            {...register('full_name')} error={errors.full_name?.message} />
        </div>
        <div className={inputStyles}>
          <Input label="Email address" type="email" placeholder="dr.smith@hospital.org" leftAddon={<Mail className="w-4 h-4" />}
            {...register('email')} error={errors.email?.message} />
        </div>
        <div className={selectStyles}>
          <label className="text-sm font-medium text-white/70 font-body block mb-1.5">
            Specialty <span className="text-teal-400">*</span>
          </label>
          <select {...register('specialty')} className="w-full rounded-xl border bg-white/8 border-white/15 text-white px-3.5 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500">
            <option value="">Select your specialty</option>
            {SPECIALTIES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.specialty && <p className="text-xs text-red-400 mt-1">{errors.specialty.message}</p>}
        </div>
        <div className={inputStyles}>
          <Input label="Password" type="password" placeholder="Min. 8 characters" leftAddon={<Lock className="w-4 h-4" />}
            {...register('password')} error={errors.password?.message} />
        </div>
        <div className={inputStyles}>
          <Input label="Confirm password" type="password" placeholder="••••••••" leftAddon={<Lock className="w-4 h-4" />}
            {...register('confirm')} error={errors.confirm?.message} />
        </div>

        <Button type="submit" variant="secondary" size="lg" loading={loading} className="w-full mt-2">
          Create Account
        </Button>
      </form>

      <p className="text-center text-xs font-body text-white/35 mt-4">
        By signing up, you agree to our{' '}
        <Link href="/terms" className="text-teal-400 hover:underline">Terms</Link>{' '}and{' '}
        <Link href="/privacy" className="text-teal-400 hover:underline">Privacy Policy</Link>
      </p>

      <p className="text-center text-sm font-body text-white/40 mt-5">
        Already have an account?{' '}
        <Link href="/login" className="text-teal-400 hover:text-teal-300 font-medium">Sign in</Link>
      </p>
    </div>
  )
}
