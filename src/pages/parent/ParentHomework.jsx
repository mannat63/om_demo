import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ChildSwitcher, useActiveChild } from '@/modules/parent/ChildSwitcher'
import { getHomework } from '@/lib/dataStore'
import { prettyDate, daysBetween, today } from '@/lib/utils'

export function ParentHomework() {
  const child = useActiveChild()
  const homework = getHomework(child.batch)

  return (
    <Page>
      <PageHeader title="Homework & Classwork" subtitle={`Assignments for ${child.name} · ${child.batch}`} />
      <ChildSwitcher />
      {homework.length === 0 ? (
        <Card><CardContent className="py-12 text-center text-sm text-muted">No homework assigned for {child.batch} right now.</CardContent></Card>
      ) : (
        <div className="space-y-3">
          {homework.map((h) => {
            const days = daysBetween(today(), h.due_date)
            const tone = days < 0 ? 'overdue' : days <= 1 ? 'upcoming' : 'brand'
            return (
              <Card key={h.id}>
                <CardContent className="flex items-start gap-4 p-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-sm font-bold text-accent">
                    {h.subject.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-content">{h.title}</p>
                      <Badge tone={tone}>{days < 0 ? 'Overdue' : days === 0 ? 'Due today' : `Due in ${days}d`}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted">{h.description}</p>
                    <p className="mt-2 text-xs text-muted">{h.subject} · due {prettyDate(h.due_date)}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </Page>
  )
}
