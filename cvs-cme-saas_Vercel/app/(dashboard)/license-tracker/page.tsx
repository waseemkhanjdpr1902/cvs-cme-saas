'use client'
export const dynamic = 'force-dynamic'
import { useState, useEffect } from 'react'
import { Plus, ShieldCheck, AlertTriangle, CheckCircle, XCircle, Pencil, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createClient } from '@/lib/supabase/client'
import { LicenseSchema, type License } from '@/lib/validations/cme'
import { LICENSE_TYPES, US_STATES } from '@/lib/utils/constants'
import { Button } from '@/components/ui/Button'
import { Input, Select, Textarea } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { Modal, ConfirmModal } from '@/components/ui/Modal'
import { formatDate, daysUntil, isExpiringSoon, isExpired, cn } from '@/lib/utils/helpers'

type LicenseRow = License & { id: string }

function StatusBadge({ expiry, status }: { expiry?: string; status: string }) {
  const expired = isExpired(expiry) || status === 'expired'
  const expiring = isExpiringSoon(expiry) && !expired
  if (expired) return <span className="flex items-center gap-1 text-xs text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded-full"><XCircle className="w-3 h-3" />Expired</span>
  if (expiring) return <span className="flex items-center gap-1 text-xs text-gold-600 bg-gold-400/10 border border-gold-400/25 px-2 py-0.5 rounded-full"><AlertTriangle className="w-3 h-3" />Expiring</span>
  return <span className="flex items-center gap-1 text-xs text-teal-600 bg-teal-500/10 border border-teal-500/20 px-2 py-0.5 rounded-full"><CheckCircle className="w-3 h-3" />Active</span>
}

