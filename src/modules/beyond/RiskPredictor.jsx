import { useMemo, useState } from 'react'
import { TrendingDown, AlertTriangle, Wallet, CalendarX, Activity, Bell } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { useStore, getStudents, getFeeForStudent, getFeePolicy } from '@/lib/dataStore'
import { useToast } from '@/components/ui/toast'
import { daysBetween, today } from '@/lib/utils'
import { cn } from '@/lib/utils'

function band(score) {
  if (score >= 60) return { key: 'High', tone: 'overdue' }
  if (score >= 35) return { key: 'Medium', tone: 'upcoming' }
  return { key: 'Low', tone: 'paid' }
}

// Derive human-readable risk factors from live data.
function factors(s) {
  const f = getFeeForStudent(s.id)
  const overdueDays = s.fee_status === 'overdue' ? Math.max(0, daysBetween(f.due_date, today())) : 0
  const out = []
  if (s.attendance_pct < 75) out.push({ icon: CalendarX, label: `Low attendance (${s.attendance_pct}%)`, weight: 'high' })
  else if (s.attendance_pct < 85) out.push({ icon: CalendarX, label: `Attendance ${s.attendance_pct}%`, weight: 'med' })
  if (overdueDays > 0) out.push({ icon: Wallet, label: `Fees overdue ${overdueDays}d`, weight: overdueDays > 20 ? 'high' : 'med' })
  if (s.risk_score >= 60) out.push({ icon: Activity, label: 'Declining performance trend', weight: 'high' })
  if (!out.length) out.push({ icon: Activity, label: 'Stable engagement', weight: 'low' })
  return out
}

function recommendation(s) {
  if (s.fee_status === 'overdue' && s.attendance_pct < 75) return 'Priority call + fee plan offer'
  if (s.fee_status === 'overdue') return 'Send fee reminder + counsellor note'
  if (s.attendance_pct < 75) return 'Schedule parent meeting'
  return 'Monitor'
}

export function RiskPredictor() {
  const version = useStore((_, v) => v)
  const toast = useToast()
  const [selected, setSelected] = useState(null)

  const { ranked, bands } = useMemo(() => {
    const ranked = [...getStudents()].sort((a, b) => b.risk_score - a.risk_score)
    const bands = { High: 0, Medium: 0, Low: 0 }
    ranked.forEach((s) => { bands[band(s.risk_score).key]++ })
    return { ranked, bands }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version])

  const top = ranked.slice(0, 8)

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {/* Summary */}
      <div className="space-y-5">
        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-status-overdue-bg text-status-overdue"><TrendingDown className="h-5 w-5" /></div>
            <div>
              <CardTitle>Default & Churn Risk</CardTitle>
              <p className="text-xs text-muted">Predictive model · {getStudents().length} students scored</p>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { key: 'High', tone: 'overdue', desc: 'Immediate action' },
              { key: 'Medium', tone: 'upcoming', desc: 'Watch closely' },
              { key: 'Low', tone: 'paid', desc: 'Healthy' },
            ].map((b) => {
              const total = getStudents().length
              const pct = Math.round((bands[b.key] / total) * 100)
              return (
                <div key={b.key}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 font-medium text-content">
                      <Badge tone={b.tone}>{b.key}</Badge> {b.desc}
                    </span>
                    <span className="font-semibold text-content">{bands[b.key]}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface-2">
                    <div className={cn('h-full rounded-full', b.tone === 'overdue' ? 'bg-status-overdue' : b.tone === 'upcoming' ? 'bg-status-upcoming' : 'bg-status-paid')} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>

        <Card className="border-accent bg-accent-soft/40">
          <CardContent className="p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-content"><AlertTriangle className="h-4 w-4 text-status-upcoming" /> Why this matters</p>
            <p className="mt-1.5 text-sm text-muted">
              Catching an at-risk family 30 days earlier is the difference between a renewed
              admission and a lost one. This screen turns your data into a retention worklist.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Ranked list */}
      <Card className="lg:col-span-2">
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Prioritised Watch List</CardTitle>
          <span className="text-xs text-muted">ranked by predicted risk</span>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {top.map((s) => {
            const b = band(s.risk_score)
            const fs = factors(s)
            return (
              <div key={s.id} className="rounded-xl border border-line p-3 transition-colors hover:border-line">
                <div className="flex items-center gap-3">
                  <Avatar name={s.name} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-content">{s.name}</p>
                    <p className="text-xs text-muted">{s.class} · {s.batch}</p>
                  </div>
                  {/* Risk meter */}
                  <div className="hidden w-32 sm:block">
                    <div className="mb-1 flex justify-between text-[11px] text-muted">
                      <span>Risk</span><span className="font-semibold text-muted">{s.risk_score}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                      <div className={cn('h-full rounded-full', b.tone === 'overdue' ? 'bg-status-overdue' : b.tone === 'upcoming' ? 'bg-status-upcoming' : 'bg-status-paid')} style={{ width: `${s.risk_score}%` }} />
                    </div>
                  </div>
                  <Badge tone={b.tone}>{b.key}</Badge>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-1.5 pl-11">
                  {fs.map((f, i) => {
                    const Icon = f.icon
                    return (
                      <span key={i} className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px]', f.weight === 'high' ? 'bg-status-overdue-bg text-status-overdue' : f.weight === 'med' ? 'bg-status-upcoming-bg text-status-upcoming' : 'bg-surface-2 text-muted')}>
                        <Icon className="h-3 w-3" /> {f.label}
                      </span>
                    )
                  })}
                  <span className="ml-auto text-[11px] text-muted">→ {recommendation(s)}</span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toast.push({ variant: 'success', title: 'Added to worklist', message: `${s.name}: "${recommendation(s)}" assigned to the front office.` })}
                  >
                    <Bell className="h-3 w-3" /> Act
                  </Button>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
