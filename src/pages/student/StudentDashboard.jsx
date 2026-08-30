import { Link } from 'react-router-dom'
import { ListChecks, CalendarDays, BarChart3, Trophy, ArrowRight, Clock } from 'lucide-react'
import { Page, PageHeader, StatCard } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { InsightsPanel } from '@/components/shared/InsightsPanel'
import { DEMO_IDENTITY } from '@/context/DemoContext'
import { useStore, getStudent, getHomework, getBadges, getTodayAttendance } from '@/lib/dataStore'
import { prettyDate, daysBetween, today } from '@/lib/utils'

const TODAY_PERIODS = [
  { time: '8:00', subject: 'Mathematics', room: 'Rm 9A' },
  { time: '8:50', subject: 'Science', room: 'Lab 2' },
  { time: '9:40', subject: 'English', room: 'Rm 9A' },
  { time: '10:50', subject: 'Social Studies', room: 'Rm 9A' },
  { time: '11:40', subject: 'Hindi', room: 'Rm 9A' },
]

export function StudentDashboard() {
  const version = useStore((_, v) => v)
  const student = getStudent(DEMO_IDENTITY.student)
  const homework = getHomework(student.batch)
  const badges = getBadges().filter((b) => b.earned)
  const todayStatus = getTodayAttendance(student.id) // set when teacher marks attendance

  return (
    <Page>
      <PageHeader
        title={`Hi, ${student.name.split(' ')[0]} 👋`}
        subtitle={`${student.class} · ${student.batch} · Roll ${student.roll}`}
        actions={
          todayStatus && (
            <Badge tone={todayStatus === 'present' ? 'paid' : 'overdue'}>
              Today: {todayStatus === 'present' ? 'Present' : 'Absent'}
            </Badge>
          )
        }
      />

      <InsightsPanel view="student" ctx={{ studentId: student.id }} />

      <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={ListChecks} tone="brand" label="Homework Due" value={homework.length} sub="This week" />
        <StatCard icon={BarChart3} tone="paid" label="Attendance" value={`${student.attendance_pct}%`} />
        <StatCard icon={Trophy} tone="upcoming" label="Badges Earned" value={badges.length} />
        <StatCard icon={CalendarDays} tone="slate" label="Classes Today" value={TODAY_PERIODS.length} />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Today's timetable */}
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Today's Classes</CardTitle>
            <Link to="/student/timetable" className="text-xs font-medium text-accent hover:underline">Full timetable →</Link>
          </CardHeader>
          <CardContent className="space-y-2">
            {TODAY_PERIODS.map((p) => (
              <div key={p.time} className="flex items-center gap-3 rounded-xl border border-line p-2.5">
                <div className="flex items-center gap-1 text-xs font-semibold text-muted">
                  <Clock className="h-3.5 w-3.5" /> {p.time}
                </div>
                <p className="flex-1 text-sm font-medium text-content">{p.subject}</p>
                <Badge tone="neutral">{p.room}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Homework */}
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Homework</CardTitle>
            <Link to="/student/homework" className="text-xs font-medium text-accent hover:underline">View all →</Link>
          </CardHeader>
          <CardContent className="space-y-2">
            {homework.slice(0, 4).map((h) => {
              const days = daysBetween(today(), h.due_date)
              return (
                <div key={h.id} className="flex items-center gap-3 rounded-xl border border-line p-2.5">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-xs font-bold text-accent">
                    {h.subject.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-content">{h.title}</p>
                    <p className="text-xs text-muted">due {prettyDate(h.due_date)}</p>
                  </div>
                  <Badge tone={days < 0 ? 'overdue' : days <= 1 ? 'upcoming' : 'brand'}>
                    {days < 0 ? 'Late' : days === 0 ? 'Today' : `${days}d`}
                  </Badge>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>

      {/* Quiz CTA */}
      <Link to="/student/quiz">
        <Card className="mt-5 bg-accent text-accent-fg transition-transform hover:scale-[1.005]">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-surface/20">
              <Trophy className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <p className="font-semibold">Take today's Science quiz</p>
              <p className="text-sm text-brand-100">5 questions · instant auto-graded score</p>
            </div>
            <ArrowRight className="h-5 w-5" />
          </CardContent>
        </Card>
      </Link>
    </Page>
  )
}
