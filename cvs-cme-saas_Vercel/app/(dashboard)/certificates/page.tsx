'use client'
export const dynamic = 'force-dynamic'
import { useState, useEffect } from 'react'
import { Award, ExternalLink, Plus, Calendar, Star } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { formatDate } from '@/lib/utils/helpers'

interface CMERow {
  id: string; title: string; provider: string; credits: number;
  completion_date: string; certificate_url?: string; category: string
}

export default function CertificatesPage() {
  const supabase = createClient()
  const [entries, setEntries] = useState<CMERow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      const { data } = await supabase
        .from('cme_entries')
        .select('id, title, provider, credits, completion_date, certificate_url, category')
        .not('certificate_url', 'is', null)
        .order('completion_date', { ascending: false })
      setEntries((data as CMERow[]) ?? [])
      setLoading(false)
    }
    fetch()
  }, [])

  return (
    <div className="space-y-6 stagger">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy-900">Certificates</h1>
          <p className="text-sm text-navy-900/55 font-body mt-0.5">Your earned CME certificates and credentials</p>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3].map(i => <div key={i} className="h-44 bg-navy-900/5 rounded-2xl animate-pulse" />)}
        </div>
      ) : entries.length === 0 ? (
        <div className="text-center py-24 border-2 border-dashed border-navy-900/12 rounded-2xl">
          <Award className="w-10 h-10 text-navy-900/20 mx-auto mb-3" />
          <p className="font-display text-lg font-medium text-navy-900/50">No certificates yet</p>
          <p className="text-sm text-navy-900/40 font-body mt-1 mb-5">Log CME activities with certificate URLs to see them here</p>
          <a href="/cme-tracker"><Button variant="secondary">Go to CME Tracker</Button></a>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {entries.map(entry => (
            <Card key={entry.id} hover>
              {/* Header strip */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center shadow-sm flex-shrink-0">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-body font-semibold uppercase tracking-widest text-navy-900/40">{entry.category}</p>
                </div>
              </div>

              <h3 className="font-display text-base font-semibold text-navy-900 line-clamp-2 mb-1">{entry.title}</h3>
              <p className="text-sm text-navy-900/55 font-body">{entry.provider}</p>

              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-navy-900/8">
                <div className="flex items-center gap-1.5 text-xs text-navy-900/45 font-body">
                  <Calendar className="w-3 h-3" />
                  {formatDate(entry.completion_date)}
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-teal-600 ml-auto">
                  <Star className="w-3 h-3 fill-current" />
                  {entry.credits} cr
                </div>
              </div>

              {entry.certificate_url && (
                <a href={entry.certificate_url} target="_blank" rel="noopener noreferrer" className="mt-3 block">
                  <Button size="sm" variant="outline" className="w-full" leftIcon={<ExternalLink className="w-3.5 h-3.5" />}>
                    View Certificate
                  </Button>
                </a>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
