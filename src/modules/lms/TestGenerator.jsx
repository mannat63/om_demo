import { useState } from 'react'
import {
  MonitorPlay, Printer, ExternalLink, Sparkles, ArrowLeft, CheckCircle2, Wand2, Send,
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input, Label, Select } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/components/ui/toast'
import { publishOnlineTest } from '@/lib/dataStore'
import { TEST_GEN_URL } from '@/lib/mockData'
import { SUBJECTS, BATCHES } from '@/lib/mockData'

/**
 * TestGenerator — two ways to create a test (spec: link the real tool + add
 * an online-test option). SHARED by Teacher and Admin.
 *   • Online Test  → auto-graded test published live to students (in-app)
 *   • Paper Generator → opens the real AI tool at TEST_GEN_URL (prints paper)
 */
export function TestGenerator({ classes = BATCHES }) {
  const toast = useToast()
  const [mode, setMode] = useState('choose') // choose | online | published
  const [form, setForm] = useState({
    title: 'Unit Test — Force & Motion',
    batch: classes[0],
    subject: 'Science',
    count: 10,
    duration: 30,
    difficulty: 'Medium',
  })
  const [published, setPublished] = useState(null)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const publish = (e) => {
    e.preventDefault()
    const t = publishOnlineTest({ ...form, count: Number(form.count), duration: Number(form.duration) })
    setPublished(t)
    setMode('published')
    toast.push({
      variant: 'success',
      title: 'Online test published',
      message: `"${form.title}" is now live for ${form.batch}. Students can attempt it in Take Quiz.`,
    })
  }

  // ── Published confirmation ──
  if (mode === 'published' && published) {
    return (
      <Card className="mx-auto max-w-lg">
        <CardContent className="flex flex-col items-center py-10 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-status-paid-bg text-status-paid">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-content">Online Test Published</h3>
          <p className="mt-1 max-w-sm text-sm text-muted">
            <b>{published.title}</b> — {published.count} questions · {published.duration} min ·{' '}
            {published.difficulty}. It's now live for <b>{published.batch}</b> and appears in every
            student's <b>Take Quiz</b> tab instantly.
          </p>
          <div className="mt-5 flex gap-2">
            <Button variant="outline" onClick={() => { setMode('choose'); setPublished(null) }}>
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
            <Button onClick={() => setMode('online')}>Create another</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // ── Online test builder ──
  if (mode === 'online') {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardHeader className="flex-row items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => setMode('choose')}><ArrowLeft className="h-4 w-4" /></Button>
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-accent"><MonitorPlay className="h-5 w-5" /></div>
          <div>
            <CardTitle>Online Test Builder</CardTitle>
            <p className="text-xs text-muted">Auto-graded · published live to students</p>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={publish} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Test Title</Label>
              <Input value={form.title} onChange={set('title')} required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Class</Label>
                <Select value={form.batch} onChange={set('batch')}>
                  {classes.map((c) => <option key={c} value={c}>{c}</option>)}
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Subject</Label>
                <Select value={form.subject} onChange={set('subject')}>
                  {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>No. of Questions</Label>
                <Input type="number" min={5} max={50} value={form.count} onChange={set('count')} />
              </div>
              <div className="space-y-1.5">
                <Label>Duration (min)</Label>
                <Input type="number" min={5} max={180} value={form.duration} onChange={set('duration')} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Difficulty</Label>
                <Select value={form.difficulty} onChange={set('difficulty')}>
                  <option>Easy</option><option>Medium</option><option>Hard</option><option>Mixed</option>
                </Select>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-accent-soft/60 p-3 text-xs text-accent">
              <Sparkles className="h-4 w-4 shrink-0" /> AI will auto-select {form.count} questions from the {form.subject} bank and grade submissions instantly.
            </div>
            <Button type="submit" size="lg" className="w-full"><Send className="h-4 w-4" /> Publish Online Test</Button>
          </form>
        </CardContent>
      </Card>
    )
  }

  // ── Chooser ──
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {/* Online */}
      <Card className="group cursor-pointer transition-shadow hover:shadow-card-hover" onClick={() => setMode('online')}>
        <CardContent className="flex flex-col p-6">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-fg"><MonitorPlay className="h-6 w-6" /></div>
          <h3 className="mt-4 text-lg font-bold text-content">Online Test</h3>
          <p className="mt-1 flex-1 text-sm text-muted">
            Build an auto-graded MCQ test and publish it live in-app. Students attempt it on their
            device and get instant scores — no paper, auto-marked.
          </p>
          <div className="mt-4 flex items-center gap-2">
            <Badge tone="brand">In-app</Badge>
            <Badge tone="paid">Auto-graded</Badge>
          </div>
          <Button className="mt-4 w-full"><Wand2 className="h-4 w-4" /> Build online test</Button>
        </CardContent>
      </Card>

      {/* Paper */}
      <Card className="flex flex-col">
        <CardContent className="flex flex-1 flex-col p-6">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-fg"><Printer className="h-6 w-6" /></div>
          <div className="mt-4 flex items-center gap-2">
            <h3 className="text-lg font-bold text-content">Paper Generator</h3>
            <Badge className="bg-status-paid-bg text-status-paid">Live tool</Badge>
          </div>
          <p className="mt-1 flex-1 text-sm text-muted">
            Generate a printable question paper with our AI Test Generator — set chapters, marks and
            difficulty, then export a ready-to-print PDF. Opens the live production tool.
          </p>
          <div className="mt-4 flex items-center gap-2">
            <Badge tone="neutral">PDF / Print</Badge>
            <Badge tone="upcoming">AI-powered</Badge>
          </div>
          <a href={TEST_GEN_URL} target="_blank" rel="noopener noreferrer" className="mt-4">
            <Button variant="outline" className="w-full">Open AI Test Generator <ExternalLink className="h-4 w-4" /></Button>
          </a>
        </CardContent>
      </Card>
    </div>
  )
}
