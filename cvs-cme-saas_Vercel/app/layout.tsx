import type { Metadata } from 'next'
import './globals.css'
import { ToasterProvider } from '@/components/ui/ToasterProvider'

export const metadata: Metadata = {
  title: { default: 'MedFolio — CV & CME Platform for Healthcare Professionals', template: '%s | MedFolio' },
  description: 'Build your medical CV, track CME credits, and manage professional licenses — all in one place.',
  keywords: ['medical CV', 'CME tracker', 'healthcare resume', 'continuing medical education', 'physician CV'],
  authors: [{ name: 'MedFolio' }],
  openGraph: {
    title: 'MedFolio — CV & CME Platform',
    description: 'The professional portfolio platform built for healthcare.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        <ToasterProvider />
      </body>
    </html>
  )
}
