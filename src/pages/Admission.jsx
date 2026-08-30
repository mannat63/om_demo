import { useState } from 'react'
import { UserPlus, Check, ArrowRight, Send } from 'lucide-react'
import { Page, PageHeader, StatCard } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input, Label, Select } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { useStore, getAdmissions, advanceAdmission, addAdmission } from '@/lib/dataStore'
import { useToast } from '@/components/ui/toast'
import { CLASSES } from '@/lib/mockData'
import { prettyDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

const STAGES = ['Enquiry', 'Document Review', 'Interview', 'Approved']

function Stepper({ status }) {
  const idx = STAGES.indexOf(status)
  return (
    <div className="flex items-center">
      {STAGES.map((s, i) => {
        const done = i < idx
        const current = i === idx
        return (
          <div key={s} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center">
              <div className={cn('grid h-8 w-8 place-items-center rounded-full text-xs font-bold', done ? 'bg-status-paid text-white' : current ? 'bg-accent text-accent-fg ring-4 ring-accent-soft' : 'bg-surface-2 text-muted')}>
                {done ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <span className={cn('mt-1 whitespace-nowrap text-[10px] font-medium', current ? 'text-accent' : 'text-muted')}>{s}</span>
            </div>
            {i < STAGES.length - 1 && (
              <div className={cn('mx-1 h-0.5 flex-1', i < idx ? 'bg-status-paid' : 'bg-surface-2')} />
            )}
          </div>
        )
      })}
    </div>
  )
}

export function Admission() {
  const version = useStore((_, v) => v)
  const toast = useToast()
  const admissions = getAdmissions()
  const [form, setForm] = useState({ applicant_name: '', class_applied: CLASSES[0], parent_name: '', phone: '' })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const counts = STAGES.reduce((m, s) => ({ ...m, [s]: admissions.filter((a) => a.status === s).length }), {})

  const submit = (e) => {
    e.preventDefault()
    addAdmission(form)
    toast.push({ variant: 'success', title: 'Enquiry submitted', message: `${form.applicant_name} added to the admission pipeline.` })
    setForm({ applicant_name: '', class_applied: CLASSES[0], parent_name: '', phone: '' })
  }

  const advance = (a) => {
    advanceAdmission(a.id)
    const next = STAGES[STAGES.indexOf(a.status) + 1]
    if (next) toast.push({ variant: 'success', title: 'Status updated', message: `${a.applicant_name} → ${next}. Parent notified.` })
  }

  return (
    <Page>
      <PageHeader title="Admissions" subtitle="Real-time application tracking — the parent-facing anxiety reducer" />

      <div className="mb-5 grid gap-4 sm:grid-cols-4">
        <StatCard icon={UserPlus} tone="brand" label="Enquiries" value={counts['Enquiry']} />
        <StatCard icon={UserPlus} tone="upcoming" label="In Review" value={counts['Document Review']} />
        <StatCard icon={UserPlus} tone="slate" label="Interviews" value={counts['Interview']} />
        <StatCard icon={UserPlus} tone="paid" label="Approved" value={counts['Approved']} />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Pipeline */}
        <div className="space-y-4 lg:col-span-2">
          {admissions.map((a) => (
            <Card key={a.id}>
              <CardContent className="p-5">
                <div className="mb-4 flex items-center gap-3">
                  <Avatar name={a.applicant_name} size="md" />
                  <div className="flex-1">
                    <p className="font-semibold text-content">{a.applicant_name}</p>
                    <p className="text-xs text-muted">Applied for {a.class_applied} · {prettyDate(a.submitted_date)}</p>
                  </div>
                  {a.status === 'Approved' ? (
                    <Badge tone="paid">Approved</Badge>
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => advance(a)}>
                      Advance <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
                <Stepper status={a.status} />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enquiry form */}
        <Card className="h-fit">
          <CardHeader className="flex-row items-center gap-2">
            <UserPlus className="h-4 w-4 text-accent" />
            <CardTitle>New Enquiry</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-3">
              <div className="space-y-1.5">
                <Label>Applicant Name</Label>
                <Input value={form.applicant_name} onChange={set('applicant_name')} placeholder="Child's full name" required />
              </div>
              <div className="space-y-1.5">
                <Label>Class Applied For</Label>
                <Select value={form.class_applied} onChange={set('class_applied')}>
                  {CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Parent Name</Label>
                <Input value={form.parent_name} onChange={set('parent_name')} placeholder="Parent / guardian" required />
              </div>
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input value={form.phone} onChange={set('phone')} placeholder="+91 …" required />
              </div>
              <Button type="submit" className="w-full"><Send className="h-4 w-4" /> Submit Enquiry</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </Page>
  )
}
