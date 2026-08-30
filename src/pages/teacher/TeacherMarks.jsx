import { useState, useMemo, useRef } from 'react'
import * as XLSX from 'xlsx'
import {
  FileCheck2, Wand2, ArrowLeft, FileSpreadsheet, Download, Upload, CheckCircle2, XCircle, Send,
} from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input, Select } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { ReportCard } from '@/components/shared/ReportCard'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table'
import { DEMO_IDENTITY } from '@/context/DemoContext'
import { getTeacher, getStudents, saveMarks, sendAnnouncement } from '@/lib/dataStore'
import { useToast } from '@/components/ui/toast'

export function TeacherMarks() {
  const teacher = getTeacher(DEMO_IDENTITY.teacher)
  const toast = useToast()
  const [mode, setMode] = useState('manual') // manual | excel
  const [batch, setBatch] = useState(teacher.classes[0])
  const [exam, setExam] = useState('Term 2')
  const roster = useMemo(() => getStudents().filter((s) => s.batch === batch), [batch])

  const [marks, setMarks] = useState({})
  const getMark = (s) => marks[s.id] ?? Math.min(98, Math.max(45, Math.round(100 - s.risk_score * 0.5)))

  const [generated, setGenerated] = useState(false)
  const [preview, setPreview] = useState(null)

  // ── Excel import state ──
  const fileRef = useRef(null)
  const [rows, setRows] = useState(null) // parsed preview rows

  const publishAndShow = (entries) => {
    saveMarks(entries)
    sendAnnouncement({
      title: `${teacher.subject} ${exam} results published`,
      body: `${entries.length} report cards for ${batch} are now live. View them under Report Card.`,
      audience: 'All Parents', channels: ['Push', 'WhatsApp'], category: 'announcement', from: teacher.name,
    })
    setGenerated(true)
    setPreview(roster.find((s) => s.id === DEMO_IDENTITY.student)?.id || roster[0].id)
    toast.push({
      variant: 'success',
      title: `${entries.length} report cards generated`,
      message: `${teacher.subject} · ${exam} saved for ${batch} — parents notified.`,
    })
  }

  const generateManual = () => {
    publishAndShow(roster.map((s) => ({
      student_id: s.id, subject: teacher.subject, exam_name: exam,
      marks_obtained: Number(getMark(s)), max_marks: 100,
    })))
  }

  // ── Excel: template download ──
  const downloadTemplate = () => {
    const data = roster.map((s) => ({ Roll: s.roll, Name: s.name, Subject: teacher.subject, Exam: exam, Marks: '' }))
    const ws = XLSX.utils.json_to_sheet(data)
    ws['!cols'] = [{ wch: 6 }, { wch: 22 }, { wch: 16 }, { wch: 10 }, { wch: 8 }]
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Marks')
    XLSX.writeFile(wb, `OM_${batch}_${teacher.subject}_${exam}.xlsx`)
    toast.push({ variant: 'info', title: 'Template downloaded', message: `Fill the Marks column and upload it back.` })
  }

  // ── Excel: parse + validate on upload ──
  const onFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const buf = await file.arrayBuffer()
      const wb = XLSX.read(buf)
      const ws = wb.Sheets[wb.SheetNames[0]]
      const json = XLSX.utils.sheet_to_json(ws, { defval: '' })
      const parsed = json.map((r) => {
        const roll = r.Roll ?? r.roll
        const nameCell = String(r.Name ?? r.name ?? '')
        const raw = r.Marks ?? r.marks
        const student =
          roster.find((s) => String(s.roll) === String(roll)) ||
          roster.find((s) => s.name.toLowerCase() === nameCell.toLowerCase())
        const num = Number(raw)
        let error = null
        if (!student) error = 'No matching student'
        else if (raw === '' || raw == null) error = 'Blank'
        else if (!Number.isFinite(num)) error = 'Not a number'
        else if (num < 0 || num > 100) error = 'Out of 0–100'
        return { roll, name: student?.name || nameCell || '—', studentId: student?.id, marks: raw, valid: !error, error }
      })
      setRows(parsed)
      const ok = parsed.filter((p) => p.valid).length
      toast.push({ variant: ok ? 'success' : 'warning', title: `${file.name} parsed`, message: `${ok} valid · ${parsed.length - ok} need attention.` })
    } catch {
      toast.push({ variant: 'warning', title: 'Could not read file', message: 'Please upload a valid .xlsx from the template.' })
    } finally {
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  const commitExcel = () => {
    const entries = rows.filter((p) => p.valid).map((p) => ({
      student_id: p.studentId, subject: teacher.subject, exam_name: exam,
      marks_obtained: Number(p.marks), max_marks: 100,
    }))
    if (!entries.length) return
    publishAndShow(entries)
    setRows(null)
  }

  // ── Generated report-card view (shared by both paths) ──
  if (generated && preview) {
    return (
      <Page>
        <PageHeader
          title="Report Cards Generated"
          subtitle={`${roster.length} cards for ${batch} · ${exam} · parents notified`}
          actions={<Button variant="outline" onClick={() => setGenerated(false)}><ArrowLeft className="h-4 w-4" /> Back to entry</Button>}
        />
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted">Preview:</span>
          <Select value={preview} onChange={(e) => setPreview(e.target.value)} className="w-56">
            {roster.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </Select>
        </div>
        <ReportCard studentId={preview} />
      </Page>
    )
  }

  const validCount = rows?.filter((r) => r.valid).length || 0

  return (
    <Page>
      <PageHeader title="Marks Entry" subtitle="Type marks or import an Excel sheet — report cards generate automatically" />

      {/* Mode toggle */}
      <div className="mb-4 inline-flex gap-1 rounded-xl border border-line bg-surface p-1">
        {[['manual', 'Manual entry', Wand2], ['excel', 'Import from Excel', FileSpreadsheet]].map(([k, label, Icon]) => (
          <button key={k} onClick={() => setMode(k)}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all ${mode === k ? 'accent-gradient text-accent-fg shadow-glow' : 'text-muted hover:bg-surface-2'}`}>
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      <Card>
        <CardHeader className="flex-row flex-wrap items-center gap-3">
          <FileCheck2 className="h-4 w-4 text-accent" />
          <CardTitle>{teacher.subject} Marks</CardTitle>
          <div className="ml-auto flex items-center gap-2">
            <Select value={batch} onChange={(e) => { setBatch(e.target.value); setRows(null) }} className="w-28">
              {teacher.classes.map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
            <Select value={exam} onChange={(e) => setExam(e.target.value)} className="w-36">
              <option>Term 2</option><option>Mid-Term</option><option>Term 3</option><option>Final</option>
            </Select>
          </div>
        </CardHeader>

        <CardContent>
          {mode === 'manual' ? (
            <>
              <div className="grid gap-2 sm:grid-cols-2">
                {roster.map((s) => (
                  <div key={s.id} className="flex items-center gap-3 rounded-xl border border-line p-2.5">
                    <span className="w-6 text-center text-xs font-bold text-muted">{s.roll}</span>
                    <Avatar name={s.name} size="sm" />
                    <p className="flex-1 text-sm font-medium text-content">{s.name}</p>
                    <div className="flex items-center gap-1">
                      <Input type="number" min={0} max={100} value={getMark(s)}
                        onChange={(e) => setMarks((m) => ({ ...m, [s.id]: e.target.value }))}
                        className="h-9 w-20 text-center" />
                      <span className="text-xs text-muted">/100</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex justify-end">
                <Button size="lg" onClick={generateManual}><Wand2 className="h-4 w-4" /> Generate Report Cards</Button>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              {/* Step guide */}
              <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-surface-2/50 p-4">
                <div className="flex items-center gap-2 text-sm text-content">
                  <span className="grid h-6 w-6 place-items-center rounded-full accent-gradient text-xs font-bold text-accent-fg">1</span>
                  Download the template
                </div>
                <Button variant="outline" size="sm" onClick={downloadTemplate}><Download className="h-4 w-4" /> Template ({batch})</Button>
                <div className="hidden text-muted sm:block">→</div>
                <div className="flex items-center gap-2 text-sm text-content">
                  <span className="grid h-6 w-6 place-items-center rounded-full accent-gradient text-xs font-bold text-accent-fg">2</span>
                  Fill the Marks column
                </div>
                <div className="hidden text-muted sm:block">→</div>
                <div className="flex items-center gap-2 text-sm text-content">
                  <span className="grid h-6 w-6 place-items-center rounded-full accent-gradient text-xs font-bold text-accent-fg">3</span>
                  Upload it back
                </div>
                <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" onChange={onFile} className="hidden" />
                <Button size="sm" onClick={() => fileRef.current?.click()}><Upload className="h-4 w-4" /> Upload .xlsx</Button>
              </div>

              {/* Preview / validation */}
              {rows && (
                <>
                  <div className="flex items-center gap-3 text-sm">
                    <Badge tone="paid" className="gap-1"><CheckCircle2 className="h-3 w-3" /> {validCount} valid</Badge>
                    {rows.length - validCount > 0 && <Badge tone="overdue" className="gap-1"><XCircle className="h-3 w-3" /> {rows.length - validCount} need attention</Badge>}
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-line">
                    <Table>
                      <THead><TR><TH>Roll</TH><TH>Student</TH><TH className="text-center">Marks</TH><TH className="text-right">Status</TH></TR></THead>
                      <TBody>
                        {rows.map((r, i) => (
                          <TR key={i} className={!r.valid ? 'bg-status-overdue-bg/30' : ''}>
                            <TD className="tnum">{r.roll}</TD>
                            <TD className="text-content">{r.name}</TD>
                            <TD className="text-center tnum">{String(r.marks) || '—'}</TD>
                            <TD className="text-right">
                              {r.valid
                                ? <span className="inline-flex items-center gap-1 text-status-paid"><CheckCircle2 className="h-4 w-4" /> OK</span>
                                : <span className="inline-flex items-center gap-1 text-status-overdue"><XCircle className="h-4 w-4" /> {r.error}</span>}
                            </TD>
                          </TR>
                        ))}
                      </TBody>
                    </Table>
                  </div>
                  <div className="flex justify-end">
                    <Button size="lg" onClick={commitExcel} disabled={!validCount}>
                      <Send className="h-4 w-4" /> Commit {validCount} &amp; publish results
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </Page>
  )
}
