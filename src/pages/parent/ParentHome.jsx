import { Link } from 'react-router-dom'
import {
  CalendarCheck, Wallet, ListChecks, CalendarClock, Bell, ArrowRight, AlertCircle,
  CalendarCheck as CalIcon, Calculator, FlaskConical, BookOpen, Trophy, Crown,
} from 'lucide-react'
import { Page, PageHeader, StatCard } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { OverdueBadge } from '@/components/shared/OverdueBadge'
import { InsightsPanel } from '@/components/shared/InsightsPanel'
import { ChildSwitcher, useActiveChild } from '@/modules/parent/ChildSwitcher'
import { useToast } from '@/components/ui/toast'
import { useStore, getFeeForStudent, getHomework, getCirculars, getBadges, getTodayAttendance } from '@/lib/dataStore'
import { formatINR, prettyDate } from '@/lib/utils'

const BADGE_ICONS = { CalendarCheck: CalIcon, Calculator, FlaskConical, BookOpen, Trophy, Crown }

export function ParentHome() {
  const version = useStore((_, v) => v)
  const child = useActiveChild()
  const toast = useToast()
  const fee = getFeeForStudent(child.id)
  const todayStatus = getTodayAttendance(child.id)
  const homework = getHomework(child.batch).slice(0, 3)
  const circulars = getCirculars().slice(0, 3)
  const badges = getBadges()
  const balance = fee.amount_due - fee.amount_paid

  const pushAttendance = () => {
    toast.push({
      variant: 'success',
      app: 'OM Public School',
      title: `${child.name.split(' ')[0]} marked Present ✓`,
      message: `Attendance recorded for ${prettyDate(new Date().toISOString().slice(0, 10))} at 8:32 AM.`,
    })
  }

  return (
    <Page>
      <PageHeader
        title={`Welcome, ${child.name.split(' ')[0]}'s parent`}
        subtitle="Everything about your child, in one place"
        actions={
          <div className="flex items-center gap-2">
            {todayStatus && (
              <Badge tone={todayStatus === 'present' ? 'paid' : 'overdue'}>
                Today: {todayStatus === 'present' ? 'Present' : 'Absent'}
              </Badge>
            )}
            <Button variant="outline" onClick={pushAttendance}>
              <Bell className="h-4 w-4" /> Simulate attendance alert
            </Button>
          </div>
        }
      />

      <ChildSwitcher />

      <InsightsPanel view="parent" ctx={{ studentId: child.id }} />

      {/* Fee reminder banner */}
      {balance > 0 && (
        <div className="mb-5 flex flex-wrap items-center gap-3 rounded-xl border border-status-upcoming/30 bg-status-upcoming-bg/50 p-4">
          <AlertCircle className="h-5 w-5 text-status-upcoming" />
          <p className="flex-1 text-sm text-content">
            <span className="font-semibold">{formatINR(balance)}</span> is {child.fee_status === 'overdue' ? 'overdue' : 'due soon'} for {child.name.split(' ')[0]}
            {' '}(due {prettyDate(fee.due_date)}).
          </p>
          <Link to="/parent/fees">
            <Button size="sm">Pay now <ArrowRight className="h-3.5 w-3.5" /></Button>
          </Link>
        </div>
      )}

      {/* KPI tiles */}
      <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={CalendarCheck} tone="paid" label="Attendance" value={`${child.attendance_pct}%`} sub="This term" />
        <StatCard icon={Wallet} tone={child.fee_status === 'paid' ? 'paid' : child.fee_status === 'overdue' ? 'overdue' : 'upcoming'} label="Fee Status" value={child.fee_status === 'paid' ? 'Cleared' : formatINR(balance)} sub={child.fee_status === 'paid' ? 'All paid' : 'Balance due'} />
        <StatCard icon={ListChecks} tone="brand" label="Homework Due" value={homework.length} sub="This week" />
        <StatCard icon={CalendarClock} tone="upcoming" label="Next PTM" value="2 Aug" sub="Book a slot" />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Homework */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Homework &amp; Classwork</CardTitle>
            <Link to="/parent/homework" className="text-xs font-medium text-accent hover:underline">View all →</Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {homework.map((h) => (
              <div key={h.id} className="flex items-start gap-3 rounded-xl border border-line p-3">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-xs font-bold text-accent">
                  {h.subject.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-content">{h.title}</p>
                  <p className="text-xs text-muted">{h.subject} · due {prettyDate(h.due_date)}</p>
                </div>
                <Badge tone="upcoming">Due</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader><CardTitle>Achievements</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3">
              {badges.map((b) => {
                const Icon = BADGE_ICONS[b.icon] || Trophy
                return (
                  <div key={b.id} className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center ${b.earned ? 'border-brand-100 bg-accent-soft/60' : 'border-line opacity-50'}`}>
                    <div className={`grid h-10 w-10 place-items-center rounded-full ${b.earned ? 'bg-accent text-accent-fg' : 'bg-surface-2 text-muted'}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-medium leading-tight text-muted">{b.name}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Circulars */}
      <Card className="mt-5">
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Latest Circulars</CardTitle>
          <Link to="/parent/circulars" className="text-xs font-medium text-accent hover:underline">All notices →</Link>
        </CardHeader>
        <CardContent className="space-y-2">
          {circulars.map((c) => (
            <div key={c.id} className="flex items-center gap-3 rounded-lg p-2 hover:bg-surface-2">
              <div className="h-2 w-2 rounded-full bg-accent" />
              <p className="flex-1 text-sm font-medium text-content">{c.title}</p>
              <span className="text-xs text-muted">{prettyDate(c.date)}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </Page>
  )
}
