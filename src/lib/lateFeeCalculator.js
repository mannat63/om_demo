// ============================================================================
// lateFeeCalculator.js — REAL logic (master prompt §4.8).
//
// This is the credibility moment: in the Finance demo the client can type
// "what if this student pays 10 days late?" and the number recomputes live.
// No mocking here — it genuinely runs.
// ============================================================================

/** Whole days from a → b (b minus a), by calendar date. */
export function daysBetween(dueDate, paymentDate) {
  const MS = 24 * 60 * 60 * 1000
  const a = new Date(dueDate + (dueDate.length === 10 ? 'T00:00:00' : ''))
  const b = new Date(paymentDate + (paymentDate.length === 10 ? 'T00:00:00' : ''))
  return Math.round((b - a) / MS)
}

/**
 * calculateLateFee — flat base penalty once overdue, plus a per-day charge.
 * @returns {number} late fee in ₹ (0 if paid on/before the due date)
 */
export function calculateLateFee(dueDate, paymentDate, baseLateFee, perDayCharge) {
  const daysLate = Math.max(0, daysBetween(dueDate, paymentDate))
  return daysLate > 0 ? baseLateFee + daysLate * perDayCharge : 0
}

/** Convenience: full breakdown for the Finance UI. */
export function lateFeeBreakdown(dueDate, paymentDate, baseLateFee, perDayCharge) {
  const daysLate = Math.max(0, daysBetween(dueDate, paymentDate))
  const perDayTotal = daysLate * perDayCharge
  const total = daysLate > 0 ? baseLateFee + perDayTotal : 0
  return {
    daysLate,
    baseLateFee: daysLate > 0 ? baseLateFee : 0,
    perDayCharge,
    perDayTotal,
    total,
    isLate: daysLate > 0,
  }
}
