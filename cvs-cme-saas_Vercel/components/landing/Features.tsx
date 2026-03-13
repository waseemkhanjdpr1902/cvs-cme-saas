import { FileText, GraduationCap, ShieldCheck, Download, Bell, BarChart3 } from 'lucide-react'

const features = [
  {
    icon: FileText,
    title: 'Medical CV Builder',
    description: 'Craft a professional medical CV with specialty-aware templates. Drag, reorder, and tailor every section — from publications to residencies.',
    color: 'teal',
  },
  {
    icon: GraduationCap,
    title: 'CME Credit Tracker',
    description: 'Log CME activities, categorize by type and specialty, and track progress toward annual goals. Never lose a certificate again.',
    color: 'gold',
  },
  {
    icon: ShieldCheck,
    title: 'License Management',
    description: 'Store all your professional licenses in one secure place. Get smart renewal reminders before anything expires.',
    color: 'navy',
  },
  {
    icon: Download,
    title: 'PDF Export',
    description: 'Export your CV as a polished PDF ready for job applications, credentialing, or hospital privileges — in one click.',
    color: 'teal',
  },
  {
    icon: Bell,
    title: 'Smart Reminders',
    description: 'Proactive notifications 90, 60, and 30 days before license expiry or CME deadlines. Stay ahead of renewals.',
    color: 'gold',
  },
  {
    icon: BarChart3,
    title: 'Career Analytics',
    description: 'Visualize your CME history, license portfolio, and professional milestones with beautiful, at-a-glance charts.',
    color: 'navy',
  },
]

const colorMap: Record<string, string> = {
  teal:  'bg-teal-500/10 text-teal-600 border-teal-500/20',
  gold:  'bg-gold-400/10 text-gold-500 border-gold-400/20',
  navy:  'bg-navy-900/8  text-navy-700 border-navy-900/12',
}

export function Features() {
  return (
    <section id="features" className="py-24 bg-cream-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-teal-600 text-sm font-body font-semibold uppercase tracking-widest mb-3">Features</p>
          <h2 className="font-display text-4xl font-semibold text-navy-900">
            Everything a healthcare professional needs
          </h2>
          <p className="text-navy-900/60 font-body mt-4 max-w-xl mx-auto">
            From residents to attendings, MedFolio keeps your professional credentials organized, updated, and ready to share.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
          {features.map(({ icon: Icon, title, description, color }) => (
            <div key={title} className="bg-white rounded-2xl p-6 shadow-card border border-navy-900/6 hover:shadow-card-lg transition-shadow duration-200">
              <div className={`inline-flex p-2.5 rounded-xl border mb-4 ${colorMap[color]}`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-navy-900 mb-2">{title}</h3>
              <p className="text-sm text-navy-900/60 font-body leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
