import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * cn — merge Tailwind class strings without conflicts.
 * Used by every shadcn-style UI primitive.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

/** Format a number as Indian Rupees, e.g. 12500 -> "₹12,500". */
export function formatINR(amount) {
  const n = Number(amount) || 0
  return '₹' + n.toLocaleString('en-IN')
}

/** Whole days between two YYYY-MM-DD dates (b - a). Can be negative. */
export function daysBetween(a, b) {
  const MS = 24 * 60 * 60 * 1000
  const da = new Date(a + 'T00:00:00')
  const db = new Date(b + 'T00:00:00')
  return Math.round((db - da) / MS)
}

/** Today's date as YYYY-MM-DD (demo "now"). */
export function today() {
  return new Date().toISOString().slice(0, 10)
}

/** Pretty date, e.g. "25 Jul 2026". */
export function prettyDate(iso) {
  if (!iso) return '—'
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

/** Deterministic initials from a name, e.g. "Aarav Sharma" -> "AS". */
export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('')
}
