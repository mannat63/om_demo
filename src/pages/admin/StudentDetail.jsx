import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, IdCard, CalendarCheck, Wallet, GraduationCap, Download,
  CheckCircle2, XCircle, Heart, MessageSquareWarning, UserRound, FileText, Bus,
  Phone, MapPin, Home, ShieldAlert,
} from 'lucide-react'
import { Page } from '@/components/shared/Page'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { OverdueBadge } from '@/components/shared/OverdueBadge'
import { IDCard } from '@/components/shared/IDCard'
import { ReportCard } from '@/components/shared/ReportCard'
import { Tabs } from '@/components/ui/tabs'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table'
import { Dialog, DialogBody } from '@/components/ui/dialog'
import { getStudentProfile, getFeeForStudent, getBooksIssuedTo } from '@/lib/dataStore'
import { useT } from '@/lib/i18n'
import { formatINR, prettyDate, today } from '@/lib/utils'

const TABS = [
  { key: 'profile', label: 'Profile', icon: UserRound },
  { key: 'attendance', label: 'Attendance', icon: CalendarCheck },
  { key: 'fees', label: 'Fees', icon: Wallet },
  { key: 'academics', label: 'Academics', icon: GraduationCap },
  { key: 'behaviour', label: 'Behaviour', icon: MessageSquareWarning },
  { key: 'health', label: 'Health', icon: Heart },
  { key: 'documents', label: 'Documents', icon: FileText },
]

// Deterministic recent-attendance log from the rolling %
function recentDays(pct) {
  const out = []
  const d = new Date(today() + 'T00:00:00')
  for (let i = 0; i < 10; i++) {
    const day = new Date(d)
    day.setDate(d.getDate() - i)
    if (day.getDay() === 0) continue // skip Sundays
    const present = (i * 37 + Math.round(pct)) % 100 < pct
    out.push({ date: day.toISOString().slice(0, 10), present })
  }
  return out
}

export function StudentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [tab, setTab] = useState('profile')
  const [idOpen, setIdOpen] = useState(false)
  const student = getStudentProfile(id)

  if (!student) {
    return (
      <Page>
        <p className="text-muted">Student not found. <button className="text-accent" onClick={() => navigate('/admin/students')}>Back to list</button></p>
      </Page>
    )
  }

  const fee = getFeeForStudent(student.id)
  const books = getBooksIssuedTo(student.id)

  return (
    <Page>
      <button onClick={() => navigate('/admin/students')} className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-content">
        <ArrowLeft className="h-4 w-4" /> Back to students
      </button>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Left — identity */}
        <Card className="lg:col-span-1">
          <CardContent className="flex flex-col items-center p-6 text-center">
            <Avatar name={student.name} size="xl" />
            <h2 className="mt-3 font-display text-lg font-bold text-content">{student.name}</h2>
            <p className="text-sm text-muted">{student.class} · {student.batch} · Roll {student.roll}</p>
            <p className="mt-1 font-mono text-xs text-muted">{student.admission_no}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-1.5">
              <Badge tone="brand">{student.house} House</Badge>
              <Badge tone="neutral">{student.transport.mode}</Badge>
            </div>
            <Button variant="outline" className="mt-4" onClick={() => setIdOpen(true)}>
              <IdCard className="h-4 w-4" /> Digital ID Card
            </Button>
          </CardContent>
        </Card>

        {/* Right — 4 mini cards */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-2">
          <MiniCard icon={CalendarCheck} label="Attendance" tone="paid">
            <p className="text-2xl font-bold text-content tnum">{student.attendance_pct}%</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
              <div className="h-full rounded-full bg-status-paid" style={{ width: `${student.attendance_pct}%` }} />
            </div>
          </MiniCard>
          <MiniCard icon={Wallet} label="Fee Status" tone={student.fee_status === 'paid' ? 'paid' : student.fee_status === 'overdue' ? 'overdue' : 'upcoming'}>
            <div className="mt-1"><OverdueBadge status={student.fee_status} /></div>
            <p className="mt-2 text-xs text-muted">{formatINR(fee.amount_paid)} / {formatINR(fee.amount_due)}</p>
          </MiniCard>
          <MiniCard icon={UserRound} label="Guardian" tone="brand">
            <p className="truncate text-sm font-semibold text-content">{student.guardian?.name || '—'}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-accent"><Phone className="h-3 w-3" /> {student.guardian?.phone || '—'}</p>
          </MiniCard>
          <MiniCard icon={Bus} label="Transport" tone="upcoming">
            <p className="truncate text-sm font-semibold text-content">{student.transport.mode}</p>
            <p className="mt-1 text-xs text-muted">{student.transport.bus_no || 'Self drop-off'}</p>
          </MiniCard>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-5">
        <Tabs tabs={TABS} value={tab} onChange={setTab} />
        <div className="mt-3">
          {tab === 'profile' && <ProfileTab student={student} />}
          {tab === 'attendance' && <Card><CardContent className="p-0"><AttendanceTab student={student} /></CardContent></Card>}
          {tab === 'fees' && <Card><CardContent className="p-0"><FeesTab fee={fee} /></CardContent></Card>}
          {tab === 'academics' && <ReportCard studentId={student.id} showHeader={false} />}
          {tab === 'behaviour' && <Card><CardContent className="p-0"><BehaviourTab /></CardContent></Card>}
          {tab === 'health' && <Card><CardContent className="p-0"><HealthTab m={student.medical} /></CardContent></Card>}
          {tab === 'documents' && <DocumentsTab docs={student.documents} books={books} />}
        </div>
      </div>

      <Dialog open={idOpen} onClose={() => setIdOpen(false)} className="max-w-md bg-transparent shadow-none">
        <DialogBody className="flex flex-col items-center gap-3">
          <IDCard student={student} role="Student" />
          <Button variant="outline" onClick={() => window.print()}><Download className="h-4 w-4" /> Download / Print</Button>
        </DialogBody>
      </Dialog>
    </Page>
  )
}

