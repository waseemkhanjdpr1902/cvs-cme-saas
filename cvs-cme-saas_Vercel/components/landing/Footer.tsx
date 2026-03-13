import Link from 'next/link'
import { Stethoscope } from 'lucide-react'

const links = {
  Product:  [{ label: 'Features', href: '#features' }, { label: 'Pricing', href: '#pricing' }, { label: 'Changelog', href: '#' }],
  Company:  [{ label: 'About', href: '#' }, { label: 'Blog', href: '#' }, { label: 'Careers', href: '#' }],
  Legal:    [{ label: 'Privacy', href: '#' }, { label: 'Terms', href: '#' }, { label: 'HIPAA', href: '#' }],
}

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white/60">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-14">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
                <Stethoscope className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-display text-white font-semibold">MedFolio</span>
            </Link>
            <p className="text-sm font-body leading-relaxed">
              The professional portfolio platform built exclusively for healthcare professionals.
            </p>
          </div>
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <p className="text-white text-sm font-body font-semibold mb-4">{section}</p>
              <ul className="space-y-3">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="text-sm font-body hover:text-white transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs font-body">© {new Date().getFullYear()} MedFolio. All rights reserved.</p>
          <p className="text-xs font-body">Built for healthcare professionals 🩺</p>
        </div>
      </div>
    </footer>
  )
}
