import { useMemo, useState } from 'react'
import { Calculator, CalendarClock, Zap } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input, Label, Select } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { lateFeeBreakdown } from '@/lib/lateFeeCalculator'
import { getStudents, getFeeForStudent, getFeePolicy } from '@/lib/dataStore'
import { formatINR, prettyDate, today } from '@/lib/utils'

/**
 * LateFeeCalculator — REAL, live-recomputing (spec §4.8).
 * Pick an overdue student, then change the payment date (or use the quick
 * "+N days late" chips) and watch the penalty recompute instantly.
 */
export function LateFeeCalculator() {
  const policy = getFeePolicy()
  // Default to a student who is genuinely overdue for an impactful demo.
  const overdue = getStudents().filter((s) => s.fee_status === 'overdue')
  const [studentId, setStudentId] = useState(overdue[0]?.id || getStudents()[0].id)
  const fee = getFeeForStudent(studentId)
  const dueDate = fee?.due_date || today()

  const [paymentDate, setPaymentDate] = useState(today())

  const bump = (days) => {
    const d = new Date(dueDate + 'T00:00:00')
    d.setDate(d.getDate() + days)
    setPaymentDate(d.toISOString().slice(0, 10))
  }

  const bd = useMemo(
    () => lateFeeBreakdown(dueDate, paymentDate, policy.baseLateFee, policy.perDayCharge),
    [dueDate, paymentDate, policy],
  )

  return (
    <Card>
      <CardHeader className="flex-row items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-accent">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <CardTitle>Late Fee Calculator</CardTitle>
          <p className="text-xs text-muted">
            Live — ₹{policy.baseLateFee} base + ₹{policy.perDayCharge}/day after due date
          </p>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Inputs */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label>Student</Label>
              <Select value={studentId} onChange={(e) => setStudentId(e.target.value)}>
                {getStudents().map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — {s.batch} ({s.fee_status})
                  </option>
                ))}
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Due Date</Label>
                <Input value={prettyDate(dueDate)} readOnly className="bg-surface-2" />
              </div>
              <div className="space-y-1.5">
                <Label>Payment Date</Label>
                <Input
                  type="date"
                  value={paymentDate}
                  onChange={(e) => setPaymentDate(e.target.value)}
                />
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-medium text-muted">Quick scenarios</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" onClick={() => setPaymentDate(dueDate)}>
                  On time
                </Button>
                {[5, 10, 15, 30].map((d) => (
                  <Button key={d} variant="secondary" size="sm" onClick={() => bump(d)}>
                    +{d} days late
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Live result */}
          <div className="flex flex-col justify-center rounded-2xl bg-surface-2 p-5 ring-1 ring-line">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-sm text-muted">
                <CalendarClock className="h-4 w-4" /> Days late
              </span>
              <Badge tone={bd.isLate ? 'overdue' : 'paid'}>{bd.daysLate} days</Badge>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <Line label="Base late fee" value={formatINR(bd.baseLateFee)} />
              <Line
                label={`Per-day (${bd.daysLate} × ₹${policy.perDayCharge})`}
                value={formatINR(bd.perDayTotal)}
              />
            </div>

            <div className="mt-4 flex items-end justify-between border-t border-line pt-4">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-muted">
                <Zap className="h-4 w-4 text-accent" /> Total late fee
              </span>
              <span
                className={`text-3xl font-extrabold tabular-nums ${bd.isLate ? 'text-status-overdue' : 'text-status-paid'}`}
              >
                {formatINR(bd.total)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function Line({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted">{label}</span>
      <span className="font-semibold text-content tabular-nums">{value}</span>
    </div>
  )
}
