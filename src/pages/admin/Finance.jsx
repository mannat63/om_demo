import { useMemo } from 'react'
import { Wallet, TrendingUp, AlertCircle, PiggyBank, Send, FileDown, Phone } from 'lucide-react'
import { Page, PageHeader, StatCard } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table'
import { LateFeeCalculator } from '@/modules/finance/LateFeeCalculator'
import { DuesDashboard } from '@/modules/finance/DuesDashboard'
import { PaymentHistory } from '@/modules/finance/PaymentHistory'
import { useStore, getStudents, getFeeForStudent, getFeePolicy, getDefaulters } from '@/lib/dataStore'
import { calculateLateFee } from '@/lib/lateFeeCalculator'
import { useToast } from '@/components/ui/toast'
import { formatINR, daysBetween, today } from '@/lib/utils'

export function Finance() {
  const policy = getFeePolicy()
  const version = useStore((_, v) => v)
  const toast = useToast()

  const stats = useMemo(() => {
    const students = getStudents()
    let collected = 0
    let outstanding = 0
    let overdueCount = 0
    let totalDue = 0
    students.forEach((s) => {
      const f = getFeeForStudent(s.id)
      collected += f.amount_paid
      outstanding += f.amount_due - f.amount_paid
      totalDue += f.amount_due
      if (s.fee_status === 'overdue') overdueCount++
    })
    const rate = Math.round((collected / totalDue) * 100)
    return { collected, outstanding, overdueCount, rate }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version])

  // Fee reminder previews (overdue students) — spec §4.8
  const reminders = getStudents()
    .filter((s) => s.fee_status === 'overdue')
    .slice(0, 4)
    .map((s) => {
      const f = getFeeForStudent(s.id)
      const lateFee = calculateLateFee(f.due_date, today(), policy.baseLateFee, policy.perDayCharge)
      return { s, balance: f.amount_due - f.amount_paid, days: Math.max(0, daysBetween(f.due_date, today())), lateFee }
    })

  return (
    <Page>
      <PageHeader
        title="Finance"
        subtitle="Fee collection, dues tracking, late fees & receipts"
      />

      {/* KPIs */}
      <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={PiggyBank} tone="paid" label="Collected (session)" value={formatINR(stats.collected)} sub="Across all students" />
        <StatCard icon={AlertCircle} tone="overdue" label="Outstanding" value={formatINR(stats.outstanding)} sub={`${stats.overdueCount} students overdue`} />
        <StatCard icon={TrendingUp} tone="brand" label="Collection Rate" value={`${stats.rate}%`} sub="of total billed" />
        <StatCard icon={Wallet} tone="upcoming" label="Late Fee Policy" value={`₹${policy.perDayCharge}/day`} sub={`+ ₹${policy.baseLateFee} base`} />
      </div>

      {/* Late fee calculator — the interactive star */}
      <div className="mb-5">
        <LateFeeCalculator />
      </div>

      {/* Dues dashboard */}
      <div className="mb-5">
        <DuesDashboard />
      </div>

      {/* Reminders + History */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <Send className="h-4 w-4 text-accent" />
            <CardTitle>Fee Reminder Previews</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {reminders.map(({ s, balance, days, lateFee }) => (
              <div key={s.id} className="flex items-center gap-3 rounded-xl border border-line p-3">
                <Avatar name={s.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-content">{s.name}</p>
                  <p className="truncate text-xs text-muted">
                    Dear parent, {formatINR(balance + lateFee)} is overdue by {days} days (incl. ₹{lateFee} late fee). Kindly pay via the app.
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    toast.push({
                      variant: 'success',
                      title: 'Reminder queued',
                      message: `WhatsApp + SMS reminder to ${s.name}'s parent (demo — no real send).`,
                    })
                  }
                >
                  Send
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <PaymentHistory />
      </div>

      <DefaultersReport />
    </Page>
  )
}

function DefaultersReport() {
  const toast = useToast()
  const version = useStore((_, v) => v)
  const defaulters = useMemo(() => getDefaulters(), [version])
  const totalOutstanding = defaulters.reduce((a, d) => a + d.balance, 0)

  const exportCSV = () => {
    const rows = [
      ['Admission No', 'Name', 'Class', 'Batch', 'Balance', 'Due Date', 'Parent Phone'],
      ...defaulters.map((d) => [d.admission_no, d.name, d.class, d.batch, d.balance, d.due_date || '', d.phone || '']),
    ]
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `OM_defaulters_${today()}.csv`
    document.body.appendChild(a); a.click(); a.remove()
    URL.revokeObjectURL(url)
    toast.push({ variant: 'success', title: 'Report exported', message: `${defaulters.length} defaulters exported to CSV.` })
  }

  return (
    <Card className="mt-5">
      <CardHeader className="flex-row flex-wrap items-center gap-3">
        <AlertCircle className="h-4 w-4 text-status-overdue" />
        <CardTitle>Defaulters Report</CardTitle>
        <Badge tone="overdue">{formatINR(totalOutstanding)} outstanding</Badge>
        <Button variant="outline" size="sm" className="ml-auto" onClick={exportCSV} disabled={!defaulters.length}>
          <FileDown className="h-4 w-4" /> Export CSV
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <THead><TR><TH>Student</TH><TH>Adm. No.</TH><TH>Class</TH><TH>Due Date</TH><TH>Parent</TH><TH className="text-right">Balance</TH></TR></THead>
            <TBody>
              {defaulters.slice(0, 12).map((d) => (
                <TR key={d.id}>
                  <TD>
                    <div className="flex items-center gap-2">
                      <Avatar name={d.name} size="sm" />
                      <span className="font-medium text-content">{d.name}</span>
                    </div>
                  </TD>
                  <TD className="font-mono text-xs text-muted">{d.admission_no}</TD>
                  <TD className="text-muted">{d.class} · {d.batch}</TD>
                  <TD className="text-muted">{d.due_date || '—'}</TD>
                  <TD>
                    {d.phone
                      ? <a href={`tel:${d.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-1 text-accent"><Phone className="h-3 w-3" /> {d.phone}</a>
                      : <span className="text-muted">—</span>}
                  </TD>
                  <TD className="text-right font-semibold text-status-overdue tnum">{formatINR(d.balance)}</TD>
                </TR>
              ))}
              {defaulters.length === 0 && (
                <TR><TD colSpan={6} className="py-8 text-center text-muted">No fee defaulters — all clear! 🎉</TD></TR>
              )}
            </TBody>
          </Table>
        </div>
        {defaulters.length > 12 && (
          <p className="border-t border-line px-5 py-3 text-center text-xs text-muted">Showing top 12 of {defaulters.length}. Export CSV for the full list.</p>
        )}
      </CardContent>
    </Card>
  )
}
