'use client'
export const dynamic = 'force-dynamic'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, FileText, Trash2, Pencil, Clock } from 'lucide-react'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { ConfirmModal } from '@/components/ui/Modal'
import { formatDate } from '@/lib/utils/helpers'

interface ResumeRow { id: string; title: string; template: string; updated_at: string; created_at: string }

export default function MyResumesPage() {
  const supabase = createClient()
  const [resumes, setResumes]   = useState<ResumeRow[]>([])
  const [loading, setLoading]   = useState(true)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => { loadResumes() }, [])

  const loadResumes = async () => {
    setLoading(true)
    const { data } = await supabase.from('resumes').select('id, title, template, updated_at, created_at').order('updated_at', { ascending: false })
    setResumes((data as ResumeRow[]) ?? [])
    setLoading(false)
  }

  const handleDelete = async () => {
    if (!deleteId) return
    setDeleting(true)
    const { error } = await supabase.from('resumes').delete().eq('id', deleteId)
    if (error) { toast.error('Failed to delete'); setDeleting(false); return }
    toast.success('Resume deleted')
    setDeleteId(null)
    setDeleting(false)
    await loadResumes()
  }

  const TEMPLATE_COLORS: Record<string, string> = {
    modern:   'bg-teal-500/10 text-teal-600',
    classic:  'bg-navy-900/8 text-navy-700',
    minimal:  'bg-gold-400/10 text-gold-600',
    academic: 'bg-purple-500/10 text-purple-600',
  }

  return (
    <div className="space-y-6 stagger">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy-900">My Resumes</h1>
          <p className="text-sm text-navy-900/55 font-body mt-0.5">Manage all your CV versions in one place</p>
        </div>
        <Link href="/cv-builder">
          <Button size="sm" variant="secondary" leftIcon={<Plus className="w-4 h-4" />}>New Resume</Button>
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map(i => <div key={i} className="h-40 bg-navy-900/5 rounded-2xl animate-pulse" />)}
        </div>
      ) : resumes.length === 0 ? (
        <div className="text-center py-24 border-2 border-dashed border-navy-900/12 rounded-2xl">
          <FileText className="w-10 h-10 text-navy-900/20 mx-auto mb-3" />
          <p className="font-display text-lg font-medium text-navy-900/50">No resumes yet</p>
          <p className="text-sm text-navy-900/40 font-body mt-1 mb-6">Create your first medical CV to get started</p>
          <Link href="/cv-builder">
            <Button variant="secondary">Create your first CV</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {resumes.map(r => (
            <div key={r.id} className="group bg-white rounded-2xl border border-navy-900/8 shadow-card hover:shadow-card-lg transition-all duration-200 overflow-hidden">
              {/* Preview area */}
              <div className="h-32 bg-gradient-to-br from-navy-900/4 to-teal-500/8 flex items-center justify-center">
                <FileText className="w-8 h-8 text-navy-900/20" />
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display font-semibold text-navy-900 line-clamp-1">{r.title}</h3>
                  <span className={`text-[10px] font-body font-semibold px-1.5 py-0.5 rounded capitalize flex-shrink-0 ${TEMPLATE_COLORS[r.template] ?? TEMPLATE_COLORS.modern}`}>
                    {r.template}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-navy-900/40 font-body">
                  <Clock className="w-3 h-3" />
                  Updated {formatDate(r.updated_at)}
                </div>

                <div className="flex items-center gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link href={`/cv-builder?id=${r.id}`} className="flex-1">
                    <Button size="sm" variant="outline" leftIcon={<Pencil className="w-3 h-3" />} className="w-full">
                      Edit
                    </Button>
                  </Link>
                  <button
                    onClick={() => setDeleteId(r.id)}
                    className="p-1.5 text-navy-900/30 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={!!deleteId} onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Resume"
        description="This will permanently delete your resume. This action cannot be undone."
        confirmLabel="Delete" danger loading={deleting}
      />
    </div>
  )
}
