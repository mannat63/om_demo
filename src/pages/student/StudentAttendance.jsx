import { CalendarCheck, CalendarX, Percent } from 'lucide-react'
import { Page, PageHeader, StatCard } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DEMO_IDENTITY } from '@/context/DemoContext'
import { useStore, getStudent, getTodayAttendance } from '@/lib/dataStore'
import { prettyDate } from '@/lib/utils'

// Deterministic recent-days log from the rolling %, so absents look realistic.
function recentLog(pct, days = 20) {
  const absentCount = Math.round(((100 - pct) / 100) * days)
  const log = []
  const d = new Date()
  let placed = 0
  for (let i = 0; i < days; i++) {
    const date = new Date(d)
    date.setDate(d.getDate() - i)
    if (date.getDay() === 0) continue // skip Sundays
    const absent = placed < absentCount && i % Math.max(2, Math.floor(days / (absentCount || 1))) === 0
    if (absent) placed++
    log.push({ date: date.toISOString().slice(0, 10), status: absent ? 'absent' : 'present' })
  }
  return log
}

export function StudentAttendance() {
  useStore((_, v) => v)
  const student = getStudent(DEMO_IDENTITY.student)
  const todayStatus = getTodayAttendance(student.id) // live when the teacher marks it
  const log = recentLog(student.attendance_pct)
  const present = log.filter((l) => l.status === 'present').length
  const absent = log.length - present

  return (
    <Page>
      <PageHeader
        title="My Attendance"
        subtitle="Your daily attendance, updated when your teacher marks the register"
        actions={todayStatus && (
          <Badge tone={todayStatus === 'present' ? 'paid' : 'overdue'}>
            Today: {todayStatus === 'present' ? 'Present ✓' : 'Absent'}
          </Badge>
        )}
      />

      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        <StatCard icon={Percent} tone={student.attendance_pct < 75 ? 'overdue' : 'brand'} label="Attendance %" value={`${student.attendance_pct}%`} sub={student.attendance_pct < 75 ? 'Below 75% requirement' : 'This term'} />
        <StatCard icon={CalendarCheck} tone="paid" label="Present (last 20)" value={present} />
        <StatCard icon={CalendarX} tone="overdue" label="Absent (last 20)" value={absent} />
      </div>

      <Card>
        <CardHeader><CardTitle>Recent Days</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {log.map((l) => (
              <div
                key={l.date}
                title={`${prettyDate(l.date)} — ${l.status}`}
                className={`flex h-14 w-14 flex-col items-center justify-center rounded-xl text-xs font-medium ${
                  l.status === 'present' ? 'bg-status-paid-bg text-status-paid' : 'bg-status-overdue-bg text-status-overdue'
                }`}
              >
                <span className="text-[10px] opacity-70">{new Date(l.date + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit' })}</span>
                <span className="text-base font-bold">{l.status === 'present' ? 'P' : 'A'}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </Page>
  )
}