function MiniCard({ icon: Icon, label, tone, children }) {
  const t = useT()
  const chip = { paid: 'text-status-paid bg-status-paid-bg', upcoming: 'text-status-upcoming bg-status-upcoming-bg', overdue: 'text-status-overdue bg-status-overdue-bg', brand: 'text-accent bg-accent-soft' }
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2">
        <div className={`grid h-8 w-8 place-items-center rounded-lg ${chip[tone]}`}><Icon className="h-4 w-4" /></div>
        <p className="text-[13px] font-medium text-muted">{t(label)}</p>
      </div>
      <div className="mt-2">{children}</div>
    </Card>
  )
}

function Field({ label, value }) {
  const t = useT()
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted">{t(label)}</p>
      <p className="mt-0.5 text-sm font-medium text-content">{value || '—'}</p>
    </div>
  )
}

function ProfileTab({ student: s }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Personal */}
      <Card>
        <CardContent className="p-5">
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-content"><UserRound className="h-4 w-4 text-accent" /> Personal Details</p>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Admission No." value={s.admission_no} />
            <Field label="Admission Date" value={prettyDate(s.admission_date)} />
            <Field label="Date of Birth" value={prettyDate(s.dob)} />
            <Field label="Gender" value={s.gender === 'M' ? 'Male' : 'Female'} />
            <Field label="Blood Group" value={s.blood_group} />
            <Field label="Category" value={s.category} />
            <Field label="House" value={`${s.house} House`} />
            <Field label="Previous School" value={s.previous_school} />
          </div>
        </CardContent>
      </Card>

      {/* Guardian & contact */}
      <Card>
        <CardContent className="p-5">
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-content"><Home className="h-4 w-4 text-accent" /> Guardian &amp; Contact</p>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Father" value={`${s.father.name} · ${s.father.occupation}`} />
            <Field label="Father's Phone" value={s.father.phone} />
            <Field label="Mother" value={`${s.mother.name} · ${s.mother.occupation}`} />
            <Field label="Mother's Phone" value={s.mother.phone} />
          </div>
          <div className="mt-4 space-y-3 border-t border-line pt-4">
            <div className="flex items-start gap-2 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
              <span className="text-content">{s.address}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <ShieldAlert className="h-4 w-4 shrink-0 text-status-overdue" />
              <span className="text-content">Emergency: <span className="font-medium">{s.emergency_contact}</span></span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transport */}
      <Card className="md:col-span-2">
        <CardContent className="p-5">
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-content"><Bus className="h-4 w-4 text-accent" /> Transport</p>
          {s.transport.mode === 'School Bus' ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Field label="Route" value={s.transport.route_name?.split('—')[0]?.trim()} />
              <Field label="Bus No." value={s.transport.bus_no} />
              <Field label="Boarding Stop" value={`${s.transport.stop} · ${s.transport.pickup}`} />
              <Field label="Driver" value={`${s.transport.driver_name} · ${s.transport.driver_phone}`} />
            </div>
          ) : (
            <p className="text-sm text-muted">Own transport — student is dropped and picked up by family.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function AttendanceTab({ student }) {
  const days = recentDays(student.attendance_pct)
  return (
    <Table>
      <THead><TR><TH>Date</TH><TH>Day</TH><TH className="text-right">Status</TH></TR></THead>
      <TBody>
        {days.map((d) => (
          <TR key={d.date}>
            <TD className="text-content">{prettyDate(d.date)}</TD>
            <TD className="text-muted">{new Date(d.date + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'long' })}</TD>
            <TD className="text-right">
              {d.present
                ? <span className="inline-flex items-center gap-1 text-status-paid"><CheckCircle2 className="h-4 w-4" /> Present</span>
                : <span className="inline-flex items-center gap-1 text-status-overdue"><XCircle className="h-4 w-4" /> Absent</span>}
            </TD>
          </TR>
        ))}
      </TBody>
    </Table>
  )
}

