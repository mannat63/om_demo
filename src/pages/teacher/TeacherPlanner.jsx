import { FileText, CalendarClock } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const PLAN = [
  { week: 'Week 1', topic: 'Quadratic Equations — Introduction & Standard Form', outcome: 'Identify and write quadratic equations' },
  { week: 'Week 2', topic: 'Factorisation & Quadratic Formula', outcome: 'Solve using multiple methods' },
  { week: 'Week 3', topic: 'Nature of Roots — Discriminant', outcome: 'Interpret D for real/equal/no roots' },
  { week: 'Week 4', topic: 'Word Problems & Applications', outcome: 'Model real situations as equations' },
]

export function TeacherPlanner() {
  return (
    <Page>
      <PageHeader title="Lesson Planner" subtitle="Mathematics · Grade 9 · Unit 4 (sample plan)" />
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center gap-2">
            <FileText className="h-4 w-4 text-accent" />
            <CardTitle>Unit Plan — Quadratic Equations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {PLAN.map((p) => (
              <div key={p.week} className="flex gap-3 rounded-xl border border-line p-3">
                <Badge tone="brand" className="h-fit">{p.week}</Badge>
                <div>
                  <p className="text-sm font-medium text-content">{p.topic}</p>
                  <p className="text-xs text-muted">Outcome: {p.outcome}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Meeting scheduler (static) */}
        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <CalendarClock className="h-4 w-4 text-accent" />
            <CardTitle>Meeting Scheduler</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1 text-center text-xs">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i} className="font-semibold text-muted">{d}</div>)}
              {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                <div key={d} className={`rounded-md py-1.5 ${d === 2 ? 'bg-accent font-bold text-accent-fg' : d === 12 ? 'bg-status-upcoming-bg text-status-upcoming' : 'text-muted hover:bg-surface-2'}`}>
                  {d}
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-1.5 text-xs">
              <p className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-accent" /> 2 Aug · PTM Day</p>
              <p className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-status-upcoming" /> 12 Aug · Staff Meeting</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Page>
  )
}
