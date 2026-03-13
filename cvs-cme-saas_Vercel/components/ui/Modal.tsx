'use client'
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils/helpers'
import { Button } from './Button'

interface ModalProps {
  open:       boolean
  onClose:    () => void
  title?:     string
  description?: string
  size?:      'sm' | 'md' | 'lg' | 'xl'
  children:   React.ReactNode
  footer?:    React.ReactNode
}

const sizes = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-2xl',
}

export function Modal({ open, onClose, title, description, size = 'md', children, footer }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      onClick={e => { if (e.target === overlayRef.current) onClose() }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-navy-900/40 backdrop-blur-sm animate-fade-in" />

      {/* Panel */}
      <div className={cn(
        'relative w-full bg-white rounded-2xl shadow-card-lg border border-navy-900/8 animate-fade-up overflow-hidden',
        sizes[size]
      )}>
        {/* Header */}
        {(title || description) && (
          <div className="px-6 pt-6 pb-4 border-b border-navy-900/8">
            <div className="flex items-start justify-between gap-4">
              <div>
                {title && <h2 className="font-display text-xl font-semibold text-navy-900">{title}</h2>}
                {description && <p className="text-sm text-navy-900/60 font-body mt-1">{description}</p>}
              </div>
              <button
                onClick={onClose}
                className="flex-shrink-0 p-1.5 rounded-lg text-navy-900/40 hover:text-navy-900 hover:bg-navy-900/6 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Body */}
        <div className="px-6 py-5">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="px-6 pb-6 pt-2 flex items-center justify-end gap-3 border-t border-navy-900/8">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

interface ConfirmModalProps {
  open:        boolean
  onClose:     () => void
  onConfirm:   () => void
  title:       string
  description: string
  confirmLabel?: string
  danger?:     boolean
  loading?:    boolean
}

export function ConfirmModal({ open, onClose, onConfirm, title, description, confirmLabel = 'Confirm', danger, loading }: ConfirmModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm} loading={loading}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p className="text-sm text-navy-900/70 font-body">{description}</p>
    </Modal>
  )
}
