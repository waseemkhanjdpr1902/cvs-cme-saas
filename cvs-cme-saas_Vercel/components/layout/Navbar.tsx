'use client'
import { Bell, Search, ChevronDown } from 'lucide-react'
import { initials } from '@/lib/utils/helpers'

interface NavbarProps {
  user?: { full_name?: string; email?: string; avatar_url?: string }
  pageTitle?: string
}

export function Navbar({ user, pageTitle }: NavbarProps) {
  const name = user?.full_name || user?.email || 'User'

  return (
    <header className="h-16 bg-cream-100/80 backdrop-blur-sm border-b border-navy-900/8 flex items-center justify-between px-6 sticky top-0 z-30">
      <div>
        {pageTitle && (
          <h1 className="font-display text-xl font-semibold text-navy-900">{pageTitle}</h1>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          className="p-2 rounded-xl text-navy-900/50 hover:text-navy-900 hover:bg-navy-900/6 transition-colors"
          title="Search"
        >
          <Search className="w-4 h-4" />
        </button>

        <button className="relative p-2 rounded-xl text-navy-900/50 hover:text-navy-900 hover:bg-navy-900/6 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-teal-500 rounded-full" />
        </button>

        <div className="w-px h-5 bg-navy-900/12 mx-1" />

        <button className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-navy-900/6 transition-colors">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-400 to-navy-700 flex items-center justify-center text-white text-xs font-semibold font-display shadow-sm">
            {initials(name)}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-sm font-medium text-navy-900 font-body leading-none">{name}</p>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-navy-900/40" />
        </button>
      </div>
    </header>
  )
}
