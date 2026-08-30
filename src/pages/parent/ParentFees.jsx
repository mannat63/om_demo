import { useState } from 'react'
import { Wallet, CheckCircle2, Clock } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table'
import { OverdueBadge } from '@/components/shared/OverdueBadge'
import { PaymentModal } from '@/modules/finance/PaymentModal'
import { ChildSwitcher, useActiveChild } from '@/modules/parent/ChildSwitcher'
import { useStore, getFeeForStudent, getFeePolicy, getFeeBreakdown } from '@/lib/dataStore'
import { calculateLateFee } from '@/lib/lateFeeCalculator'
import { formatINR, prettyDate, today } from '@/lib/utils'

export function ParentFees() {
  const child = useActiveChild()
  const version = useStore((_, v) => v)
  const policy = getFeePolicy()
  const [pay, setPay] = useState(null)

  const fee = getFeeForStudent(child.id)
  const breakdown = getFeeBreakdown(child.id)
  const balance = fee.amount_due - fee.amount_paid
  const paidPct = Math.round((fee.amount_paid / fee.amount_due) * 100)
  const lateFee =
    child.fee_status === 'overdue'
      ? calculateLateFee(fee.due_date, today(), policy.baseLateFee, policy.perDayCharge)
      : 0
  const payments = useStore((db) => db.payments).filter((p) => p.studentId === child.id)

  return (
    <Page>
      <PageHeader title="Fees" subtitle="Pay fees, track installments & download receipts" />
      <ChildSwitcher />

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Summary + pay */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center gap-2">
            <Wallet className="h-4 w-4 text-accent" />
            <CardTitle>Fee Summary — {child.name}</CardTitle>
            <span className="ml-auto"><OverdueBadge status={child.fee_status} /></span>
          </CardHeader>
          <CardContent>
            {/* Progress */}
            <div className="mb-4">
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="text-muted">Paid {formatINR(fee.amount_paid)} of {formatINR(fee.amount_due)}</span>
                <span className="font-semibold text-content">{paidPct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-2">
                <div className="h-full rounded-full bg-status-paid transition-all" style={{ width: `${paidPct}%` }} />
              </div>
            </div>

            {/* Head-wise breakdown */}
            {breakdown && (
              <div className="mb-4 rounded-xl border border-line p-4">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-medium text-muted">Fee Breakdown (annual)</p>
                  {breakdown.concessionLabel && (
                    <span className="rounded-md bg-status-paid-bg px-2 py-0.5 text-xs font-semibold text-status-paid">
                      {breakdown.concessionLabel} · {breakdown.concessionPct}% off
                    </span>
                  )}
                </div>
                <div className="space-y-1.5">
                  {breakdown.heads.map((hd) => (
                    <div key={hd.name} className="flex items-center justify-between text-sm">
                      <span className="text-content">{hd.name}</span>
                      <span className="font-medium text-content tnum">{formatINR(hd.amount)}</span>
                    </div>
                  ))}
                  <div className="mt-1 flex items-center justify-between border-t border-line pt-2 text-sm font-semibold">
                    <span className="text-content">Total</span>
                    <span className="text-content tnum">{formatINR(breakdown.total)}</span>
                  </div>
                  {breakdown.concessionAmount > 0 && (
                    <div className="flex items-center justify-between text-xs text-status-paid">
                      <span>{breakdown.concessionLabel} applied</span>
                      <span className="tnum">− {formatINR(breakdown.concessionAmount)}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Installments */}
            <p className="mb-2 text-sm font-medium text-muted">Installments</p>
            <div className="grid gap-2 sm:grid-cols-3">
              {fee.installments.map((inst, i) => (
                <div key={i} className={`rounded-xl border p-3 ${inst.paid ? 'border-status-paid/30 bg-status-paid-bg/40' : 'border-line'}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-content">{inst.label}</span>
                    {inst.paid ? <CheckCircle2 className="h-4 w-4 text-status-paid" /> : <Clock className="h-4 w-4 text-muted" />}
                  </div>
                  <p className="mt-1 text-lg font-bold text-content">{formatINR(inst.amount)}</p>
                  <p className="text-xs text-muted">{inst.paid ? 'Paid' : 'Pending'}</p>
                </div>
              ))}
            </div>

            {balance > 0 && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface-2 p-4">
                <div>
                  <p className="text-sm text-muted">Amount payable {lateFee > 0 && <span className="text-status-overdue">(incl. {formatINR(lateFee)} late fee)</span>}</p>
                  <p className="text-2xl font-bold text-content">{formatINR(balance + lateFee)}</p>
                </div>
                <Button size="lg" onClick={() => setPay(true)}>Pay Now</Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* History */}
        <Card>
          <CardHeader><CardTitle>Payment History</CardTitle></CardHeader>
          <CardContent>
            {payments.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted">No payments yet this session.</p>
            ) : (
              <div className="space-y-2">
                {payments.map((p) => (
                  <div key={p.id} className="flex items-center justify-between rounded-lg border border-line p-2.5">
                    <div>
                      <p className="text-sm font-medium text-content">{p.installmentLabel || 'Fee'}</p>
                      <p className="text-xs text-muted">{prettyDate(p.date)} · {p.mode}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-content">{formatINR(p.total)}</p>
                      <Badge tone="paid" className="mt-0.5">Paid</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {pay && (
        <PaymentModal
          open={!!pay}
          onClose={() => setPay(null)}
          student={child}
          amount={balance}
          lateFee={lateFee}
          installmentLabel={fee.installments.find((i) => !i.paid)?.label}
        />
      )}
    </Page>
  )
}
