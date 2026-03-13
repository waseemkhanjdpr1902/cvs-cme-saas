export const dynamic = 'force-dynamic'

import { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { StatCard, Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { FileText, GraduationCap, ShieldCheck, ArrowRight, AlertTriangle } from 'lucide-react'
import { formatDate, daysUntil, isExpiringSoon, isExpired, formatCredits } from '@/lib/utils/helpers'

export const metadata: Metadata = { title: 'Dashboard' }

export default async function DashboardPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const [{ data: profile }, { data: resumes }, { data: cme }, { data: licenses }] = await Promise.all([
    supabase.from('profiles').select('full_name, specialty').eq('id', user.id).single(),
    supabase.from('resumes').select('id, title, updated_at').eq('user_id', user.id).order('updated_at', { ascending: false }).limit(3),
    supabase.from('cme_entries').select('id, credits, completion_date, category').eq('user_id', user.id),
    supabase.from('licenses').select('id, type, expiry_date, status, state').eq('user_id', user.id),
  ])

  const currentYear = new Date().getFullYear()
  const yearCredits = (cme ?? [])
    .filter(c => new Date(c.completion_date).getFullYear() === currentYear)
    .reduce((sum, c) => sum + c.credits, 0)

  const expiringLicenses = (licenses ?? []).filter(l => isExpiringSoon(l.expiry_date) || isExpired(l.expiry_date))
  const firstName = profile?.full_name?.split(' ')[0] || 'Doctor'

  return (
    <div className="space-y-8 stagger">
      {/* Greeting */}
      <div>
        <h1 className="font-display text-3xl font-semibold text-navy-900">
          Good morning, Dr. {firstName} 👋
        </h1>
        <p className="text-navy-900/55 font-body mt-1">Here&apos;s your professional summary for {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="CME Credits This Year"
          value={formatCredits(yearCredits)}
          delta={`${currentYear} · Goal: 60 credits`}
          icon={<GraduationCap className="w-5 h-5" />}
          color="teal"
        />
        <StatCard
          label="Active Licenses"
          value={(licenses ?? []).filter(l => l.status === 'active').length}
          delta={`${expiringLicenses.length} expiring soon`}
          icon={<ShieldCheck className="w-5 h-5" />}
          color="gold"
        />
        <StatCard
          label="Resumes"
          value={(resumes ?? []).length}
          delta="Last updated today"
          icon={<FileText className="w-5 h-5" />}
          color="navy"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Resumes */}
        <Card>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-lg font-semibold text-navy-900">Recent Resumes</h2>
            <Link href="/my-resumes"><Button size="sm" variant="ghost" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>View all</Button></Link>
          </div>
          {(resumes ?? []).length === 0 ? (
            <div className="text-center py-8">
              <FileText className="w-8 h-8 text-navy-900/20 mx-auto mb-2" />
              <p className="text-sm text-navy-900/50 font-body">No resumes yet</p>
              <Link href="/cv-builder"><Button size="sm" variant="secondary" className="mt-3">Build your CV</Button></Link>
            </div>
          ) : (
            <div className="space-y-2">
              {(resumes ?? []).map(r => (
                <Link key={r.id} href={`/cv-builder?id=${r.id}`}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-navy-900/4 transition-colors group">
                  <div>
                    <p className="text-sm font-medium text-navy-900 font-body">{r.title}</p>
                    <p className="text-xs text-navy-900/45 font-body mt-0.5">Updated {formatDate(r.updated_at)}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-navy-900/30 group-hover:text-navy-900 transition-colors" />
                </Link>
              ))}
            </div>
          )}
        </Card>

        {/* Expiring Licenses */}
        <Card>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-lg font-semibold text-navy-900">License Alerts</h2>
            <Link href="/license-tracker"><Button size="sm" variant="ghost" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>Manage</Button></Link>
          </div>
          {expiringLicenses.length === 0 ? (
            <div className="text-center py-8">
              <ShieldCheck className="w-8 h-8 text-teal-500/40 mx-auto mb-2" />
              <p className="text-sm text-navy-900/50 font-body">All licenses are current ✓</p>
            </div>
          ) : (
            <div className="space-y-2">
              {expiringLicenses.map(l => {
                const days = l.expiry_date ? daysUntil(l.expiry_date) : 0
                const expired = !l.expiry_date || days < 0
                return (
                  <div key={l.id} className={`flex items-start gap-3 p-3 rounded-xl border ${expired ? 'bg-red-50 border-red-200' : 'bg-gold-300/10 border-gold-400/25'}`}>
                    <AlertTriangle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${expired ? 'text-red-500' : 'text-gold-500'}`} />
                    <div>
                      <p className="text-sm font-medium text-navy-900 font-body">{l.type}{l.state ? ` — ${l.state}` : ''}</p>
                      <p className={`text-xs font-body mt-0.5 ${expired ? 'text-red-500' : 'text-gold-600'}`}>
                        {expired ? `Expired ${Math.abs(days)} days ago` : `Expires in ${days} days`}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Card>
      </div>

      {/* CME Progress */}
      <Card>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-display text-lg font-semibold text-navy-900">CME Progress — {currentYear}</h2>
            <p className="text-sm text-navy-900/50 font-body mt-0.5">{formatCredits(yearCredits)} of 60 credits completed</p>
          </div>
          <Link href="/cme-tracker"><Button size="sm" variant="ghost" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>View details</Button></Link>
        </div>
        <div className="h-3 bg-navy-900/8 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-teal-400 to-teal-600 rounded-full transition-all duration-700"
            style={{ width: `${Math.min((yearCredits / 60) * 100, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-navy-900/45 font-body mt-2">
          <span>0</span>
          <span className="text-teal-600 font-medium">{formatCredits(yearCredits)} credits ({Math.round((yearCredits / 60) * 100)}%)</span>
          <span>60</span>
        </div>
      </Card>
    </div>
  )
}
