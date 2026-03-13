'use client'
export const dynamic = 'force-dynamic'
import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { User, Lock, Bell } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { Input, Select } from '@/components/ui/Input'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { SPECIALTIES } from '@/lib/utils/constants'

interface ProfileForm {
  full_name: string; specialty: string; title: string; phone: string
}

export default function SettingsPage() {
  const supabase = createClient()
  const [tab, setTab] = useState<'profile' | 'security' | 'notifications'>('profile')
  const [saving, setSaving] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ProfileForm>()

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      if (data) reset(data)
    }
    load()
  }, [])

  const onSaveProfile = async (data: ProfileForm) => {
    setSaving(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { error } = await supabase.from('profiles').upsert({ id: user.id, ...data, updated_at: new Date().toISOString() })
    if (error) toast.error('Failed to save')
    else toast.success('Profile updated!')
    setSaving(false)
  }

  const tabs = [
    { id: 'profile' as const, label: 'Profile', icon: User },
    { id: 'security' as const, label: 'Security', icon: Lock },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
  ]

  return (
    <div className="space-y-6 max-w-3xl stagger">
      <div>
        <h1 className="font-display text-2xl font-semibold text-navy-900">Settings</h1>
        <p className="text-sm text-navy-900/55 font-body mt-0.5">Manage your account preferences</p>
      </div>

      {/* Tab nav */}
      <div className="flex gap-1 bg-navy-900/5 rounded-xl p-1 w-fit">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-body font-medium transition-all ${tab === id ? 'bg-white text-navy-900 shadow-sm' : 'text-navy-900/50 hover:text-navy-900'}`}>
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <Card>
          <CardHeader><CardTitle>Profile Information</CardTitle></CardHeader>
          <form onSubmit={handleSubmit(onSaveProfile)} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Full Name" placeholder="Dr. Jane Smith" {...register('full_name')} />
              <Input label="Professional Title" placeholder="Cardiologist" {...register('title')} />
            </div>
            <Select label="Specialty"
              options={SPECIALTIES.map(s => ({ value: s, label: s }))}
              placeholder="Select specialty" {...register('specialty')} />
            <Input label="Phone" type="tel" placeholder="+1 (555) 000-0000" {...register('phone')} />
            <div className="flex justify-end pt-2">
              <Button type="submit" variant="secondary" loading={saving}>Save Changes</Button>
            </div>
          </form>
        </Card>
      )}

      {tab === 'security' && (
        <Card>
          <CardHeader><CardTitle>Security</CardTitle></CardHeader>
          <div className="space-y-4">
            <Input label="Current Password" type="password" placeholder="••••••••" />
            <Input label="New Password" type="password" placeholder="Min. 8 characters" />
            <Input label="Confirm New Password" type="password" placeholder="••••••••" />
            <div className="flex justify-end pt-2">
              <Button variant="secondary">Update Password</Button>
            </div>
          </div>
        </Card>
      )}

      {tab === 'notifications' && (
        <Card>
          <CardHeader><CardTitle>Notification Preferences</CardTitle></CardHeader>
          <div className="space-y-4">
            {[
              { label: 'License expiry reminders (90, 60, 30 days)', defaultChecked: true },
              { label: 'CME credit milestone alerts', defaultChecked: true },
              { label: 'Monthly progress digest', defaultChecked: false },
              { label: 'Product updates and news', defaultChecked: false },
            ].map(pref => (
              <label key={pref.label} className="flex items-center justify-between gap-4 py-2 border-b border-navy-900/6 last:border-0 cursor-pointer">
                <span className="text-sm font-body text-navy-900/80">{pref.label}</span>
                <input type="checkbox" defaultChecked={pref.defaultChecked}
                  className="w-4 h-4 rounded border-navy-900/30 text-teal-500 focus:ring-teal-500" />
              </label>
            ))}
            <div className="flex justify-end pt-2">
              <Button variant="secondary" onClick={() => toast.success('Preferences saved!')}>Save Preferences</Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