export default function LicenseTrackerPage() {
  const supabase = createClient()
  const [licenses, setLicenses]   = useState<LicenseRow[]>([])
  const [loading, setLoading]     = useState(true)
  const [formOpen, setFormOpen]   = useState(false)
  const [editing, setEditing]     = useState<LicenseRow | null>(null)
  const [saving, setSaving]       = useState(false)
  const [deleteId, setDeleteId]   = useState<string | null>(null)
  const [deleting, setDeleting]   = useState(false)

  const emptyLicense: License = {
    type: '', license_number: '', issuing_body: '',
    state: '', issue_date: '', expiry_date: '',
    status: 'active', notes: '', renewal_url: '',
  }

  const { register, handleSubmit, reset, formState: { errors } } = useForm<License>({
    resolver: zodResolver(LicenseSchema),
    defaultValues: emptyLicense,
  })

  useEffect(() => {
    if (editing) reset(editing)
    else reset(emptyLicense)
  }, [editing])

  useEffect(() => { fetchLicenses() }, [])

  const fetchLicenses = async () => {
    setLoading(true)
    const { data } = await supabase.from('licenses').select('*').order('expiry_date', { ascending: true })
    setLicenses((data as LicenseRow[]) ?? [])
    setLoading(false)
  }

  const onSubmit = async (data: License) => {
    setSaving(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    if (editing?.id) {
      const { error } = await supabase.from('licenses').update(data).eq('id', editing.id)
      if (error) { toast.error('Failed to update'); setSaving(false); return }
      toast.success('License updated')
    } else {
      const { error } = await supabase.from('licenses').insert({ ...data, user_id: user.id })
      if (error) { toast.error('Failed to add license'); setSaving(false); return }
      toast.success('License added!')
    }

    await fetchLicenses(); setSaving(false); setFormOpen(false); setEditing(null)
  }

  const handleDelete = async () => {
    if (!deleteId) return
    setDeleting(true)
    await supabase.from('licenses').delete().eq('id', deleteId)
    toast.success('License removed')
    setDeleteId(null); setDeleting(false); await fetchLicenses()
  }

  const expiring = licenses.filter(l => isExpiringSoon(l.expiry_date) && !isExpired(l.expiry_date))
  const expired = licenses.filter(l => isExpired(l.expiry_date))

  return (
    <div className="space-y-6 stagger">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy-900">License Tracker</h1>
          <p className="text-sm text-navy-900/55 font-body mt-0.5">Manage your professional licenses and credentials</p>
        </div>
        <Button size="sm" variant="secondary" leftIcon={<Plus className="w-4 h-4" />} onClick={() => setFormOpen(true)}>
          Add License
        </Button>
      </div>

      {/* Alert banners */}
      {expired.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-2xl px-5 py-4 flex items-center gap-3">
          <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          <p className="text-sm font-body text-red-700">
            <strong>{expired.length} license{expired.length > 1 ? 's have' : ' has'} expired.</strong> Renew immediately to maintain compliance.
          </p>
        </div>
      )}
      {expiring.length > 0 && (
        <div className="bg-gold-400/8 border border-gold-400/25 rounded-2xl px-5 py-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-gold-500 flex-shrink-0" />
          <p className="text-sm font-body text-gold-700">
            <strong>{expiring.length} license{expiring.length > 1 ? 's expire' : ' expires'} within 90 days.</strong> Start renewal process soon.
          </p>
        </div>
      )}

      {/* Licenses grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3].map(i => <div key={i} className="h-36 bg-navy-900/5 rounded-2xl animate-pulse" />)}
        </div>
      ) : licenses.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-navy-900/12 rounded-2xl">
          <ShieldCheck className="w-10 h-10 text-navy-900/20 mx-auto mb-3" />
          <p className="font-display text-lg font-medium text-navy-900/50">No licenses added</p>
          <p className="text-sm text-navy-900/40 font-body mt-1 mb-5">Add your professional licenses to track their status</p>
          <Button variant="secondary" onClick={() => setFormOpen(true)}>Add first license</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {licenses.map(l => {
            const days = l.expiry_date ? daysUntil(l.expiry_date) : null
            const exp = isExpired(l.expiry_date)
            const expiring = isExpiringSoon(l.expiry_date) && !exp
            return (
              <Card key={l.id} className={cn('group relative', exp && 'border-red-200', expiring && 'border-gold-400/30')}>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className={cn('p-2 rounded-xl', exp ? 'bg-red-50' : expiring ? 'bg-gold-400/10' : 'bg-teal-500/10')}>
                    <ShieldCheck className={cn('w-5 h-5', exp ? 'text-red-500' : expiring ? 'text-gold-500' : 'text-teal-600')} />
                  </div>
                  <StatusBadge expiry={l.expiry_date} status={l.status} />
                </div>

                <h3 className="font-display font-semibold text-navy-900 text-sm mb-0.5 line-clamp-2">{l.type}</h3>
                {l.state && <p className="text-xs text-navy-900/55 font-body">{l.state} · {l.issuing_body}</p>}
                <p className="text-xs text-navy-900/45 font-body mt-1">#{l.license_number}</p>

                <div className="mt-3 pt-3 border-t border-navy-900/6">
                  <p className={cn('text-xs font-body font-medium', exp ? 'text-red-600' : expiring ? 'text-gold-600' : 'text-navy-900/50')}>
                    {!l.expiry_date ? 'No expiry date' : exp ? `Expired ${Math.abs(days!)}d ago` : `Expires in ${days}d · ${formatDate(l.expiry_date)}`}
                  </p>
                </div>

                <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => { setEditing(l); setFormOpen(true) }}
                    className="p-1 text-navy-900/30 hover:text-navy-900 hover:bg-navy-900/6 rounded-lg transition-colors">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => setDeleteId(l.id)}
                    className="p-1 text-navy-900/30 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {/* Form modal */}
      <Modal open={formOpen} onClose={() => { setFormOpen(false); setEditing(null) }}
        title={editing ? 'Edit License' : 'Add License'}
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => { setFormOpen(false); setEditing(null) }} disabled={saving}>Cancel</Button>
            <Button variant="secondary" loading={saving} onClick={handleSubmit(onSubmit)}>
              {editing ? 'Update License' : 'Add License'}
            </Button>
          </>
        }
      >
        <form className="space-y-4" onSubmit={e => e.preventDefault()}>
          <Select label="License Type" required
            options={LICENSE_TYPES.map(t => ({ value: t, label: t }))}
            placeholder="Select license type"
            {...register('type')} error={errors.type?.message} />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="License Number" placeholder="CA12345678" required
              {...register('license_number')} error={errors.license_number?.message} />
            <Select label="State (if applicable)"
              options={US_STATES.map(s => ({ value: s, label: s }))}
              placeholder="Select state"
              {...register('state')} />
          </div>
          <Input label="Issuing Body" placeholder="California Medical Board" required
            {...register('issuing_body')} error={errors.issuing_body?.message} />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Issue Date" type="date" required
              {...register('issue_date')} error={errors.issue_date?.message} />
            <Input label="Expiry Date" type="date" required
              {...register('expiry_date')} error={errors.expiry_date?.message} />
          </div>
          <Input label="Renewal URL (optional)" type="url" placeholder="https://..."
            {...register('renewal_url')} error={errors.renewal_url?.message} />
          <Textarea label="Notes (optional)" {...register('notes')} />
        </form>
      </Modal>

      <ConfirmModal
        open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete}
        title="Remove License" description="This will remove the license from your tracker. This cannot be undone."
        confirmLabel="Remove" danger loading={deleting}
      />
    </div>
  )
}
