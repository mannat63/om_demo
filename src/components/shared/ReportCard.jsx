import { useMemo } from 'react'
import { Trophy, TrendingUp, TrendingDown, Users, Target } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { PerformanceChart } from '@/components/charts/Charts'
import {
  useStore, getMarksForStudent, getStudent, getInstitute, getClassRank, overallForStudent,
} from '@/lib/dataStore'

function grade(pct) {
  if (pct >= 90) return { g: 'A+', tone: 'paid' }
  if (pct >= 80) return { g: 'A', tone: 'paid' }
  if (pct >= 70) return { g: 'B+', tone: 'brand' }
  if (pct >= 60) return { g: 'B', tone: 'upcoming' }
  if (pct >= 50) return { g: 'C', tone: 'upcoming' }
  return { g: 'D', tone: 'overdue' }
}

function Stat({ icon: Icon, label, value, sub, tone = 'brand' }) {
  const chip = {
    brand: 'text-accent bg-accent-soft', paid: 'text-status-paid bg-status-paid-bg',
    upcoming: 'text-status-upcoming bg-status-upcoming-bg', overdue: 'text-status-overdue bg-status-overdue-bg',
  }
  return (
    <div className="rounded-xl border border-line bg-surface-2/50 p-3">
      <div className="flex items-center gap-2">
        <span className={`grid h-7 w-7 place-items-center rounded-lg ${chip[tone]}`}><Icon className="h-3.5 w-3.5" /></span>
        <p className="text-[11px] font-medium text-muted">{label}</p>
      </div>
      <p className="mt-2 font-display text-xl font-bold text-content tnum">{value}</p>
      {sub && <p className="text-[11px] text-muted">{sub}</p>}
    </div>
  )
}

/**
 * ReportCard — SHARED: Parent report, Student results, Teacher report-card
 * generation all render this. Pivots a student's marks into a subject-wise
 * chart + table with grades.
 */
export function ReportCard({ studentId, showHeader = true }) {
  const version = useStore((_, v) => v)
  const inst = getInstitute()
  const student = getStudent(studentId)

  const { rows, exams, overall } = useMemo(() => {
    const marks = getMarksForStudent(studentId)
    const examSet = [...new Set(marks.map((m) => m.exam_name))]
    const subjects = [...new Set(marks.map((m) => m.subject))]
    const rows = subjects.map((subject) => {
      const row = { subject }
      examSet.forEach((ex) => {
        const m = marks.find((x) => x.subject === subject && x.exam_name === ex)
        row[ex] = m ? Math.round((m.marks_obtained / m.max_marks) * 100) : null
      })
      return row
    })
    const latest = examSet[examSet.length - 1]
    const vals = rows.map((r) => r[latest]).filter((v) => v != null)
    const overall = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0
    return { rows, exams: examSet, overall }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [studentId, version])

  // Rank / percentile / class-average — works even without a real marks row
  // (falls back to a stable synthetic), so it's meaningful for any student.
  const latestExam = exams[exams.length - 1]
  const rankInfo = getClassRank(studentId, rows.length ? latestExam : undefined)
  const myOverall = rows.length ? overall : overallForStudent(studentId)
  const g = grade(myOverall)
  const vsAvg = rankInfo ? myOverall - rankInfo.classAvg : 0

  const analyticsStrip = rankInfo && (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Stat icon={Target} label="Overall" value={`${myOverall}%`} sub={`Grade ${g.g}`} tone={g.tone} />
      <Stat icon={Trophy} label="Class Rank" value={`#${rankInfo.rank}`} sub={`of ${rankInfo.total}`} tone="brand" />
      <Stat icon={Users} label="Class Average" value={`${rankInfo.classAvg}%`}
        sub={`You ${vsAvg >= 0 ? '+' : ''}${vsAvg}%`} tone={vsAvg >= 0 ? 'paid' : 'overdue'} />
      <Stat icon={vsAvg >= 0 ? TrendingUp : TrendingDown} label="Percentile" value={`${rankInfo.percentile}th`}
        sub={rankInfo.percentile >= 75 ? 'Top quartile' : 'Keep pushing'} tone={rankInfo.percentile >= 50 ? 'paid' : 'upcoming'} />
    </div>
  )

  if (!rows.length) {
    return (
      <Card>
        <CardContent className="space-y-4 py-5">
          {analyticsStrip}
          <p className="rounded-xl border border-dashed border-line py-8 text-center text-sm text-muted">
            Exam marks for {student?.name} will appear here as soon as a teacher enters them.
          </p>
        </CardContent>
      </Card>
    )
  }

  const series = exams.map((e) => ({ key: e, label: e }))

  return (
    <Card>
      {showHeader && (
        <CardHeader className="flex-row items-center gap-3 border-b border-line">
          <Avatar name={student.name} size="lg" />
          <div className="flex-1">
            <CardTitle>{student.name}</CardTitle>
            <p className="text-sm text-muted">{student.class} · {student.batch} · {inst.name}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted">Overall ({exams[exams.length - 1]})</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-content">{overall}%</span>
              <Badge tone={g.tone}>Grade {g.g}</Badge>
            </div>
          </div>
        </CardHeader>
      )}
      <CardContent className="space-y-5 pt-5">
        {analyticsStrip}
        <PerformanceChart data={rows} series={series} />
        <Table>
          <THead>
            <TR>
              <TH>Subject</TH>
              {exams.map((e) => <TH key={e} className="text-center">{e}</TH>)}
              <TH className="text-center">Grade</TH>
            </TR>
          </THead>
          <TBody>
            {rows.map((r) => {
              const latest = r[exams[exams.length - 1]]
              const gg = grade(latest ?? 0)
              return (
                <TR key={r.subject}>
                  <TD className="font-medium text-content">{r.subject}</TD>
                  {exams.map((e) => (
                    <TD key={e} className="text-center tabular-nums">{r[e] != null ? `${r[e]}%` : '—'}</TD>
                  ))}
                  <TD className="text-center"><Badge tone={gg.tone}>{gg.g}</Badge></TD>
                </TR>
              )
            })}
          </TBody>
        </Table>
      </CardContent>
    </Card>
  )
}
