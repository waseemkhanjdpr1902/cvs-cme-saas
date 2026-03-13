'use client'

export const dynamic = 'force-dynamic'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Mail, Lock } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

const schema = z.object({
  email:    z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})
type FormData = z.infer<typeof schema>

export default function LoginPage() {
  const router   = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({
      email:    data.email,
      password: data.password,
    })
    if (error) {
      toast.error(error.message)
      setLoading(false)
      return
    }
    toast.success('Welcome back!')
    router.push('/dashboard')
    router.refresh()
  }

  return (
    <div className="bg-white/8 backdrop-blur-sm border border-white/12 rounded-3xl p-8">
      <h1 className="font-display text-2xl font-semibold text-white mb-1">Welcome back</h1>
      <p className="text-white/55 font-body text-sm mb-8">Sign in to your MedFolio account</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="[&_label]:text-white/70 [&_input]:bg-white/8 [&_input]:border-white/15 [&_input]:text-white [&_input::placeholder]:text-white/30 [&_input:focus]:border-teal-500">
          <Input
            label="Email address"
            type="email"
            placeholder="dr.smith@hospital.org"
            leftAddon={<Mail className="w-4 h-4" />}
            {...register('email')}
            error={errors.email?.message}
          />
        </div>
        <div className="[&_label]:text-white/70 [&_input]:bg-white/8 [&_input]:border-white/15 [&_input]:text-white [&_input::placeholder]:text-white/30 [&_input:focus]:border-teal-500">
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            leftAddon={<Lock className="w-4 h-4" />}
            {...register('password')}
            error={errors.password?.message}
          />
        </div>

        <div className="flex justify-end">
          <Link href="/forgot-password" className="text-xs text-teal-400 hover:text-teal-300 font-body">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" variant="secondary" size="lg" loading={loading} className="w-full mt-2">
          Sign In
        </Button>
      </form>

      <p className="text-center text-sm font-body text-white/40 mt-6">
        Don&apos;t have an account?{' '}
        <Link href="/signup" className="text-teal-400 hover:text-teal-300 font-medium">
          Create one free
        </Link>
      </p>
    </div>
  )
}
