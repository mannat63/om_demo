import { FileText } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getCirculars } from '@/lib/dataStore'
import { prettyDate } from '@/lib/utils'

const AUDIENCE_TONE = { All: 'brand', Parents: 'upcoming', Students: 'paid' }

export function ParentCirculars() {
  const circulars = getCirculars()
  return (
    <Page>
      <PageHeader title="Circulars & Notices" subtitle="Official communication from the school" />
      <div className="space-y-3">
        {circulars.map((c) => (
          <Card key={c.id}>
            <CardContent className="flex gap-4 p-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                <FileText className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-content">{c.title}</p>
                  <Badge tone={AUDIENCE_TONE[c.audience] || 'neutral'}>{c.audience}</Badge>
                  <span className="ml-auto text-xs text-muted">{prettyDate(c.date)}</span>
                </div>
                <p className="mt-1 text-sm text-muted">{c.body}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Page>
  )
}
