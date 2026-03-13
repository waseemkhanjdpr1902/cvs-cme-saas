'use client'
export const dynamic = 'force-dynamic'
import { useState, useEffect } from 'react'
import { Plus, Filter } from 'lucide-react'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase/client'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { CMECourseForm, type CMEFormEntry } from '@/components/cme-tracker/CMECourseForm'
import { CMETable } from '@/components/cme-tracker/CMETable'
import { CreditsSummary } from '@/components/cme-tracker/CreditsSummary'
import type { CMEEntry } from '@/lib/validations/cme'

type CMERow = CMEEntry & { id: string }

export default function CMETrackerPage() {
  const supabase = createClient()
  const [entries, setEntries]         = useState<CMERow[]>([])
  const [loading, setLoading]         = useState(true)
  const [formOpen, setFormOpen]       = useState(false)
  const [editing, setEditing]         = useState<CMERow | null>(null)
  const [saving, setSaving]           = useState(false)
  const [year, setYear]               = useState(new Date().getFullYear())
  const [targetHours, setTargetHours] = useState(60)

  useEffect(() => { fetchEntries() }, [])

  const fetchEntries = async () => {
    setLoading(true)
    const { data } = await supabase.from('cme_entries').select('*').order('completion_date', { ascending: false })
    setEntries((data as CMERow[]) ?? [])
    setLoading(false)
  }

  const handleSubmit = async (data: CMEEntry) => {
    setSaving(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setSaving(false); return }

    if (editing?.id) {
      const { error } = await supabase.from('cme_entries').update({ ...data }).eq('id', editing.id)
      if (error) { toast.error('Failed to update'); setSaving(false); return }
      toast.success('Activity updated')
    } else {
      const { error } = await supabase.from('cme_entries').insert({ ...data, user_id: user.id })
      if (error) { toast.error('Failed to log activity'); setSaving(false); return }
      toast.success('Activity logged!')
    }

    await fetchEntries()
    setSaving(false)
    setFormOpen(false)
    setEditing(null)
  }

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('cme_entries').delete().eq('id', id)
    if (error) { toast.error('Failed to delete'); return }
    toast.success('Entry deleted')
    await fetchEntries()
  }

  const openEdit = (entry: CMERow) => { setEditing(entry); setFormOpen(true) }
  const closeForm = () => { setFormOpen(false); setEditing(null) }

  const initialEntry: CMEFormEntry | undefined = editing ?? undefined
  const yearOptions = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i)

  return (
    <div className="space-y-6 stagger">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy-900">CME Tracker</h1>
          <p className="text-sm text-navy-900/55 font-body mt-0.5">Track and manage your continuing medical education credits</p>
        </div>
        <Button size="sm" variant="secondary" leftIcon={<Plus className="w-4 h-4" />} onClick={() => setFormOpen(true)}>
          Log Activity
        </Button>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-base font-semibold text-navy-900">Progress</h2>
              <select value={year} onChange={e => setYear(+e.target.value)}
                className="text-xs border border-navy-900/15 rounded-lg px-2 py-1 font-body text-navy-900/70 focus:outline-none focus:ring-1 focus:ring-teal-500">
                {yearOptions.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <CreditsSummary entries={entries} targetHours={targetHours} year={year} />
          </Card>
          <Card>
            <h2 className="font-display text-sm font-semibold text-navy-900 mb-3">Annual Goal</h2>
            <div className="flex items-center gap-2">
              <input type="number" min={1} max={200} value={targetHours}
                onChange={e => setTargetHours(+e.target.value)}
                className="w-20 border border-navy-900/15 rounded-lg px-2 py-1.5 text-sm font-body text-navy-900 focus:outline-none focus:ring-1 focus:ring-teal-500" />
              <span className="text-sm text-navy-900/60 font-body">credits / year</span>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card padded={false}>
            <div className="px-5 py-4 border-b border-navy-900/8 flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-navy-900">
                Activities ({entries.length})
              </h2>
              <Button size="sm" variant="ghost" leftIcon={<Filter className="w-3.5 h-3.5" />}>Filter</Button>
            </div>
            {loading ? (
              <div className="p-8 text-center">
                <div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto" />
              </div>
            ) : (
              <CMETable entries={entries} onEdit={openEdit} onDelete={handleDelete} />
            )}
          </Card>
        </div>
      </div>

      <CMECourseForm
        open={formOpen}
        onClose={closeForm}
        onSubmit={handleSubmit}
        initial={initialEntry}
        loading={saving}
      />
    </div>
  )
}