function FeesTab({ fee }) {
  return (
    <Table>
      <THead><TR><TH>Installment</TH><TH>Amount</TH><TH className="text-right">Status</TH></TR></THead>
      <TBody>
        {(fee.installments?.length ? fee.installments : [{ label: 'Annual Fee', amount: fee.amount_due, paid: fee.status === 'paid' }]).map((i) => (
          <TR key={i.label}>
            <TD className="text-content">{i.label}</TD>
            <TD className="text-muted">{formatINR(i.amount)}</TD>
            <TD className="text-right"><OverdueBadge status={i.paid ? 'paid' : 'upcoming'} label={i.paid ? 'Paid' : 'Pending'} /></TD>
          </TR>
        ))}
      </TBody>
    </Table>
  )
}

function BehaviourTab() {
  const rows = [
    { date: '2026-07-18', note: 'Helped organise the class science exhibition', type: 'Positive' },
    { date: '2026-07-05', note: 'Late submission of Mathematics assignment', type: 'Note' },
    { date: '2026-06-22', note: 'Excellent conduct during inter-house quiz', type: 'Positive' },
  ]
  return (
    <Table>
      <THead><TR><TH>Date</TH><TH>Remark</TH><TH className="text-right">Type</TH></TR></THead>
      <TBody>
        {rows.map((r) => (
          <TR key={r.date}>
            <TD className="text-muted">{prettyDate(r.date)}</TD>
            <TD className="text-content">{r.note}</TD>
            <TD className="text-right"><Badge tone={r.type === 'Positive' ? 'paid' : 'upcoming'}>{r.type}</Badge></TD>
          </TR>
        ))}
      </TBody>
    </Table>
  )
}

function HealthTab({ m }) {
  const rows = [
    ['Blood Group', m.blood_group],
    ['Height / Weight', `${m.height_cm} cm · ${m.weight_kg} kg`],
    ['Last Check-up', prettyDate(m.last_checkup)],
    ['Vaccinations', m.vaccination],
    ['Allergies', m.allergies],
    ['Medical Conditions', m.conditions],
  ]
  return (
    <Table>
      <TBody>
        {rows.map(([k, v]) => (
          <TR key={k}>
            <TD className="w-1/3 font-medium text-muted">{k}</TD>
            <TD className="text-content">{v}</TD>
          </TR>
        ))}
      </TBody>
    </Table>
  )
}

function DocumentsTab({ docs, books }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardContent className="p-5">
          <p className="mb-3 text-sm font-semibold text-content">Enrolment Documents</p>
          <div className="space-y-2">
            {docs.map((d) => (
              <div key={d.name} className="flex items-center justify-between rounded-xl border border-line px-3 py-2.5">
                <span className="flex items-center gap-2 text-sm text-content"><FileText className="h-4 w-4 text-muted" /> {d.name}</span>
                {d.status === 'submitted'
                  ? <Badge tone="paid" className="gap-1"><CheckCircle2 className="h-3 w-3" /> Submitted</Badge>
                  : <Badge tone="upcoming" className="gap-1"><XCircle className="h-3 w-3" /> Pending</Badge>}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-5">
          <p className="mb-3 text-sm font-semibold text-content">Library — Issued Books</p>
          {books.length ? (
            <div className="space-y-2">
              {books.map((b) => (
                <div key={b.id} className="flex items-center justify-between rounded-xl border border-line px-3 py-2.5">
                  <span className="truncate text-sm text-content">{b.title}</span>
                  <Badge tone="neutral">Due {prettyDate(b.due_date)}</Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-6 text-center text-sm text-muted">No books currently issued.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
