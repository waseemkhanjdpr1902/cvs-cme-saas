'use client'
import { forwardRef } from 'react'
import { cn } from '@/lib/utils/helpers'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?:   string
  error?:   string
  hint?:    string
  leftAddon?: React.ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, leftAddon, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-navy-900/80 font-body">
            {label}
            {props.required && <span className="text-teal-500 ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          {leftAddon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-900/40 pointer-events-none">
              {leftAddon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy-900 font-body',
              'placeholder:text-navy-900/35 transition-all duration-150',
              'focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500',
              error
                ? 'border-red-400 focus:ring-red-400/20 focus:border-red-400'
                : 'border-navy-900/15 hover:border-navy-900/30',
              leftAddon && 'pl-9',
              className
            )}
            {...props}
          />
        </div>
        {error && <p className="text-xs text-red-500 font-body">{error}</p>}
        {hint && !error && <p className="text-xs text-navy-900/45 font-body">{hint}</p>}
      </div>
    )
  }
)
Input.displayName = 'Input'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?:  string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-')
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={textareaId} className="text-sm font-medium text-navy-900/80 font-body">
            {label}
            {props.required && <span className="text-teal-500 ml-1">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy-900 font-body',
            'placeholder:text-navy-900/35 transition-all duration-150 resize-none min-h-[100px]',
            'focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500',
            error
              ? 'border-red-400 focus:ring-red-400/20 focus:border-red-400'
              : 'border-navy-900/15 hover:border-navy-900/30',
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-500 font-body">{error}</p>}
        {hint && !error && <p className="text-xs text-navy-900/45 font-body">{hint}</p>}
      </div>
    )
  }
)
Textarea.displayName = 'Textarea'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?:   string
  error?:   string
  hint?:    string
  options:  { value: string; label: string }[]
  placeholder?: string
}

export function Select({ label, error, hint, options, placeholder, id, className, ...props }: SelectProps) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium text-navy-900/80 font-body">
          {label}
          {props.required && <span className="text-teal-500 ml-1">*</span>}
        </label>
      )}
      <select
        id={selectId}
        className={cn(
          'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy-900 font-body',
          'transition-all duration-150 appearance-none cursor-pointer',
          'focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500',
          error
            ? 'border-red-400 focus:ring-red-400/20 focus:border-red-400'
            : 'border-navy-900/15 hover:border-navy-900/30',
          className
        )}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className="text-xs text-red-500 font-body">{error}</p>}
      {hint && !error && <p className="text-xs text-navy-900/45 font-body">{hint}</p>}
    </div>
  )
}
