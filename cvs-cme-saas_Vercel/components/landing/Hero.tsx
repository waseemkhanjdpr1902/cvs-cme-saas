'use client'
import Link from 'next/link'
import { ArrowRight, FileText, GraduationCap, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const features = [
  { icon: FileText,     label: 'CV Builder' },
  { icon: GraduationCap, label: 'CME Tracking' },
  { icon: ShieldCheck,  label: 'License Management' },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy-900">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}
      />
      {/* Gradient orbs */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-teal-500/10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-gold-400/8 blur-[60px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left content */}
        <div className="stagger">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/15 border border-teal-500/25 mb-8">
            <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse-soft" />
            <span className="text-teal-400 text-xs font-body font-medium tracking-wide">Now in Public Beta</span>
          </div>

          <h1 className="font-display text-5xl lg:text-6xl font-semibold text-white leading-[1.05] mb-6">
            Your medical career,{' '}
            <span className="gradient-text">beautifully presented</span>
          </h1>

          <p className="text-lg text-white/60 font-body leading-relaxed mb-8 max-w-md">
            Build a stunning medical CV, track CME credits with ease, and manage all your professional licenses — the all-in-one platform for healthcare professionals.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-3 mb-10">
            {features.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/8 border border-white/12 text-white/70 text-sm font-body">
                <Icon className="w-3.5 h-3.5 text-teal-400" />
                {label}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            <Link href="/signup">
              <Button size="lg" variant="secondary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Get Started Free
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="ghost" className="text-white/70 hover:text-white hover:bg-white/8">
                See how it works
              </Button>
            </Link>
          </div>

          <p className="text-white/35 text-xs font-body mt-4">No credit card required · Free plan available</p>
        </div>

        {/* Right — mock dashboard card */}
        <div className="hidden lg:block relative animate-fade-in" style={{ animationDelay: '0.3s', opacity: 0 }}>
          <div className="rounded-3xl bg-white/8 border border-white/12 p-6 backdrop-blur-sm space-y-4">
            {/* Fake stat row */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'CME Credits', value: '47.5', accent: '#00C2CB' },
                { label: 'Active Licenses', value: '4', accent: '#C9A84C' },
                { label: 'Resumes', value: '3', accent: '#7090ff' },
              ].map(s => (
                <div key={s.label} className="rounded-xl bg-white/6 p-3">
                  <p className="text-white/40 text-xs font-body">{s.label}</p>
                  <p className="text-white font-display text-2xl font-semibold mt-1" style={{ color: s.accent }}>{s.value}</p>
                </div>
              ))}
            </div>
            {/* Fake progress bar */}
            <div className="rounded-xl bg-white/6 p-4">
              <div className="flex justify-between text-xs font-body mb-2">
                <span className="text-white/60">Annual CME Goal</span>
                <span className="text-teal-400">79%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[79%] bg-gradient-to-r from-teal-400 to-teal-600 rounded-full" />
              </div>
              <p className="text-white/40 text-xs font-body mt-2">47.5 / 60 credits · 5 months left</p>
            </div>
            {/* Fake license list */}
            <div className="space-y-2">
              {['MD License — California', 'DEA Registration', 'Board Certification'].map((item, i) => (
                <div key={item} className="flex items-center justify-between rounded-lg bg-white/4 px-3 py-2.5">
                  <span className="text-white/70 text-sm font-body">{item}</span>
                  <span className={`text-xs font-body px-2 py-0.5 rounded-full ${i === 1 ? 'bg-gold-400/20 text-gold-400' : 'bg-teal-500/20 text-teal-400'}`}>
                    {i === 1 ? 'Expiring' : 'Active'}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {/* Floating badge */}
          <div className="absolute -top-4 -right-4 bg-gold-400 text-navy-900 text-xs font-body font-semibold px-3 py-1.5 rounded-full shadow-lg">
            ✦ Export PDF
          </div>
        </div>
      </div>
    </section>
  )
}
