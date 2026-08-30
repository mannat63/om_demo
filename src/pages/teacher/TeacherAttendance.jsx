import { useState, useMemo } from 'react'
import { Check, X, Save, Users } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/input'
import { Avatar } from '@/components/shared/Avatar'
import { DEMO_IDENTITY } from '@/context/DemoContext'
import { getTeacher, getStudents, saveAttendance, getAttendanceLog } from '@/lib/dataStore'
import { useToast } from '@/components/ui/toast'
import { prettyDate, today } from '@/lib/utils'
import { cn } from '@/lib/utils'

export function TeacherAttendance() {
  const teacher = getTeacher(DEMO_IDENTITY.teacher)
  const toast = useToast()
  const [batch, setBatch] = useState(teacher.classes[0])
  const roster = useMemo(() => getStudents().filter((s) => s.batch === batch), [batch])

  // default everyone present
  const [statuses, setStatuses] = useState({})
  const get = (id) => statuses[id] ?? 'present'
  const setOne = (id, val) => setStatuses((s) => ({ ...s, [id]: val }))

  const present = roster.filter((s) => get(s.id) === 'present').length
  const absent = roster.length - present

  const save = () => {
    const final = {}
    roster.forEach((s) => (final[s.id] = get(s.id)))
    saveAttendance(batch, final)
    toast.push({
      variant: 'success',
      title: `Attendance saved — ${batch}`,
      message: `${present} present, ${absent} absent for ${prettyDate(today())}. Parents notified.`,
    })
  }

  const alreadySaved = getAttendanceLog(batch)

  return (
    <Page>
      <PageHeader
        title="Mark Attendance"
        subtitle="Tap to toggle · one-tap roster marking"
        actions={
          <Select value={batch} onChange={(e) => { setBatch(e.target.value); setStatuses({}) }} className="w-32">
            {teacher.classes.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl bg-surface px-4 py-2 shadow-card">
          <Users className="h-4 w-4 text-muted" />
          <span className="text-sm text-muted">Class strength</span>
          <span className="font-bold text-content">{roster.length}</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-status-paid-bg px-4 py-2">
          <span className="text-sm text-status-paid">Present</span>
          <span className="font-bold text-status-paid">{present}</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-status-overdue-bg px-4 py-2">
          <span className="text-sm text-status-overdue">Absent</span>
          <span className="font-bold text-status-overdue">{absent}</span>
        </div>
        <div className="ml-auto flex gap-2">
          <Button variant="outline" onClick={() => setStatuses(Object.fromEntries(roster.map((s) => [s.id, 'present'])))}>
            All present
          </Button>
          <Button onClick={save}><Save className="h-4 w-4" /> Save Attendance</Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex-row items-center gap-2">
          <CardTitle>{teacher.subject} · {batch}</CardTitle>
          {alreadySaved && <span className="text-xs text-status-paid">✓ Saved today</span>}
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-2">
            {roster.map((s) => {
              const status = get(s.id)
              return (
                <div key={s.id} className="flex items-center gap-3 rounded-xl border border-line p-2.5">
                  <span className="w-6 text-center text-xs font-bold text-muted">{s.roll}</span>
                  <Avatar name={s.name} size="sm" />
                  <p className="flex-1 text-sm font-medium text-content">{s.name}</p>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setOne(s.id, 'present')}
                      className={cn('grid h-8 w-8 place-items-center rounded-lg border transition-all', status === 'present' ? 'border-status-paid bg-status-paid text-white' : 'border-line text-muted hover:bg-surface-2')}
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setOne(s.id, 'absent')}
                      className={cn('grid h-8 w-8 place-items-center rounded-lg border transition-all', status === 'absent' ? 'border-status-overdue bg-status-overdue text-white' : 'border-line text-muted hover:bg-surface-2')}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </Page>
  )
}
