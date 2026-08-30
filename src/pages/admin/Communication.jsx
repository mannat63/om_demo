import { useState } from 'react'
import {
  Megaphone, Send, Bell, Siren, MessageCircle, Check, CheckCheck, FileText, Users,
  Radio, Eye, Zap,
} from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input, Label, Select } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogHeader, DialogTitle, DialogBody } from '@/components/ui/dialog'
import { useToast } from '@/components/ui/toast'
import {
  useStore, getCirculars, getStudents, getInstitute, sendAnnouncement, raiseEmergency,
  getAnnouncements, getSeenViews,
} from '@/lib/dataStore'
import { prettyDate } from '@/lib/utils'

const CHANNELS = ['WhatsApp', 'SMS', 'Email', 'Push']
const AUDIENCES = ['Everyone', 'All Parents', 'All Students', 'All Staff', 'Grade 9-A Parents', 'Grade 10-A Parents', 'Transport Route 3']

const EMERGENCY_PRESETS = [
  { title: 'School Closed Today', body: 'Due to unforeseen circumstances, the school will remain closed today. Please keep your child at home. Stay safe.' },
  { title: 'Early Dismissal — 12:30 PM', body: 'School will close early at 12:30 PM today. Buses are rescheduled accordingly. Please arrange pickup.' },
  { title: 'Heavy Rain — Buses Delayed', body: 'Due to heavy rain, all school buses are running ~30 minutes late. Please wait safely at your stop.' },
  { title: 'Holiday Declared Tomorrow', body: 'A holiday has been declared tomorrow. Regular classes resume the next working day.' },
]

const VIEW_LABEL = { parent: 'Parents', student: 'Students', teacher: 'Teachers' }

