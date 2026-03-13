import Link from 'next/link'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const plans = [
  {
    name: 'Free',
    price: 0,
    description: 'For residents and students getting started.',
    features: ['1 CV / Resume', 'CME Credit Log', '2 License slots', 'Basic templates', 'Web access'],
    cta: 'Start for free',
    href: '/signup',
    popular: false,
  },
  {
    name: 'Pro',
    price: 12,
    description: 'For practicing clinicians who need the full suite.',
    features: ['Up to 10 CVs', 'Unlimited CME entries', 'Unlimited license slots', 'PDF export', 'All templates', 'Smart reminders', 'Priority support'],
    cta: 'Start 14-day trial',
    href: '/signup?plan=pro',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: null,
    description: 'For institutions and group practices.',
    features: ['Unlimited everything', 'Team management', 'Bulk CME import', 'Custom branding', 'SSO / SAML', 'Dedicated support', 'API access'],
    cta: 'Contact us',
    href: 'mailto:hello@medfolio.app',
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-teal-600 text-sm font-body font-semibold uppercase tracking-widest mb-3">Pricing</p>
          <h2 className="font-display text-4xl font-semibold text-navy-900">Simple, transparent pricing</h2>
          <p className="text-navy-900/60 font-body mt-4">Start for free. Upgrade when you need more.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map(plan => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 border flex flex-col ${
                plan.popular
                  ? 'bg-navy-900 border-navy-900 shadow-card-lg'
                  : 'bg-white border-navy-900/10 shadow-card'
              }`}
            >
              {plan.popular && (
                <span className="inline-block text-xs font-body font-semibold text-teal-400 bg-teal-400/12 border border-teal-400/20 px-2.5 py-1 rounded-full mb-4 w-fit">
                  Most Popular
                </span>
              )}
              <h3 className={`font-display text-xl font-semibold mb-1 ${plan.popular ? 'text-white' : 'text-navy-900'}`}>
                {plan.name}
              </h3>
              <p className={`text-sm font-body mb-4 ${plan.popular ? 'text-white/55' : 'text-navy-900/55'}`}>
                {plan.description}
              </p>
              <div className={`text-3xl font-display font-semibold mb-6 ${plan.popular ? 'text-white' : 'text-navy-900'}`}>
                {plan.price === null ? 'Custom' : plan.price === 0 ? 'Free' : (
                  <>${plan.price}<span className="text-sm font-body font-normal opacity-60">/mo</span></>
                )}
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-sm font-body">
                    <Check className={`w-4 h-4 flex-shrink-0 ${plan.popular ? 'text-teal-400' : 'text-teal-500'}`} />
                    <span className={plan.popular ? 'text-white/75' : 'text-navy-900/75'}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link href={plan.href}>
                <Button
                  size="md"
                  variant={plan.popular ? 'secondary' : 'outline'}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
