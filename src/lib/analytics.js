// Derived analytics for the Admin dashboard — computed from the live store so
// numbers stay consistent with whatever the demo has done (payments, etc.).
import { getStudents, getFees, getFeeForStudent, getBusRoutes, getTeachers, getBooks, getHomework } from '@/lib/dataStore'
import { BATCHES } from '@/lib/mockData'

export function computeAnalytics() {
  const students = getStudents()
  const fees = getFees()
  const teachers = getTeachers()
  const buses = getBusRoutes()
  const books = getBooks()
  const homework = getHomework()

  const totalStudents = students.length
  const avgAttendance = Math.round(
    students.reduce((a, s) => a + s.attendance_pct, 0) / totalStudents,
  )

  const collected = fees.reduce((a, f) => a + f.amount_paid, 0)
  const billed = fees.reduce((a, f) => a + f.amount_due, 0)
  const outstanding = billed - collected

  const byStatus = { paid: 0, upcoming: 0, overdue: 0 }
  students.forEach((s) => {
    byStatus[s.fee_status] = (byStatus[s.fee_status] || 0) + 1
  })

  const feeStatusDonut = [
    { name: 'Paid', value: byStatus.paid },
    { name: 'Upcoming', value: byStatus.upcoming },
    { name: 'Overdue', value: byStatus.overdue },
  ]

  // Top 5 at-risk students (risk score desc)
  const atRisk = [...students].sort((a, b) => b.risk_score - a.risk_score).slice(0, 5)

  // Batch-wise average performance (proxy: blend of attendance & inverse risk)
  const batchPerf = BATCHES.map((batch) => {
    const grp = students.filter((s) => s.batch === batch)
    if (!grp.length) return { batch, avg: 0 }
    const avg = Math.round(
      grp.reduce((a, s) => a + (s.attendance_pct + (100 - s.risk_score)) / 2, 0) / grp.length,
    )
    return { batch, avg }
  }).filter((b) => b.avg > 0)

  // Fee collection this vs last month (illustrative weekly split of `collected`)
  const feeCollection = [
    { week: 'Wk 1', lastMonth: 320000, thisMonth: 380000 },
    { week: 'Wk 2', lastMonth: 280000, thisMonth: 410000 },
    { week: 'Wk 3', lastMonth: 350000, thisMonth: 300000 },
    { week: 'Wk 4', lastMonth: 300000, thisMonth: 260000 },
  ]
  const thisMonthTotal = feeCollection.reduce((a, w) => a + w.thisMonth, 0)
  const lastMonthTotal = feeCollection.reduce((a, w) => a + w.lastMonth, 0)

  // Attendance trend (recent weeks)
  const attendanceTrend = [
    { label: 'W-5', value: 88 },
    { label: 'W-4', value: 90 },
    { label: 'W-3', value: 87 },
    { label: 'W-2', value: 92 },
    { label: 'W-1', value: 91 },
    { label: 'This wk', value: avgAttendance },
  ]

  // Students below the 75% attendance threshold (board-eligibility risk)
  const belowThreshold = students.filter((s) => s.attendance_pct < 75)

  // Per-class heatmap: attendance %, avg score proxy, fee-paid %, pending count,
  // plus the top-3 at-risk students in that class (for the expandable row).
  const classHeatmap = BATCHES.map((batch) => {
    const grp = students.filter((s) => s.batch === batch)
    if (!grp.length) return null
    const attendance = Math.round(grp.reduce((a, s) => a + s.attendance_pct, 0) / grp.length)
    const avgScore = Math.round(
      grp.reduce((a, s) => a + (s.attendance_pct + (100 - s.risk_score)) / 2, 0) / grp.length,
    )
    let paidCount = 0
    let pending = 0
    grp.forEach((s) => {
      const f = getFeeForStudent(s.id)
      if (s.fee_status === 'paid') paidCount++
      pending += f.amount_due - f.amount_paid
    })
    const feePaidPct = Math.round((paidCount / grp.length) * 100)
    const atRiskStudents = [...grp].sort((a, b) => b.risk_score - a.risk_score).slice(0, 3)
    return { batch, className: grp[0].class, size: grp.length, attendance, avgScore, feePaidPct, pending, atRiskStudents }
  }).filter(Boolean)

  // Best-performing batch (for the success insight)
  const bestBatch = [...batchPerf].sort((a, b) => b.avg - a.avg)[0]

  // "Today's birthdays" — deterministic pick of 3 for the demo
  const birthdays = students.slice(3, 6).map((s) => ({ name: s.name, class: s.batch }))

  // Dynamic counts for ActionCards
  const busRoutesCount = buses.length
  const totalTeachers = teachers.length
  const presentTeachersCount = Math.floor(totalTeachers * 0.9) // mock 90% attendance
  const overdueLibraryBooksCount = books.filter(b => b.status === 'issued').length
  const pendingHomeworkCount = Math.floor(students.length * 0.2) // mock 20% pending

  return {
    totalStudents,
    avgAttendance,
    collected,
    billed,
    outstanding,
    byStatus,
    feeStatusDonut,
    atRisk,
    batchPerf,
    feeCollection,
    thisMonthTotal,
    lastMonthTotal,
    attendanceTrend,
    belowThreshold,
    classHeatmap,
    bestBatch,
    birthdays,
    busRoutesCount,
    totalTeachers,
    presentTeachersCount,
    overdueLibraryBooksCount,
    pendingHomeworkCount,
  }
}
