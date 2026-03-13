import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow, differenceInDays } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date, fmt = 'MMM d, yyyy') {
  try { return format(new Date(date), fmt) } catch { return '—' }
}

export function timeAgo(date: string | Date) {
  return formatDistanceToNow(new Date(date), { addSuffix: true })
}

export function daysUntil(date: string | Date) {
  return differenceInDays(new Date(date), new Date())
}

export function isExpiringSoon(date: string | null | undefined, days = 90) {
  if (!date) return false
  const d = daysUntil(date)
  return d >= 0 && d <= days
}

export function isExpired(date: string | null | undefined) {
  if (!date) return false
  return daysUntil(date) < 0
}

export function getLicenseStatus(expiresAt: string | null | undefined): 'permanent' | 'active' | 'warning' | 'urgent' | 'expired' {
  if (!expiresAt) return 'permanent'
  const days = daysUntil(expiresAt)
  if (days < 0)  return 'expired'
  if (days < 30) return 'urgent'
  if (days < 90) return 'warning'
  return 'active'
}

export function formatCredits(credits: number) {
  return Number.isInteger(credits) ? String(credits) : credits.toFixed(1)
}

export function calculateProgress(current: number, target: number) {
  if (target <= 0) return 0
  return Math.min(Math.round((current / target) * 100), 100)
}

export function initials(name: string) {
  return name
    .split(' ')
    .map(w => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function truncate(str: string, maxLength: number) {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength) + '…'
}

export function generateId() {
  return Math.random().toString(36).slice(2, 11)
}

export function pluralize(count: number, word: string, plural?: string) {
  return `${count} ${count === 1 ? word : (plural ?? word + 's')}`
}
