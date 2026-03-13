import { cn } from '@/lib/utils/helpers'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  padded?: boolean
}

export function Card({ className, hover, padded = true, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-2xl shadow-card border border-navy-900/6',
        padded && 'p-6',
        hover && 'transition-shadow duration-200 hover:shadow-card-lg cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex items-center justify-between mb-4', className)} {...props}>
      {children}
    </div>
  )
}

export function CardTitle({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn('font-display text-lg font-semibold text-navy-900', className)} {...props}>
      {children}
    </h3>
  )
}

export function CardDescription({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-sm text-navy-900/60 mt-0.5', className)} {...props}>
      {children}
    </p>
  )
}

export function StatCard({
  label, value, delta, icon, color = 'teal',
}: {
  label: string; value: string | number; delta?: string; icon?: React.ReactNode; color?: 'teal' | 'gold' | 'navy';
}) {
  const colors = {
    teal:  'bg-teal-500/10 text-teal-600',
    gold:  'bg-gold-400/10 text-gold-500',
    navy:  'bg-navy-900/10 text-navy-700',
  }
  return (
    <Card className="flex items-start gap-4">
      {icon && (
        <div className={cn('p-2.5 rounded-xl flex-shrink-0', colors[color])}>
          {icon}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-sm text-navy-900/60 font-body">{label}</p>
        <p className="text-2xl font-display font-semibold text-navy-900 mt-0.5">{value}</p>
        {delta && <p className="text-xs text-navy-900/50 mt-1">{delta}</p>}
      </div>
    </Card>
  )
}
