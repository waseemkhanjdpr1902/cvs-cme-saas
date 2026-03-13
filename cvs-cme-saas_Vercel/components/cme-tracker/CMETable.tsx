'use client'
import { useState } from 'react'
import { Pencil, Trash2, ExternalLink, ChevronUp, ChevronDown } from 'lucide-react'
import { formatDate } from '@/lib/utils/helpers'
import { ConfirmModal } from '@/components/ui/Modal'
import type { CMEEntry } from '@/lib/validations/cme'

type CMERow = CMEEntry & { id: string }

interface CMETableProps {
  entries:  CMERow[]
  onEdit:   (entry: CMERow) => void
  onDelete: (id: string) => Promise<void>
}

type SortKey = 'completion_date' | 'credits' | 'title'

export function CMETable({ entries, onEdit, onDelete }: CMETableProps) {
  const [sortKey, setSortKey]   = useState<SortKey>('completion_date')
  const [sortDir, setSortDir]   = useState<'asc' | 'desc'>('desc')
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  const sorted = [...entries].sort((a, b) => {
    const av = sortKey === 'credits' ? a.credits : (a[sortKey] as string)
    const bv = sortKey === 'credits' ? b.credits : (b[sortKey] as string)
    return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1)
  })

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
  }

  const SortIcon = ({ k }: { k: SortKey }) =>
    sortKey === k
      ? (sortDir === 'desc' ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />)
      : <span className="w-3 h-3 inline-block opacity-0" />

  const confirmDelete = async () => {
    if (!deleteId) return
    setDeleting(true)
    await onDelete(deleteId)
    setDeleting(false)
    setDeleteId(null)
  }

  if (entries.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-navy-900/40 font-body text-sm">No CME activities logged yet.</p>
      </div>
    )
  }

  const cols: { key: string; label: string; sortable?: boolean }[] = [
    { key: 'title',           label: 'Activity',  sortable: true },
    { key: 'completion_date', label: 'Date',       sortable: true },
    { key: 'credits',         label: 'Credits',    sortable: true },
    { key: 'category',        label: 'Category' },
    { key: 'provider',        label: 'Provider' },
    { key: 'actions',         label: '' },
  ]

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-sm font-body">
          <thead>
            <tr className="border-b border-navy-900/8 text-navy-900/50 text-xs uppercase tracking-wider">
              {cols.map(col => (
                <th
                  key={col.key}
                  className={`py-3 px-4 font-semibold text-left ${col.sortable ? 'cursor-pointer hover:text-navy-900 select-none' : ''}`}
                  onClick={() => col.sortable ? toggleSort(col.key as SortKey) : undefined}
                >
                  <span className="flex items-center gap-1">
                    {col.label}
                    {col.sortable && <SortIcon k={col.key as SortKey} />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-900/6">
            {sorted.map(entry => (
              <tr key={entry.id} className="hover:bg-navy-900/2 transition-colors group">
                <td className="py-3.5 px-4">
                  <p className="font-medium text-navy-900 line-clamp-1">{entry.title}</p>
                  <p className="text-xs text-navy-900/45 mt-0.5">{entry.activity_type}</p>
                </td>
                <td className="py-3.5 px-4 text-navy-900/70 whitespace-nowrap">
                  {entry.completion_date ? formatDate(entry.completion_date) : '—'}
                </td>
                <td className="py-3.5 px-4">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-600">
                    {entry.credits} cr
                  </span>
                </td>
                <td className="py-3.5 px-4 text-navy-900/70 max-w-[140px]">
                  <span className="line-clamp-1">{entry.category}</span>
                </td>
                <td className="py-3.5 px-4 text-navy-900/70">
                  <span className="line-clamp-1">{entry.provider}</span>
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {entry.certificate_url && (
                      <a href={entry.certificate_url} target="_blank" rel="noopener noreferrer"
                        className="p-1.5 text-navy-900/40 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button onClick={() => onEdit(entry)}
                      className="p-1.5 text-navy-900/40 hover:text-navy-900 hover:bg-navy-900/6 rounded-lg transition-colors">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => setDeleteId(entry.id)}
                      className="p-1.5 text-navy-900/40 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        title="Delete CME Entry"
        description="Are you sure you want to delete this CME activity? This action cannot be undone."
        confirmLabel="Delete"
        danger
        loading={deleting}
      />
    </>
  )
}
