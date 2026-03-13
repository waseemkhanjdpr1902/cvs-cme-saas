import { Hero }     from '@/components/landing/Hero'
import { Features } from '@/components/landing/Features'
import { Pricing }  from '@/components/landing/Pricing'
import { Footer }   from '@/components/landing/Footer'

export default function LandingPage() {
  return (
    <main>
      <Hero />
      <Features />
      <Pricing />
      <Footer />
    </main>
  )
}
