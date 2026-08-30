import { useState } from 'react'
import {
  Sparkles, ExternalLink, PlayCircle, FileText, Upload, CheckCircle2, Code2, Download,
} from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Quiz } from '@/components/shared/Quiz'

// The ONE fully-real feature — link out, don't rebuild (spec §0.5 & §4.7).
const TEST_GEN_URL = 'http://test-gen-theta.vercel.app'

// ⚠️ PLACEHOLDER lecture video (public sample clip). Swap for real lecture media.
const SAMPLE_VIDEO = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'

const NOTES = [
  { title: 'Force & Motion — Notes', subject: 'Science', file: '/notes/force-and-motion.pdf' },
  { title: 'Quadratic Equations', subject: 'Mathematics', file: '/notes/quadratic-equations.pdf' },
  { title: "Ohm's Law — Lab Sheet", subject: 'Physics', file: '/notes/ohms-law-lab.pdf' },
]

export function StudentLMS() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <Page>
      <PageHeader title="Learning (LMS)" subtitle="Lectures, notes, assignments & AI-powered tests" />

      {/* Test Generator — credibility anchor */}
      <Card className="mb-5 overflow-hidden">
        <CardContent className="flex flex-col items-start gap-4 bg-accent p-6 text-accent-fg sm:flex-row sm:items-center">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-surface/20">
            <Sparkles className="h-7 w-7" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-lg font-bold">AI Test Generator</p>
              <Badge className="bg-surface/20 text-white">Live</Badge>
            </div>
            <p className="text-sm text-brand-100">
              Generate exam-ready question papers instantly with AI — our fully-live production tool.
            </p>
          </div>
          <a href={TEST_GEN_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="white" size="lg">
              Open AI Test Generator <ExternalLink className="h-4 w-4" />
            </Button>
          </a>
        </CardContent>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Recorded lecture */}
        <Card className="overflow-hidden">
          <CardHeader className="flex-row items-center gap-2">
            <PlayCircle className="h-4 w-4 text-accent" />
            <CardTitle>Recorded Lecture — Force & Motion</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-xl bg-slate-900">
              <video
                controls
                className="aspect-video w-full"
                poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360'%3E%3Crect width='640' height='360' fill='%23312e81'/%3E%3Ctext x='50%25' y='50%25' fill='white' font-family='sans-serif' font-size='22' text-anchor='middle' dy='.3em'%3EForce %26 Motion — Grade 9 Science%3C/text%3E%3C/svg%3E"
              >
                <source src={SAMPLE_VIDEO} type="video/mp4" />
              </video>
            </div>
            <p className="mt-2 text-xs text-muted">Ch. 5 · Mr. Rajesh Iyer · 12:40 min</p>
          </CardContent>
        </Card>

        {/* Notes / PDFs + assignment */}
        <div className="space-y-5">
          <Card>
            <CardHeader className="flex-row items-center gap-2">
              <FileText className="h-4 w-4 text-accent" />
              <CardTitle>Notes & Study Material</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {NOTES.map((n) => (
                <a
                  key={n.file}
                  href={n.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-line p-3 transition-colors hover:bg-surface-2"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-status-overdue-bg text-status-overdue">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-content">{n.title}</p>
                    <p className="text-xs text-muted">{n.subject} · PDF</p>
                  </div>
                  <Download className="h-4 w-4 text-muted" />
                </a>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Assignment Submission</CardTitle></CardHeader>
            <CardContent>
              <div className="rounded-xl border border-line p-4">
                <p className="text-sm font-medium text-content">Ohm's Law — Lab Report</p>
                <p className="mt-0.5 text-xs text-muted">Due 27 Jul 2026 · PDF or DOCX</p>
                {submitted ? (
                  <div className="mt-3 flex items-center gap-2 rounded-lg bg-status-paid-bg p-2.5 text-sm font-medium text-status-paid">
                    <CheckCircle2 className="h-4 w-4" /> Submitted · lab_report_aarav.pdf
                  </div>
                ) : (
                  <Button className="mt-3" variant="outline" onClick={() => setSubmitted(true)}>
                    <Upload className="h-4 w-4" /> Upload submission
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Generic external coding course — NO named partner (spec §4.7) */}
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-soft text-accent">
                <Code2 className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-content">External Coding Course Integration</p>
                <p className="text-xs text-muted">Optional add-on module</p>
              </div>
              <Badge tone="neutral">Available</Badge>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Practice quiz */}
      <div className="mt-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">Practice Quiz</h3>
        <Quiz />
      </div>
    </Page>
  )
}
