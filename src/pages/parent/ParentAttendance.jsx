import { Bell } from 'lucide-react'
import { Page, PageHeader, StatCard } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CalendarCheck, CalendarX, Percent } from 'lucide-react'
import { ChildSwitcher, useActiveChild } from '@/modules/parent/ChildSwitcher'
import { useToast } from '@/components/ui/toast'
import { prettyDate } from '@/lib/utils'

// Deterministic recent-days log from an attendance %, so absents look realistic.
function recentLog(pct, days = 20) {
  const absentCount = Math.round(((100 - pct) / 100) * days)
  const log = []
  const d = new Date()
  let placed = 0
  for (let i = 0; i < days; i++) {
    const date = new Date(d)
    date.setDate(d.getDate() - i)
    const dow = date.getDay()
    if (dow === 0) continue // skip Sundays
    // spread absents on a simple stride
    const absent = placed < absentCount && i % Math.max(2, Math.floor(days / (absentCount || 1))) === 0
    if (absent) placed++
    log.push({ date: date.toISOString().slice(0, 10), status: absent ? 'absent' : 'present' })
  }
  return log
}

export function ParentAttendance() {
  const child = useActiveChild()
  const toast = useToast()
  const log = recentLog(child.attendance_pct)
  const present = log.filter((l) => l.status === 'present').length
  const absent = log.length - present

  return (
    <Page>
      <PageHeader
        title="Attendance"
        subtitle={`Daily attendance for ${child.name}`}
        actions={
          <Button variant="outline" onClick={() => toast.push({ variant: 'success', app: 'OM Public School', title: `${child.name.split(' ')[0]} marked Present ✓`, message: 'Attendance recorded at 8:32 AM today.' })}>
            <Bell className="h-4 w-4" /> Today's alert
          </Button>
        }
      />
      <ChildSwitcher />

      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        <StatCard icon={Percent} tone="brand" label="Attendance %" value={`${child.attendance_pct}%`} sub="This term" />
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
                  l.status === 'present'
                    ? 'bg-status-paid-bg text-status-paid'
                    : 'bg-status-overdue-bg text-status-overdue'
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
