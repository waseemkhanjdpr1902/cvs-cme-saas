'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, FileText, Files, GraduationCap, Award,
  ShieldCheck, Settings, LogOut, Stethoscope, ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils/helpers'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

const navItems = [
  { href: '/dashboard',       label: 'Dashboard',      icon: LayoutDashboard },
  { href: '/cv-builder',      label: 'CV Builder',     icon: FileText },
  { href: '/my-resumes',      label: 'My Resumes',     icon: Files },
  { href: '/cme-tracker',     label: 'CME Tracker',    icon: GraduationCap },
  { href: '/certificates',    label: 'Certificates',   icon: Award },
  { href: '/license-tracker', label: 'Licenses',       icon: ShieldCheck },
]

const bottomItems = [
  { href: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const router   = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    toast.success('Signed out successfully')
    router.push('/login')
  }

  return (
    <aside className="sidebar-gradient fixed left-0 top-0 h-full w-[var(--sidebar-width)] flex flex-col z-40 border-r border-white/5">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white/8">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-glow">
            <Stethoscope className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="font-display text-lg font-semibold text-white leading-none">MedFolio</span>
            <span className="block text-[10px] text-white/40 font-body uppercase tracking-widest mt-0.5">Professional</span>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
        <p className="px-3 text-[10px] font-body font-semibold uppercase tracking-widest text-white/30 mb-3">Menu</p>
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body font-medium transition-all duration-150 group',
                active
                  ? 'bg-white/12 text-white'
                  : 'text-white/55 hover:text-white hover:bg-white/6'
              )}
            >
              <Icon className={cn('w-4 h-4 flex-shrink-0 transition-transform duration-150', active && 'text-teal-400')} />
              <span className="flex-1">{label}</span>
              {active && <ChevronRight className="w-3.5 h-3.5 text-teal-400 opacity-60" />}
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-5 space-y-0.5 border-t border-white/8 pt-4">
        {bottomItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body font-medium transition-all duration-150',
                active ? 'bg-white/12 text-white' : 'text-white/55 hover:text-white hover:bg-white/6'
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </Link>
          )
        })}
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body font-medium text-white/55 hover:text-red-400 hover:bg-red-500/8 transition-all duration-150"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
