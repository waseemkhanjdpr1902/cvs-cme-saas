'use client'
import { forwardRef } from 'react'
import { cn } from '@/lib/utils/helpers'
import { Loader2 } from 'lucide-react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
type Size    = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:  Variant
  size?:     Size
  loading?:  boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const variants: Record<Variant, string> = {
  primary:   'bg-navy-900 text-cream-100 hover:bg-navy-800 active:scale-[0.98] shadow-card',
  secondary: 'bg-teal-500 text-white hover:bg-teal-600 active:scale-[0.98] shadow-card',
  ghost:     'bg-transparent text-navy-900 hover:bg-navy-900/8 border border-transparent hover:border-navy-900/12',
  danger:    'bg-red-500 text-white hover:bg-red-600 active:scale-[0.98]',
  outline:   'bg-transparent text-navy-900 border border-navy-900/20 hover:border-navy-900/40 hover:bg-navy-900/4',
}

const sizes: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm gap-1.5 rounded-lg',
  md: 'px-4 py-2 text-sm gap-2 rounded-xl',
  lg: 'px-6 py-3 text-base gap-2 rounded-xl',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, leftIcon, rightIcon, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'inline-flex items-center justify-center font-body font-medium transition-all duration-150 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : leftIcon}
        {children}
        {!loading && rightIcon}
      </button>
    )
  }
)

Button.displayName = 'Button'
