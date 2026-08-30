import { useMemo, useState } from 'react'
import { ArrowUpDown, Bus, Wallet } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { OverdueBadge } from '@/components/shared/OverdueBadge'
import { PaymentModal } from './PaymentModal'
import { useStore, getStudents, getFeeForStudent, getFeePolicy } from '@/lib/dataStore'
import { calculateLateFee } from '@/lib/lateFeeCalculator'
import { formatINR, daysBetween, today, prettyDate } from '@/lib/utils'

// Students who also have a transport fee (spec §4.5: fold transport fee here as
// a category rather than a duplicate module).
const TRANSPORT_STUDENTS = new Set(['s3', 's6', 's10', 's15', 's20'])

function InstallmentBar({ installments }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {installments.map((inst, i) => (
          <div
            key={i}
            title={`${inst.label}: ${inst.paid ? 'Paid' : 'Pending'}`}
            className={`h-2 w-7 rounded-full ${inst.paid ? 'bg-status-paid' : 'bg-surface-2'}`}
          />
        ))}
      </div>
      <span className="text-xs text-muted">
        {installments.filter((i) => i.paid).length}/{installments.length}
      </span>
    </div>
  )
}

export function DuesDashboard() {
  const policy = getFeePolicy()
  const version = useStore((_, v) => v)
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('balance') // balance | daysOverdue
  const [pay, setPay] = useState(null) // { student, amount, lateFee }

  const rows = useMemo(() => {
    const now = today()
    return getStudents()
      .map((s) => {
        const fee = getFeeForStudent(s.id)
        const balance = fee.amount_due - fee.amount_paid
        const overdueDays = fee.status === 'overdue' ? Math.max(0, daysBetween(fee.due_date, now)) : 0
        const lateFee =
          fee.status === 'overdue'
            ? calculateLateFee(fee.due_date, now, policy.baseLateFee, policy.perDayCharge)
            : 0
        return { s, fee, balance, overdueDays, lateFee }
      })
      .filter((r) => (filter === 'all' ? true : r.s.fee_status === filter))
      .sort((a, b) => (sort === 'balance' ? b.balance - a.balance : b.overdueDays - a.overdueDays))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, sort, version])

  const FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'overdue', label: 'Overdue' },
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'paid', label: 'Paid' },
  ]

  return (
    <Card>
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Wallet className="h-4 w-4 text-accent" />
          <CardTitle>Dues Dashboard</CardTitle>
          <span className="text-xs text-muted">incl. tuition &amp; transport</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-surface-2 p-0.5">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium ${filter === f.key ? 'bg-surface text-accent shadow-sm' : 'text-muted'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSort(sort === 'balance' ? 'daysOverdue' : 'balance')}
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            {sort === 'balance' ? 'Balance' : 'Days overdue'}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <THead>
            <TR>
              <TH>Student</TH>
              <TH>Balance</TH>
              <TH>Installments</TH>
              <TH>Due Date</TH>
              <TH>Overdue</TH>
              <TH>Status</TH>
              <TH className="text-right">Action</TH>
            </TR>
          </THead>
          <TBody>
            {rows.map(({ s, fee, balance, overdueDays, lateFee }) => (
              <TR key={s.id}>
                <TD>
                  <div className="flex items-center gap-3">
                    <Avatar name={s.name} size="sm" />
                    <div>
                      <p className="font-medium text-content">{s.name}</p>
                      <p className="flex items-center gap-1 text-xs text-muted">
                        {s.class} · {s.batch}
                        {TRANSPORT_STUDENTS.has(s.id) && (
                          <Badge tone="neutral" className="ml-1 gap-0.5 py-0">
                            <Bus className="h-3 w-3" /> Transport
                          </Badge>
                        )}
                      </p>
                    </div>
                  </div>
                </TD>
                <TD>
                  <span className="font-semibold text-content tabular-nums">{formatINR(balance)}</span>
                  {lateFee > 0 && (
                    <span className="ml-1 text-xs text-status-overdue">+{formatINR(lateFee)} late</span>
                  )}
                </TD>
                <TD><InstallmentBar installments={fee.installments} /></TD>
                <TD className="text-muted">{prettyDate(fee.due_date)}</TD>
                <TD>
                  {overdueDays > 0 ? (
                    <span className="font-semibold text-status-overdue">{overdueDays} days</span>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </TD>
                <TD><OverdueBadge status={s.fee_status} daysOverdue={overdueDays} /></TD>
                <TD className="text-right">
                  {balance > 0 ? (
                    <Button size="sm" onClick={() => setPay({ student: s, amount: balance, lateFee })}>
                      Collect
                    </Button>
                  ) : (
                    <Badge tone="paid">Cleared</Badge>
                  )}
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </CardContent>

      {pay && (
        <PaymentModal
          open={!!pay}
          onClose={() => setPay(null)}
          student={pay.student}
          amount={pay.amount}
          lateFee={pay.lateFee}
        />
      )}
    </Card>
  )
}
