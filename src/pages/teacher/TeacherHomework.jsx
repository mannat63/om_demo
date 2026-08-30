import { useState } from 'react'
import { Plus, ListChecks, CheckCircle2 } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input, Label, Select } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { DEMO_IDENTITY } from '@/context/DemoContext'
import { getTeacher, getHomework, addHomework } from '@/lib/dataStore'
import { useToast } from '@/components/ui/toast'
import { prettyDate, today } from '@/lib/utils'

export function TeacherHomework() {
  const teacher = getTeacher(DEMO_IDENTITY.teacher)
  const toast = useToast()
  const [type, setType] = useState('Homework')
  const [batch, setBatch] = useState(teacher.classes[0])
  const [title, setTitle] = useState('')
  const [due, setDue] = useState(today())
  const [desc, setDesc] = useState('')
  const [created, setCreated] = useState([])

  const existing = teacher.classes.flatMap((c) => getHomework(c))

  const submit = (e) => {
    e.preventDefault()
    // Interconnection: pushes into the shared homework list so Students & Parents
    // of this batch see it immediately.
    const cls = batch.startsWith('6') ? 'Grade 6' : batch.startsWith('7') ? 'Grade 7' : batch.startsWith('8') ? 'Grade 8' : batch.startsWith('9') ? 'Grade 9' : 'Grade 10'
    addHomework({
      class: cls,
      batch,
      subject: teacher.subject,
      title,
      due_date: due,
      description: desc,
      assigned_by: teacher.id,
      type,
    })
    setCreated((c) => [{ id: Date.now(), type, batch, title, due, subject: teacher.subject }, ...c])
    toast.push({ variant: 'success', title: `${type} created`, message: `"${title}" is now visible to ${batch} students & parents.` })
    setTitle(''); setDesc('')
  }

  return (
    <Page>
      <PageHeader title="Homework & Assignments" subtitle="Create and track work for your classes" />
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Create form */}
        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <Plus className="h-4 w-4 text-accent" />
            <CardTitle>Create New</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Type</Label>
                  <Select value={type} onChange={(e) => setType(e.target.value)}>
                    <option>Homework</option>
                    <option>Assignment</option>
                    <option>Project</option>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Class</Label>
                  <Select value={batch} onChange={(e) => setBatch(e.target.value)}>
                    {teacher.classes.map((c) => <option key={c} value={c}>{c}</option>)}
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Title</Label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Trigonometry — Exercise 8.2" required />
              </div>
              <div className="space-y-1.5">
                <Label>Due Date</Label>
                <Input type="date" value={due} onChange={(e) => setDue(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label>Description</Label>
                <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={3} placeholder="Instructions for students…" className="w-full rounded-lg border border-line px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" />
              </div>
              <Button type="submit"><Plus className="h-4 w-4" /> Create {type}</Button>
            </form>
          </CardContent>
        </Card>

        {/* List */}
        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <ListChecks className="h-4 w-4 text-accent" />
            <CardTitle>My Assignments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {created.map((h) => (
              <div key={h.id} className="flex items-center gap-3 rounded-xl border border-status-paid/30 bg-status-paid-bg/40 p-3">
                <CheckCircle2 className="h-4 w-4 text-status-paid" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-content">{h.title}</p>
                  <p className="text-xs text-muted">{h.type} · {h.batch} · due {prettyDate(h.due)}</p>
                </div>
                <Badge tone="paid">New</Badge>
              </div>
            ))}
            {existing.map((h) => (
              <div key={h.id} className="flex items-center gap-3 rounded-xl border border-line p-3">
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-accent-soft text-xs font-bold text-accent">
                  {h.subject.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-content">{h.title}</p>
                  <p className="text-xs text-muted">{h.batch} · due {prettyDate(h.due_date)}</p>
                </div>
                <Badge tone="neutral">{h.subject}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </Page>
  )
}
