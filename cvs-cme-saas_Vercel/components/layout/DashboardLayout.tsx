import { Sidebar } from './Sidebar'
import { Navbar } from './Navbar'

interface DashboardLayoutProps {
  children:   React.ReactNode
  pageTitle?: string
  user?:      { full_name?: string; email?: string; avatar_url?: string }
}

export function DashboardLayout({ children, pageTitle, user }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-cream-100 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col" style={{ marginLeft: 'var(--sidebar-width)' }}>
        <Navbar pageTitle={pageTitle} user={user} />
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
