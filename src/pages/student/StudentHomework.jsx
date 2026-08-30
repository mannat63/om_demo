import { useState } from 'react'
import { Upload, CheckCircle2 } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { DEMO_IDENTITY } from '@/context/DemoContext'
import { getStudent, getHomework } from '@/lib/dataStore'
import { prettyDate, daysBetween, today } from '@/lib/utils'

export function StudentHomework() {
  const student = getStudent(DEMO_IDENTITY.student)
  const homework = getHomework(student.batch)
  const [submitted, setSubmitted] = useState({})

  return (
    <Page>
      <PageHeader title="Homework" subtitle={`Assignments for ${student.batch}`} />
      <div className="space-y-3">
        {homework.map((h) => {
          const days = daysBetween(today(), h.due_date)
          const done = submitted[h.id]
          return (
            <Card key={h.id}>
              <CardContent className="flex items-start gap-4 p-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-sm font-bold text-accent">
                  {h.subject.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-content">{h.title}</p>
                    <Badge tone={days < 0 ? 'overdue' : days <= 1 ? 'upcoming' : 'brand'}>
                      {days < 0 ? 'Overdue' : days === 0 ? 'Due today' : `Due in ${days}d`}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted">{h.description}</p>
                  <p className="mt-2 text-xs text-muted">{h.subject} · due {prettyDate(h.due_date)}</p>
                </div>
                {done ? (
                  <Badge tone="paid" className="mt-1 gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Submitted</Badge>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => setSubmitted((s) => ({ ...s, [h.id]: true }))}>
                    <Upload className="h-3.5 w-3.5" /> Submit
                  </Button>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </Page>
  )
}
