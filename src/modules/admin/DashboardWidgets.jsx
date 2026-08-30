import { Fragment, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Users, Wallet, ListChecks, Bus, GraduationCap, BookOpen, ArrowRight, ArrowUpRight,
  Brain, TriangleAlert, TrendingDown, Sparkles, Send, Megaphone, CalendarPlus,
  FileText, CalendarCheck, Siren, Cake, Activity, ChevronDown,
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { CountUp } from '@/components/shared/CountUp'
import { useToast } from '@/components/ui/toast'
import { useStore, raiseEmergency, sendAnnouncement } from '@/lib/dataStore'
import { formatINR } from '@/lib/utils'
import { cn } from '@/lib/utils'

// ── 1. ACTION CARDS ─────────────────────────────────────────────────────────
export function ActionCards({ a }) {
  const navigate = useNavigate()
  const toast = useToast()
  const present = Math.round((a.totalStudents * a.avgAttendance) / 100)

  const cards = [
    {
      border: 'border-l-status-paid', label: 'Students Present Today',
      value: present, suffix: `/${a.totalStudents}`, trend: { up: true, text: '12 vs yesterday' },
      action: 'View Absentees', onClick: () => navigate('/admin/students'),
    },
    {
      border: 'border-l-accent', label: 'Fee Collected — This Month',
      value: a.thisMonthTotal, currency: true, sub: `${formatINR(a.outstanding)} pending`,
      trend: { up: true, text: '18% vs last month' },
      action: 'Send Reminders', variant: 'gold',
      onClick: () => toast.push({ variant: 'success', title: 'Reminders queued', message: 'Fee reminders sent to all pending parents (demo).' }),
    },
    {
      border: 'border-l-status-upcoming', label: 'Pending Homework',
      value: a.pendingHomeworkCount, suffix: ' students', sub: "haven't submitted",
      action: 'Notify Parents',
      onClick: () => toast.push({ variant: 'warning', title: 'Parents notified', message: `${a.pendingHomeworkCount} homework reminders sent via app + WhatsApp (demo).` }),
    },
    {
      border: 'border-l-accent', label: 'Transport — Fleet',
      value: a.busRoutesCount, suffix: `/${a.busRoutesCount} routes running`,
      action: 'View Routes', onClick: () => navigate('/admin/transport'),
    },
    {
      border: 'border-l-accent', label: 'Teacher Attendance',
      value: a.presentTeachersCount, suffix: `/${a.totalTeachers} present`,
      action: 'View Details', onClick: () => navigate('/admin/staff'),
    },
    {
      border: 'border-l-status-upcoming', label: 'Library Overdue',
      value: a.overdueLibraryBooksCount, suffix: ' books', sub: 'Fine due ₹1,840',
      action: 'Send Due Reminders', onClick: () => navigate('/admin/library'),
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((c) => (
        <Card
          key={c.label}
          className={cn(
            'border-l-4 p-5 transition-all hover:-translate-y-0.5 hover:shadow-card-hover',
            c.border,
            c.delayed && 'animate-pulse-border',
          )}
        >
          <p className="text-[13px] font-medium text-muted">{c.label}</p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-content tnum">
            {c.currency ? <CountUp value={c.value} format={(n) => formatINR(n)} /> : <CountUp value={c.value} />}
            {c.suffix && <span className="text-base font-semibold text-muted">{c.suffix}</span>}
          </p>
          {c.sub && <p className="mt-0.5 text-xs text-muted">{c.sub}</p>}
          {c.trend && (
            <p className={cn('mt-1 text-xs font-medium', c.trend.up ? 'text-status-paid' : 'text-status-overdue')}>
              {c.trend.up ? '▲' : '▼'} {c.trend.text}
            </p>
          )}
          {c.delayed && (
            <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-status-overdue">
              <span className="h-1.5 w-1.5 rounded-full bg-status-overdue animate-pulse" /> {c.delayed}
            </p>
          )}
          <Button size="sm" variant={c.variant || 'outline'} className="mt-3" onClick={c.onClick}>
            {c.action} <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Card>
      ))}
    </div>
  )
}

// ── 2. ARIA SMART INSIGHTS ───────────────────────────────────────────────────
export function SmartInsights({ a }) {
  const navigate = useNavigate()
  const tones = {
    danger: { ring: 'border-status-overdue/30 bg-status-overdue-bg/40', icon: TriangleAlert, iconCls: 'text-status-overdue' },
    warning: { ring: 'border-status-upcoming/30 bg-status-upcoming-bg/40', icon: TrendingDown, iconCls: 'text-status-upcoming' },
    success: { ring: 'border-status-paid/30 bg-status-paid-bg/40', icon: Sparkles, iconCls: 'text-status-paid' },
  }
  const insights = [
    { tone: 'danger', text: `${a.belowThreshold.length} students have attendance below 75% — risk of board-exam ineligibility. Recommended: parent meeting this week.`, action: 'View Students', to: '/admin/students' },
    { tone: 'warning', text: `Fee collection rate dropped 8% this week. Top defaulters concentrated in Class 8-B (₹42,000 pending).`, action: 'Take Action', to: '/admin/finance' },
    { tone: 'success', text: `Class ${a.bestBatch?.batch || '10-A'} is the best-performing batch this semester (avg ${a.bestBatch?.avg || 92}%), up +12% vs last exam.`, action: 'View Report', to: '/admin/beyond' },
  ].slice(0, 2)
  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="flex-row items-center gap-2.5">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-accent shadow-glow">
          <Brain className="h-5 w-5" />
        </div>
        <div>
          <CardTitle className="flex items-center gap-2">ARIA
            <Badge tone="brand" className="gap-1"><Sparkles className="h-3 w-3" /> AI</Badge>
          </CardTitle>
          <p className="text-xs text-muted">School Intelligence</p>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-2.5">
        {insights.map((ins, i) => {
          const t = tones[ins.tone]
          const Icon = t.icon
          return (
            <div key={i} className={cn('animate-fade-in rounded-xl border p-3', t.ring)} style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="flex gap-2.5">
                <Icon className={cn('mt-0.5 h-4 w-4 shrink-0', t.iconCls)} />
                <p className="text-[13px] leading-snug text-content">{ins.text}</p>
              </div>
              <button onClick={() => navigate(ins.to)} className={cn('mt-2 inline-flex items-center gap-1 text-xs font-semibold', t.iconCls)}>
                {ins.action} <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          )
        })}
        {/* Ask ARIA */}
        <button
          onClick={() => navigate('/admin/beyond')}
          className="mt-auto flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-3 py-2.5 text-left text-sm text-muted transition-colors hover:border-accent hover:text-content"
        >
          <span className="flex-1">Ask ARIA anything about your school…</span>
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent text-accent-fg"><Send className="h-3.5 w-3.5" /></span>
        </button>
      </CardContent>
    </Card>
  )
}

