import { Link } from 'react-router-dom'
import { ClipboardCheck, BarChart3, Users, ListChecks, ArrowRight, Clock, TrendingUp, AlertTriangle } from 'lucide-react'
import { Page, PageHeader, StatCard } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { InsightsPanel } from '@/components/shared/InsightsPanel'
import { BatchPerformanceChart } from '@/components/charts/Charts'
import { DEMO_IDENTITY } from '@/context/DemoContext'
import { getTeacher, getStudents, getHomework, overallForStudent } from '@/lib/dataStore'

const SCHEDULE = [
  { time: '8:00', batch: '9-A', label: 'Mathematics · Rm 9A' },
  { time: '9:40', batch: '10-A', label: 'Mathematics · Rm 10A' },
  { time: '11:40', batch: '9-A', label: 'Doubt Clearing · Rm 9A' },
]

export function TeacherDashboard() {
  const teacher = getTeacher(DEMO_IDENTITY.teacher)
  const myStudents = getStudents().filter((s) => teacher.classes.includes(s.batch))
  const homework = teacher.classes.flatMap((c) => getHomework(c))

  // Class performance analytics (per batch average + top / at-risk students)
  const batchPerf = teacher.classes.map((batch) => {
    const roster = getStudents().filter((s) => s.batch === batch)
    const avg = roster.length
      ? Math.round(roster.reduce((a, s) => a + overallForStudent(s), 0) / roster.length)
      : 0
    return { batch, avg }
  })
  const ranked = [...myStudents]
    .map((s) => ({ s, score: overallForStudent(s) }))
    .sort((a, b) => b.score - a.score)
  const toppers = ranked.slice(0, 3)
  const atRisk = ranked.filter((r) => r.score < 55).slice(-3).reverse()

  return (
    <Page>
      <PageHeader title={`Good morning, ${teacher.name.split(' ')[0]}`} subtitle={`${teacher.subject} · Classes ${teacher.classes.join(', ')}`} />

      <InsightsPanel view="teacher" ctx={{ teacherId: DEMO_IDENTITY.teacher }} />

      <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} tone="brand" label="My Students" value={myStudents.length} sub={teacher.classes.join(', ')} />
        <StatCard icon={ClipboardCheck} tone="paid" label="Classes Today" value={SCHEDULE.length} />
        <StatCard icon={BarChart3} tone="upcoming" label="Marks Pending" value="Term 2" sub="Ready to enter" />
        <StatCard icon={ListChecks} tone="slate" label="Homework Set" value={homework.length} />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Quick actions */}
        <div className="space-y-4">
          <Link to="/teacher/attendance">
            <Card className="transition-shadow hover:shadow-card-hover">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-accent-fg"><ClipboardCheck className="h-5 w-5" /></div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-content">One-tap Attendance</p>
                  <p className="text-xs text-muted">Mark today's roster</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted" />
              </CardContent>
            </Card>
          </Link>
          <Link to="/teacher/marks">
            <Card className="transition-shadow hover:shadow-card-hover">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-600 text-white"><BarChart3 className="h-5 w-5" /></div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-content">Enter Marks</p>
                  <p className="text-xs text-muted">Generate report cards</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted" />
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Today's schedule */}
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Today's Schedule</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {SCHEDULE.map((p, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl border border-line p-3">
                <div className="flex items-center gap-1 text-xs font-semibold text-muted">
                  <Clock className="h-3.5 w-3.5" /> {p.time}
                </div>
                <p className="flex-1 text-sm font-medium text-content">{p.label}</p>
                <Badge tone="brand">{p.batch}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Class performance analytics */}
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center gap-2">
            <BarChart3 className="h-4 w-4 text-accent" />
            <CardTitle>Class Performance — average score by batch</CardTitle>
          </CardHeader>
          <CardContent>
            <BatchPerformanceChart data={batchPerf} />
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader className="flex-row items-center gap-2">
              <TrendingUp className="h-4 w-4 text-status-paid" />
              <CardTitle>Top Performers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {toppers.map(({ s, score }, i) => (
                <div key={s.id} className="flex items-center gap-3">
                  <span className="w-4 text-center text-xs font-bold text-muted">{i + 1}</span>
                  <Avatar name={s.name} size="sm" />
                  <p className="flex-1 truncate text-sm font-medium text-content">{s.name}</p>
                  <Badge tone="paid">{score}%</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {atRisk.length > 0 && (
            <Card className="border-status-overdue/20">
              <CardHeader className="flex-row items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-status-overdue" />
                <CardTitle>Needs Attention</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {atRisk.map(({ s, score }) => (
                  <div key={s.id} className="flex items-center gap-3">
                    <Avatar name={s.name} size="sm" />
                    <p className="flex-1 truncate text-sm font-medium text-content">{s.name}</p>
                    <Badge tone="overdue">{score}%</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Page>
  )
}
