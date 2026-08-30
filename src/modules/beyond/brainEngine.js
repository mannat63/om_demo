// ============================================================================
// instituteBrain.js — the "Institute Brain" answer engine (spec §8 step 8).
//
// A lightweight intent matcher that answers natural-language questions using
// the LIVE demo data (dataStore). Not an LLM — but it computes real numbers on
// the spot, so when the client types a question during the demo the answer is
// genuinely derived from the seeded school data (and reflects anything changed
// live during the session).
// ============================================================================

import {
  getStudents, getFeeForStudent, getTeachers, getAdmissions, getBusRoutes,
  getBooks, getFeePolicy,
} from '@/lib/dataStore'
import { calculateLateFee } from '@/lib/lateFeeCalculator'
import { formatINR, daysBetween, today } from '@/lib/utils'

const has = (q, ...words) => words.some((w) => q.includes(w))

/**
 * answerQuery(text) -> { text, items? }
 * items (optional) is a list of { name, meta, tone } rendered as chips/rows.
 */
export function answerQuery(raw) {
  const q = (raw || '').toLowerCase().trim()
  const students = getStudents()

  // ── Overdue / outstanding / dues ──
  if (has(q, 'overdue', 'outstanding', 'dues', 'pending fee', 'unpaid')) {
    const policy = getFeePolicy()
    const overdue = students.filter((s) => s.fee_status === 'overdue')
    let outstanding = 0
    let lateTotal = 0
    overdue.forEach((s) => {
      const f = getFeeForStudent(s.id)
      outstanding += f.amount_due - f.amount_paid
      lateTotal += calculateLateFee(f.due_date, today(), policy.baseLateFee, policy.perDayCharge)
    })
    return {
      text: `${overdue.length} students currently have overdue fees, totalling ${formatINR(outstanding)} in dues plus ${formatINR(lateTotal)} in accrued late fees. Here are the largest balances:`,
      items: overdue
        .map((s) => {
          const f = getFeeForStudent(s.id)
          return { s, bal: f.amount_due - f.amount_paid, days: Math.max(0, daysBetween(f.due_date, today())) }
        })
        .sort((a, b) => b.bal - a.bal)
        .slice(0, 5)
        .map(({ s, bal, days }) => ({ name: s.name, meta: `${formatINR(bal)} · ${days}d overdue · ${s.batch}`, tone: 'overdue' })),
    }
  }

  // ── At-risk / churn / default prediction ──
  if (has(q, 'risk', 'at-risk', 'at risk', 'churn', 'default', 'drop out', 'dropout', 'leave')) {
    const atRisk = [...students].sort((a, b) => b.risk_score - a.risk_score).slice(0, 5)
    return {
      text: `Our risk model flags ${students.filter((s) => s.risk_score >= 60).length} students as high-risk (score ≥ 60) for fee default or disengagement. The model blends attendance, overdue days and performance trend. Top flags:`,
      items: atRisk.map((s) => ({ name: s.name, meta: `Risk ${s.risk_score} · ${s.attendance_pct}% attendance · ${s.batch}`, tone: s.risk_score >= 60 ? 'overdue' : 'upcoming' })),
    }
  }

  // ── Collection / revenue ──
  if (has(q, 'collect', 'revenue', 'received', 'income', 'how much', 'total fee')) {
    let collected = 0
    let billed = 0
    students.forEach((s) => {
      const f = getFeeForStudent(s.id)
      collected += f.amount_paid
      billed += f.amount_due
    })
    const rate = Math.round((collected / billed) * 100)
    return {
      text: `Total fees collected so far: ${formatINR(collected)} of ${formatINR(billed)} billed — a ${rate}% collection rate. The remaining ${formatINR(billed - collected)} is split across upcoming and overdue installments.`,
    }
  }

  // ── Attendance ──
  if (has(q, 'attendance', 'present', 'absent')) {
    const batchMatch = q.match(/\b(\d{1,2})\s*-?\s*([a-d])\b/)
    let subset = students
    let scope = 'across the school'
    if (batchMatch) {
      const batch = `${batchMatch[1]}-${batchMatch[2].toUpperCase()}`
      const inBatch = students.filter((s) => s.batch === batch)
      if (inBatch.length) {
        subset = inBatch
        scope = `for ${batch}`
      }
    }
    const avg = Math.round(subset.reduce((a, s) => a + s.attendance_pct, 0) / subset.length)
    const low = subset.filter((s) => s.attendance_pct < 75)
    return {
      text: `Average attendance ${scope} is ${avg}%. ${low.length} student${low.length === 1 ? '' : 's'} ${low.length === 1 ? 'is' : 'are'} below the 75% threshold and may need follow-up:`,
      items: low.slice(0, 5).map((s) => ({ name: s.name, meta: `${s.attendance_pct}% · ${s.batch}`, tone: 'overdue' })),
    }
  }

  // ── Top performers ──
  if (has(q, 'top', 'best', 'performer', 'rank', 'highest')) {
    const ranked = [...students]
      .map((s) => ({ s, perf: Math.round((s.attendance_pct + (100 - s.risk_score)) / 2) }))
      .sort((a, b) => b.perf - a.perf)
      .slice(0, 5)
    return {
      text: 'Top performing students this term (blended academic + engagement index):',
      items: ranked.map(({ s, perf }) => ({ name: s.name, meta: `Index ${perf} · ${s.batch}`, tone: 'paid' })),
    }
  }

  // ── Admissions ──
  if (has(q, 'admission', 'enquir', 'applicant', 'enrol')) {
    const adm = getAdmissions()
    const approved = adm.filter((a) => a.status === 'Approved').length
    return {
      text: `There are ${adm.length} applications in the pipeline: ${approved} approved, ${adm.length - approved} in progress. Current applicants:`,
      items: adm.slice(0, 5).map((a) => ({ name: a.applicant_name, meta: `${a.class_applied} · ${a.status}`, tone: a.status === 'Approved' ? 'paid' : 'upcoming' })),
    }
  }

  // ── Staff / teachers ──
  if (has(q, 'teacher', 'staff', 'faculty')) {
    const t = getTeachers()
    return {
      text: `We have ${t.length} teaching staff covering ${new Set(t.map((x) => x.subject)).size} subjects.`,
      items: t.slice(0, 5).map((x) => ({ name: x.name, meta: `${x.subject} · ${x.experience}y exp`, tone: 'brand' })),
    }
  }

  // ── Transport ──
  if (has(q, 'bus', 'transport', 'route', 'driver')) {
    const r = getBusRoutes()[0]
    return { text: `${getBusRoutes().length} active route(s) with live GPS. ${r.route_name} (${r.bus_no}) is driven by ${r.driver_name} and covers ${r.stops.length} stops.` }
  }

  // ── Library ──
  if (has(q, 'library', 'book', 'issued')) {
    const b = getBooks()
    const issued = b.filter((x) => x.status === 'issued').length
    return { text: `The library holds ${b.length} titles; ${issued} are currently issued and ${b.length - issued} available.` }
  }

  // ── Headcount ──
  if (has(q, 'how many student', 'total student', 'strength', 'headcount', 'number of student')) {
    return { text: `Total enrolment is ${students.length} students across ${new Set(students.map((s) => s.batch)).size} batches.` }
  }

  // ── Fallback ──
  return {
    text: "I can answer questions about your school's live data — fees, dues, attendance, at-risk students, admissions, staff, transport and more. Try one of the suggestions below.",
    fallback: true,
  }
}

export const SUGGESTED = [
  'How many students have overdue fees?',
  'Who is most at risk of leaving?',
  'What is our fee collection rate?',
  'Show attendance for 9-A',
  'Who are the top performers?',
  'How many admissions are in progress?',
]
