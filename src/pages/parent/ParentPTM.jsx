import { useState } from 'react'
import { CalendarClock, Clock, Send, CheckCircle2, XCircle, Hourglass } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input, Label, Select } from '@/components/ui/input'
import { ChildSwitcher, useActiveChild } from '@/modules/parent/ChildSwitcher'
import { useToast } from '@/components/ui/toast'
import { DEMO_IDENTITY } from '@/context/DemoContext'
import { useStore, getTeacher, getChildrenOf, requestMeeting, getMeetingsForStudents } from '@/lib/dataStore'
import { prettyDate } from '@/lib/utils'

const SLOTS = ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM']

const STATUS = {
  Pending: { tone: 'upcoming', icon: Hourglass },
  Approved: { tone: 'paid', icon: CheckCircle2 },
  Declined: { tone: 'overdue', icon: XCircle },
}

export function ParentPTM() {
  const child = useActiveChild()
  const toast = useToast()
  useStore((_, v) => v)
  const teacher = getTeacher('t1')
  const childIds = getChildrenOf(DEMO_IDENTITY.parent).map((c) => c.id)
  const requests = getMeetingsForStudents(childIds)

  const [form, setForm] = useState({ withWhom: `${teacher.name} (Class Teacher)`, date: '2026-08-08', slot: '09:30 AM', reason: '' })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    requestMeeting({ studentId: child.id, studentName: child.name, ...form })
    setForm((f) => ({ ...f, reason: '' }))
    toast.push({ variant: 'success', title: 'Meeting request sent', message: 'The school office will review and confirm. You’ll get a notification.' })
  }

  return (
    <Page>
      <PageHeader title="Request a Meeting" subtitle="Ask for a parent–teacher meeting — the office approves and confirms" />
      <ChildSwitcher />

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Request form */}
        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <CalendarClock className="h-4 w-4 text-accent" />
            <CardTitle>New Request — {child.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Meeting with</Label>
                <Select value={form.withWhom} onChange={set('withWhom')}>
                  <option>{teacher.name} (Class Teacher)</option>
                  <option>Principal's Office</option>
                  <option>Accounts / Fees</option>
                </Select>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Preferred date</Label>
                  <Input type="date" value={form.date} onChange={set('date')} required />
                </div>
                <div className="space-y-1.5">
                  <Label>Preferred slot</Label>
                  <Select value={form.slot} onChange={set('slot')}>
                    {SLOTS.map((s) => <option key={s}>{s}</option>)}
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Reason (optional)</Label>
                <textarea value={form.reason} onChange={set('reason')} rows={3} placeholder="e.g. Discuss Mathematics progress"
                  className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-content placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" />
              </div>
              <Button type="submit"><Send className="h-4 w-4" /> Send Request</Button>
            </form>
          </CardContent>
        </Card>

        {/* Requests + status */}
        <Card>
          <CardHeader><CardTitle>My Requests</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {requests.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted">No meeting requests yet. Send one — its status updates here live.</p>
            ) : (
              requests.map((m) => {
                const st = STATUS[m.status] || STATUS.Pending
                const Icon = st.icon
                return (
                  <div key={m.id} className="flex items-start gap-3 rounded-xl border border-line p-3">
                    <span className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-status-${st.tone}-bg text-status-${st.tone}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-content">{m.withWhom}</p>
                      <p className="text-xs text-muted">{prettyDate(m.date)} · {m.slot} · {m.studentName}</p>
                      {m.note && <p className="mt-1 text-xs text-muted">Office: {m.note}</p>}
                    </div>
                    <Badge tone={st.tone}>{m.status}</Badge>
                  </div>
                )
              })
            )}
          </CardContent>
        </Card>
      </div>
    </Page>
  )
}