// ── 3. QUICK ACTIONS ─────────────────────────────────────────────────────────
export function QuickActions({ a }) {
  const toast = useToast()
  const [showBdays, setShowBdays] = useState(false)
  const actions = [
    { icon: Megaphone, label: 'Send School Circular', onClick: () => { sendAnnouncement({ title: 'New Circular', body: 'A new circular has been published. Please check the Circulars section.', audience: 'Everyone' }); toast.push({ variant: 'success', title: 'Circular sent', message: 'Broadcast live to all parents, students & staff.' }) } },
    { icon: CalendarPlus, label: 'Book Parent Meeting', onClick: () => toast.push({ variant: 'info', title: 'PTM scheduler', message: 'Parent-meeting slots opened for booking (demo).' }) },
    { icon: FileText, label: 'Generate Report Cards', onClick: () => toast.push({ variant: 'success', title: 'Report cards', message: 'Generating report cards for all classes (demo).' }) },
    { icon: CalendarCheck, label: 'Mark Holiday', onClick: () => toast.push({ variant: 'info', title: 'Holiday marked', message: 'Holiday added to the academic calendar (demo).' }) },
    { icon: Siren, label: 'Emergency Alert', danger: true, onClick: () => { raiseEmergency({ title: 'Emergency Drill', body: 'Please follow staff instructions. This is a scheduled safety drill.' }); toast.push({ variant: 'warning', title: 'Emergency broadcast', message: 'Red alert now live across all panels.' }) } },
  ]
  return (
    <Card className="flex h-full flex-col">
      <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
      <CardContent className="flex flex-1 flex-col gap-2">
        {actions.map((act) => {
          const Icon = act.icon
          return (
            <button
              key={act.label}
              onClick={act.onClick}
              className={cn(
                'flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition-colors',
                act.danger
                  ? 'border-status-overdue/30 bg-status-overdue-bg/30 text-status-overdue hover:bg-status-overdue-bg/60'
                  : 'border-line text-content hover:border-accent hover:bg-accent-soft/50',
              )}
            >
              <Icon className={cn('h-4 w-4', act.danger ? 'text-status-overdue' : 'text-accent')} />
              {act.label}
            </button>
          )
        })}
        {/* Birthdays */}
        <button
          onClick={() => setShowBdays((s) => !s)}
          className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5 text-left text-sm font-medium text-content transition-colors hover:border-accent hover:bg-accent-soft/50"
        >
          <Cake className="h-4 w-4 text-accent" />
          Today's Birthdays
          <Badge tone="brand" className="ml-auto">{a.birthdays.length}</Badge>
        </button>
        {showBdays && (
          <div className="animate-fade-in rounded-xl bg-surface-2 p-2 text-sm">
            {a.birthdays.map((b) => (
              <div key={b.name} className="flex items-center gap-2 px-1 py-1">
                <Cake className="h-3.5 w-3.5 text-accent" />
                <span className="text-content">{b.name}</span>
                <span className="ml-auto text-xs text-muted">{b.class}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// ── 4. CLASS PERFORMANCE HEATMAP ─────────────────────────────────────────────
function heatTone(pct) {
  if (pct >= 85) return 'bg-status-paid-bg text-status-paid'
  if (pct >= 70) return 'bg-status-upcoming-bg text-status-upcoming'
  return 'bg-status-overdue-bg text-status-overdue'
}

export function ClassHeatmap({ a }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(null)
  return (
    <Card>
      <CardHeader><CardTitle>Class Performance Overview</CardTitle></CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-muted">
                <th className="px-4 py-2.5 font-semibold">Class</th>
                <th className="px-3 py-2.5 text-center font-semibold">Attendance</th>
                <th className="px-3 py-2.5 text-center font-semibold">Avg Score</th>
                <th className="px-3 py-2.5 text-center font-semibold">Fee Paid</th>
                <th className="px-4 py-2.5 text-right font-semibold">Pending</th>
                <th className="w-8" />
              </tr>
            </thead>
            <tbody>
              {a.classHeatmap.map((c) => (
                <Fragment key={c.batch}>
                  <tr
                    onClick={() => setOpen(open === c.batch ? null : c.batch)}
                    className="cursor-pointer border-t border-line/70 hover:bg-surface-2/60"
                  >
                    <td className="px-4 py-2.5 font-medium text-content">{c.batch}</td>
                    <td className="px-3 py-2.5 text-center">
                      <span className={cn('inline-block min-w-14 rounded-md px-2 py-0.5 font-semibold', heatTone(c.attendance))}>{c.attendance}%</span>
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      <span className={cn('inline-block min-w-14 rounded-md px-2 py-0.5 font-semibold', heatTone(c.avgScore))}>{c.avgScore}%</span>
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      <span className={cn('inline-block min-w-14 rounded-md px-2 py-0.5 font-semibold', heatTone(c.feePaidPct))}>{c.feePaidPct}%</span>
                    </td>
                    <td className="px-4 py-2.5 text-right text-muted tnum">{formatINR(c.pending)}</td>
                    <td className="pr-3 text-muted">
                      <ChevronDown className={cn('h-4 w-4 transition-transform', open === c.batch && 'rotate-180')} />
                    </td>
                  </tr>
                  {open === c.batch && (
                    <tr className="border-t border-line/70 bg-surface-2/40">
                      <td colSpan={6} className="px-4 py-3">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Top at-risk students · {c.batch}</p>
                        <div className="flex flex-wrap gap-2">
                          {c.atRiskStudents.map((s) => (
                            <button
                              key={s.id}
                              onClick={() => navigate(`/admin/students/${s.id}`)}
                              className="flex items-center gap-2 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-left hover:border-accent"
                            >
                              <Avatar name={s.name} size="sm" />
                              <span>
                                <span className="block text-[13px] font-medium text-content">{s.name}</span>
                                <span className="block text-[11px] text-muted">{s.attendance_pct}% · risk {s.risk_score}</span>
                              </span>
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

// ── 5. LIVE ACTIVITY FEED ────────────────────────────────────────────────────
const FEED_DOT = { paid: 'bg-status-paid', upcoming: 'bg-status-upcoming', overdue: 'bg-status-overdue', brand: 'bg-accent' }

export function ActivityFeedPanel() {
  const feed = useStore((db) => db.notifications)
  const scroller = useRef(null)

  // Gentle auto-scroll every 3s, looping back to top.
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const t = setInterval(() => {
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 4) el.scrollTo({ top: 0, behavior: 'smooth' })
      else el.scrollBy({ top: 44, behavior: 'smooth' })
    }, 3000)
    return () => clearInterval(t)
  }, [])

  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="flex-row items-center gap-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-paid opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-status-paid" />
        </span>
        <CardTitle>Live Activity</CardTitle>
        <Activity className="ml-auto h-4 w-4 text-muted" />
      </CardHeader>
      <CardContent>
        <div ref={scroller} className="max-h-72 space-y-1 overflow-y-auto pr-1">
          {feed.map((e) => (
            <div key={e.id} className="flex items-start gap-3 rounded-lg px-2 py-2 hover:bg-surface-2/60">
              <span className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', FEED_DOT[e.tone] || 'bg-accent')} />
              <p className="flex-1 text-[13px] text-content">{e.text}</p>
              <span className="shrink-0 text-[11px] text-muted">{e.at}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
