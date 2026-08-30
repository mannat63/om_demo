import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, Search, Download, UserPlus } from 'lucide-react'
import { Page, PageHeader, StatCard } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input, Label, Select } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { OverdueBadge } from '@/components/shared/OverdueBadge'
import { Dialog, DialogHeader, DialogTitle, DialogBody } from '@/components/ui/dialog'
import { useStore, getStudents, addStudent } from '@/lib/dataStore'
import { BATCHES } from '@/lib/mockData'
import { useToast } from '@/components/ui/toast'

function riskTone(score) {
  return score >= 60 ? 'overdue' : score >= 35 ? 'upcoming' : 'paid'
}

const classForBatch = (b) => `Grade ${b.split('-')[0]}`

export function Students() {
  const version = useStore((_, v) => v)
  const navigate = useNavigate()
  const toast = useToast()
  const [q, setQ] = useState('')
  const [batch, setBatch] = useState('All')
  const [fee, setFee] = useState('All')
  const [addOpen, setAddOpen] = useState(false)

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase()
    return getStudents().filter(
      (s) =>
        (batch === 'All' || s.batch === batch) &&
        (fee === 'All' || s.fee_status === fee) &&
        (!query || s.name.toLowerCase().includes(query) || s.admission_no.toLowerCase().includes(query)),
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, batch, fee, version])

  const all = getStudents()

  return (
    <Page>
      <PageHeader
        title="Student Management"
        subtitle="Search, filter and manage all enrolled students"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => toast.push({ variant: 'success', title: 'Export started', message: `${rows.length} student records exported to CSV (demo).` })}>
              <Download className="h-4 w-4" /> Export
            </Button>
            <Button onClick={() => setAddOpen(true)}><UserPlus className="h-4 w-4" /> Add Student</Button>
          </div>
        }
      />

      <div className="mb-5 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <StatCard icon={Users} tone="brand" label="Total Students" value={all.length} />
        <StatCard icon={Users} tone="paid" label="Fees Cleared" value={all.filter((s) => s.fee_status === 'paid').length} />
        <StatCard icon={Users} tone="upcoming" label="Fees Upcoming" value={all.filter((s) => s.fee_status === 'upcoming').length} />
        <StatCard icon={Users} tone="overdue" label="Fees Overdue" value={all.filter((s) => s.fee_status === 'overdue').length} />
      </div>

      <Card>
        <CardHeader className="flex-row flex-wrap items-center justify-between gap-3">
          <CardTitle>All Students</CardTitle>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name / adm. no…" className="w-52 pl-9" />
            </div>
            <Select value={batch} onChange={(e) => setBatch(e.target.value)} className="w-28">
              <option>All</option>
              {BATCHES.map((b) => <option key={b}>{b}</option>)}
            </Select>
            <Select value={fee} onChange={(e) => setFee(e.target.value)} className="w-32">
              <option value="All">All fees</option>
              <option value="paid">Paid</option>
              <option value="upcoming">Upcoming</option>
              <option value="overdue">Overdue</option>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Student</TH>
                <TH>Adm. No.</TH>
                <TH>Class</TH>
                <TH>Attendance</TH>
                <TH>Fee Status</TH>
                <TH>Risk</TH>
              </TR>
            </THead>
            <TBody>
              {rows.map((s) => (
                <TR key={s.id} onClick={() => navigate(`/admin/students/${s.id}`)} className="cursor-pointer hover:bg-surface-2/60">
                  <TD>
                    <div className="flex items-center gap-3">
                      <Avatar name={s.name} size="sm" />
                      <span className="font-medium text-content">{s.name}</span>
                    </div>
                  </TD>
                  <TD className="font-mono text-xs text-muted">{s.admission_no}</TD>
                  <TD className="text-muted">{s.class} · {s.batch}</TD>
                  <TD>
                    <span className={s.attendance_pct < 75 ? 'font-semibold text-status-overdue' : 'text-content'}>
                      {s.attendance_pct}%
                    </span>
                  </TD>
                  <TD><OverdueBadge status={s.fee_status} /></TD>
                  <TD><Badge tone={riskTone(s.risk_score)}>{s.risk_score}</Badge></TD>
                </TR>
              ))}
              {rows.length === 0 && (
                <TR><TD colSpan={6} className="py-8 text-center text-muted">No students match your filters.</TD></TR>
              )}
            </TBody>
          </Table>
        </CardContent>
      </Card>

      <AddStudentModal open={addOpen} onClose={() => setAddOpen(false)} onAdded={(s) => navigate(`/admin/students/${s.id}`)} />
    </Page>
  )
}

const EMPTY = { name: '', batch: '9-A', roll: '', gender: 'M', dob: '', blood_group: 'O+', parent_name: '', parent_phone: '', parent_occupation: '' }

function AddStudentModal({ open, onClose, onAdded }) {
  const toast = useToast()
  const [f, setF] = useState(EMPTY)
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const student = addStudent({ ...f, class: classForBatch(f.batch) })
    toast.push({ variant: 'success', title: 'Student enrolled', message: `${student.name} added to ${student.class} · ${student.batch} (${student.admission_no}).` })
    setF(EMPTY)
    onClose()
    onAdded?.(student)
  }

  return (
    <Dialog open={open} onClose={onClose} className="max-w-xl">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2"><UserPlus className="h-5 w-5 text-accent" /> New Student Admission</DialogTitle>
      </DialogHeader>
      <DialogBody>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Full Name *</Label>
              <Input value={f.name} onChange={set('name')} placeholder="e.g. Ira Kapoor" required />
            </div>
            <div className="space-y-1.5">
              <Label>Class / Batch</Label>
              <Select value={f.batch} onChange={set('batch')}>
                {BATCHES.map((b) => <option key={b} value={b}>{classForBatch(b)} · {b}</option>)}
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Roll No.</Label>
              <Input type="number" value={f.roll} onChange={set('roll')} placeholder="auto if blank" />
            </div>
            <div className="space-y-1.5">
              <Label>Gender</Label>
              <Select value={f.gender} onChange={set('gender')}><option value="M">Male</option><option value="F">Female</option></Select>
            </div>
            <div className="space-y-1.5">
              <Label>Date of Birth</Label>
              <Input type="date" value={f.dob} onChange={set('dob')} />
            </div>
            <div className="space-y-1.5">
              <Label>Blood Group</Label>
              <Select value={f.blood_group} onChange={set('blood_group')}>
                {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((g) => <option key={g}>{g}</option>)}
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Parent / Guardian Name</Label>
              <Input value={f.parent_name} onChange={set('parent_name')} placeholder="e.g. Neha Kapoor" />
            </div>
            <div className="space-y-1.5">
              <Label>Parent Phone</Label>
              <Input value={f.parent_phone} onChange={set('parent_phone')} placeholder="+91 …" />
            </div>
            <div className="space-y-1.5">
              <Label>Parent Occupation</Label>
              <Input value={f.parent_occupation} onChange={set('parent_occupation')} placeholder="e.g. Architect" />
            </div>
          </div>
          <div className="flex justify-end gap-2 border-t border-line pt-4">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit"><UserPlus className="h-4 w-4" /> Enrol Student</Button>
          </div>
        </form>
      </DialogBody>
    </Dialog>
  )
}