export function Communication() {
  const toast = useToast()
  const inst = getInstitute()
  useStore((_, v) => v)
  const circulars = getCirculars()
  const broadcasts = getAnnouncements().slice(0, 5)
  const audienceCount = getStudents().length

  const [audience, setAudience] = useState('All Parents')
  const [channels, setChannels] = useState(['WhatsApp', 'Push'])
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [emgOpen, setEmgOpen] = useState(false)

  const toggleChannel = (c) =>
    setChannels((cs) => (cs.includes(c) ? cs.filter((x) => x !== c) : [...cs, c]))

  const send = (e) => {
    e.preventDefault()
    sendAnnouncement({ title: title || 'School Announcement', body: message, audience, channels, category: 'announcement' })
    toast.push({
      variant: 'success',
      title: 'Broadcast sent',
      message: `Live to ${audience} via ${channels.join(', ')}. Switch panels to see it land.`,
    })
    setTitle('')
    setMessage('')
  }

  const firePush = () => {
    sendAnnouncement({
      title: 'PTM Booking Open',
      body: 'PTM slots for Grade 6–10 are now open. Book your preferred time in the app.',
      audience: 'Everyone', channels: ['Push'], from: 'Principal’s Office', category: 'meeting',
    })
    toast.push({ variant: 'bell', app: inst.name, title: 'Push sent to everyone', message: 'Now visible on Parent, Student & Teacher panels.', duration: 6000 })
  }

  return (
    <Page>
      <PageHeader
        title="Communication"
        subtitle="Broadcast to any audience — synced live to every parent, student & teacher"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" onClick={firePush}><Bell className="h-4 w-4" /> Fire push</Button>
            <Button variant="danger" onClick={() => setEmgOpen(true)}><Siren className="h-4 w-4" /> Emergency alert</Button>
          </div>
        }
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Compose broadcast */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center gap-2">
            <Megaphone className="h-4 w-4 text-accent" />
            <CardTitle>Compose Broadcast</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={send} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Audience — who sees it</Label>
                  <Select value={audience} onChange={(e) => setAudience(e.target.value)}>
                    {AUDIENCES.map((a) => <option key={a}>{a}</option>)}
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Estimated Reach</Label>
                  <div className="flex h-10 items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 text-sm text-muted">
                    <Users className="h-4 w-4 text-muted" /> {audience === 'Everyone' ? `${audienceCount}+ recipients` : `${audienceCount} recipients`}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Channels</Label>
                <div className="flex flex-wrap gap-2">
                  {CHANNELS.map((c) => {
                    const active = channels.includes(c)
                    return (
                      <button key={c} type="button" onClick={() => toggleChannel(c)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-all ${active ? 'border-accent bg-accent-soft text-accent' : 'border-line text-muted hover:bg-surface-2'}`}>
                        {active && <Check className="h-3.5 w-3.5" />} {c}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Title</Label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. PTM slots now open" required />
              </div>

              <div className="space-y-1.5">
                <Label>Message</Label>
                <textarea
                  value={message} onChange={(e) => setMessage(e.target.value)} rows={4}
                  placeholder="Type your announcement…"
                  className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-content placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  required
                />
              </div>

              <Button type="submit" disabled={!channels.length}>
                <Send className="h-4 w-4" /> Send Broadcast
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* WhatsApp mock */}
        <WhatsAppMock inst={inst} />
      </div>

      {/* Live delivery receipts — the selling point */}
      <Card className="mt-5">
        <CardHeader className="flex-row items-center gap-2">
          <Radio className="h-4 w-4 text-accent" />
          <CardTitle>Broadcast Delivery — live</CardTitle>
          <span className="ml-auto text-[11px] text-muted">open a parent/student/teacher panel to watch “seen” tick up</span>
        </CardHeader>
        <CardContent className="space-y-2">
          {broadcasts.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">No broadcasts yet. Send one above — it appears here with delivery status.</p>
          ) : (
            broadcasts.map((b) => {
              const seen = getSeenViews(b)
              return (
                <div key={b.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold text-content">{b.title}</p>
                      <Badge tone="neutral">{b.audience}</Badge>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-muted">{b.body}</p>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="inline-flex items-center gap-1 text-status-paid"><CheckCheck className="h-4 w-4" /> {b.audienceCount} delivered</span>
                    <span className="inline-flex items-center gap-1 text-accent"><Eye className="h-4 w-4" /> {seen.length ? `Seen: ${seen.map((v) => VIEW_LABEL[v] || v).join(', ')}` : 'Not seen yet'}</span>
                  </div>
                </div>
              )
            })
          )}
        </CardContent>
      </Card>

      {/* Circulars feed */}
      <Card className="mt-5">
        <CardHeader className="flex-row items-center gap-2">
          <FileText className="h-4 w-4 text-accent" />
          <CardTitle>Circulars &amp; Notices</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {circulars.map((c) => (
            <div key={c.id} className="flex items-start gap-3 rounded-xl border border-line p-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                <FileText className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-content">{c.title}</p>
                  <Badge tone="neutral">{c.audience}</Badge>
                </div>
                <p className="mt-0.5 line-clamp-2 text-sm text-muted">{c.body}</p>
              </div>
              <span className="shrink-0 text-xs text-muted">{prettyDate(c.date)}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <EmergencyModal open={emgOpen} onClose={() => setEmgOpen(false)} inst={inst} toast={toast} />
    </Page>
  )
}

function EmergencyModal({ open, onClose, inst, toast }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const pick = (p) => { setTitle(p.title); setBody(p.body) }

  const broadcast = () => {
    if (!title.trim()) return
    raiseEmergency({ title, body: body || title })
    toast.push({ variant: 'warning', app: inst.name, title: '⚠️ Emergency broadcast live', message: 'Red alert now showing across all panels + inbox.', duration: 7000 })
    setTitle(''); setBody('')
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} className="max-w-lg">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2 text-status-overdue"><Siren className="h-5 w-5" /> Emergency Broadcast</DialogTitle>
      </DialogHeader>
      <DialogBody className="space-y-4">
        <p className="text-sm text-muted">Pick a ready message or type your own. One click sends it to <b className="text-content">everyone</b> as the top-priority alert — a red banner on every panel, a push, and a pinned notification.</p>

        <div className="grid gap-2 sm:grid-cols-2">
          {EMERGENCY_PRESETS.map((p) => (
            <button key={p.title} onClick={() => pick(p)}
              className={`rounded-xl border p-3 text-left transition-all ${title === p.title ? 'border-status-overdue bg-status-overdue-bg/40' : 'border-line hover:bg-surface-2'}`}>
              <p className="flex items-center gap-1.5 text-sm font-semibold text-content"><Zap className="h-3.5 w-3.5 text-status-overdue" /> {p.title}</p>
              <p className="mt-1 line-clamp-2 text-xs text-muted">{p.body}</p>
            </button>
          ))}
        </div>

        <div className="space-y-1.5">
          <Label>Or type a custom alert</Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Emergency headline" />
          <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={2} placeholder="Details (optional)"
            className="mt-2 w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-content placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-status-overdue" />
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="danger" onClick={broadcast} disabled={!title.trim()}><Siren className="h-4 w-4" /> Broadcast to everyone</Button>
        </div>
      </DialogBody>
    </Dialog>
  )
}

// Static WhatsApp Business thread mock
function WhatsAppMock({ inst }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-surface/20">
          <MessageCircle className="h-5 w-5" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold">{inst.name}</p>
          <p className="text-[11px] text-white/70">WhatsApp Business · online</p>
        </div>
      </div>
      <div className="space-y-2 bg-[#ECE5DD] p-3" style={{ minHeight: 260 }}>
        <Bubble time="8:32 AM"><b>Attendance Alert</b><br />Aarav was marked <b>Present</b> today at 8:32 AM. Have a great day! 🎒</Bubble>
        <Bubble time="9:15 AM"><b>Fee Reminder</b><br />Dear Parent, Term 3 fee of ₹15,000 for Aarav is due on 10 Jul. Pay via the app to avoid a late fee. 🔗</Bubble>
        <Bubble time="7:20 AM"><b>Bus Update</b><br />Route 3 bus (KA-01-OM-3) is 5 min away from Indiranagar Metro stop. 🚌</Bubble>
      </div>
      <div className="bg-surface px-4 py-2 text-center text-[11px] text-muted">Integrated via WhatsApp Business API</div>
    </Card>
  )
}

function Bubble({ children, time }) {
  return (
    <div className="ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-[#DCF8C6] px-3 py-2 text-[13px] text-[#111b21] shadow-sm">
      <p>{children}</p>
      <p className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#54656f]">
        {time} <CheckCheck className="h-3 w-3 text-[#34B7F1]" />
      </p>
    </div>
  )
}
