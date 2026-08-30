import { useState } from 'react'
import { CalendarClock, Check, X, Hourglass, CheckCircle2, XCircle } from 'lucide-react'
import { Page, PageHeader, StatCard } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Avatar } from '@/components/shared/Avatar'
import { useToast } from '@/components/ui/toast'
import { useStore, getMeetings, respondMeeting } from '@/lib/dataStore'
import { prettyDate } from '@/lib/utils'

const STATUS = { Pending: { tone: 'upcoming', icon: Hourglass }, Approved: { tone: 'paid', icon: CheckCircle2 }, Declined: { tone: 'overdue', icon: XCircle } }

export function Meetings() {
  const toast = useToast()
  useStore((_, v) => v)
  const meetings = getMeetings()
  const pending = meetings.filter((m) => m.status === 'Pending')
  const [note, setNote] = useState({})

  const respond = (m, status) => {
    respondMeeting(m.id, status, note[m.id])
    setNote((n) => ({ ...n, [m.id]: '' }))
    toast.push({
      variant: status === 'Approved' ? 'success' : 'warning',
      title: `Meeting ${status.toLowerCase()}`,
      message: `${m.studentName}'s parent has been notified — check the Parent panel.`,
    })
  }

  return (
    <Page>
      <PageHeader title="Meeting Requests" subtitle="Approve or decline parent meeting requests — parents are notified instantly" />

      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        <StatCard icon={Hourglass} tone="upcoming" label="Pending" value={pending.length} />
        <StatCard icon={CheckCircle2} tone="paid" label="Approved" value={meetings.filter((m) => m.status === 'Approved').length} />
        <StatCard icon={XCircle} tone="overdue" label="Declined" value={meetings.filter((m) => m.status === 'Declined').length} />
      </div>

      <Card>
        <CardHeader className="flex-row items-center gap-2">
          <CalendarClock className="h-4 w-4 text-accent" />
          <CardTitle>All Requests</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {meetings.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted">No meeting requests yet. When a parent requests one (Parent → Request a Meeting), it appears here.</p>
          ) : (
            meetings.map((m) => {
              const st = STATUS[m.status] || STATUS.Pending
              const Icon = st.icon
              const isPending = m.status === 'Pending'
              return (
                <div key={m.id} className="rounded-xl border border-line p-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <Avatar name={m.studentName} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-content">{m.studentName} <span className="font-normal text-muted">· with {m.withWhom}</span></p>
                      <p className="text-xs text-muted">{prettyDate(m.date)} · {m.slot} · requested {m.at}</p>
                      {m.reason && <p className="mt-1 text-xs text-content">“{m.reason}”</p>}
                    </div>
                    <Badge tone={st.tone} className="gap-1"><Icon className="h-3 w-3" /> {m.status}</Badge>
                  </div>
                  {isPending && (
                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
                      <Input value={note[m.id] || ''} onChange={(e) => setNote((n) => ({ ...n, [m.id]: e.target.value }))} placeholder="Optional note to parent…" className="h-9 flex-1 min-w-[180px]" />
                      <Button size="sm" variant="danger" onClick={() => respond(m, 'Declined')}><X className="h-4 w-4" /> Decline</Button>
                      <Button size="sm" onClick={() => respond(m, 'Approved')}><Check className="h-4 w-4" /> Approve</Button>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </CardContent>
      </Card>
    </Page>
  )
}
