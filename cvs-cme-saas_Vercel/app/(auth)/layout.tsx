export const dynamic = 'force-dynamic'

import Link from 'next/link'
import { Stethoscope } from 'lucide-react'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center p-4">
      {/* Background */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }}
      />
      <div className="absolute top-[-15%] right-[-5%] w-[500px] h-[500px] rounded-full bg-teal-500/10 blur-[70px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-glow">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-2xl font-semibold text-white">MedFolio</span>
          </Link>
        </div>
        {children}
      </div>
    </div>
  )
}
