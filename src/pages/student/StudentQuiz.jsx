import { MonitorPlay, Clock } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Quiz } from '@/components/shared/Quiz'
import { useStore } from '@/lib/dataStore'
import { DEMO_IDENTITY } from '@/context/DemoContext'
import { getStudent } from '@/lib/dataStore'
import { prettyDate } from '@/lib/utils'

export function StudentQuiz() {
  const student = getStudent(DEMO_IDENTITY.student)
  // Interconnection: online tests a teacher published for this batch appear here.
  const tests = useStore((db) => db.onlineTests).filter((t) => t.batch === student.batch)

  return (
    <Page>
      <PageHeader title="Take Quiz" subtitle="Answer all questions for an instant score" />

      {tests.length > 0 && (
        <div className="mb-5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Assigned by your teacher</p>
          {tests.map((t) => (
            <Card key={t.id} className="border-accent bg-accent-soft/40">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-accent-fg"><MonitorPlay className="h-5 w-5" /></div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-content">{t.title}</p>
                  <p className="flex items-center gap-2 text-xs text-muted">
                    {t.subject} · {t.count} questions ·
                    <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {t.duration} min</span>
                    · published {prettyDate(t.published.slice(0, 10))}
                  </p>
                </div>
                <Badge tone="paid">Live now</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Quiz />
    </Page>
  )
}
