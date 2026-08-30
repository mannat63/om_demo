import { CheckCircle2, Printer } from 'lucide-react'
import { getInstitute } from '@/lib/dataStore'
import { formatINR, prettyDate } from '@/lib/utils'
import { Button } from '@/components/ui/button'

/**
 * Receipt — real-looking auto-generated fee receipt (spec §4.8).
 * SHARED: reused by Admin Finance, Parent fee payment, and Admission fee.
 * `receipt` is the object returned by dataStore.recordPayment().
 */
export function Receipt({ receipt, onDone }) {
  const inst = getInstitute()
  if (!receipt) return null

  return (
    <div>
      <div id="receipt-print" className="mx-auto w-full max-w-md overflow-hidden rounded-xl border border-line bg-surface">
        {/* Header */}
        <div className="flex items-center justify-between bg-accent px-6 py-4 text-accent-fg">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-surface/20 font-extrabold">
              {inst.name[0]}
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold">{inst.name}</p>
              <p className="text-[10px] opacity-80">{inst.address}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wide opacity-80">Receipt</p>
            <p className="text-sm font-bold">#{receipt.id}</p>
          </div>
        </div>

        {/* Paid stamp */}
        <div className="flex items-center gap-2 border-b border-dashed border-line px-6 py-3">
          <CheckCircle2 className="h-5 w-5 text-status-paid" />
          <span className="text-sm font-semibold text-status-paid">Payment Successful</span>
          <span className="ml-auto text-xs text-muted">
            {prettyDate(receipt.date)} · {receipt.time}
          </span>
        </div>

        {/* Body */}
        <div className="space-y-3 px-6 py-4 text-sm">
          <Row label="Student" value={receipt.studentName} />
          {receipt.installmentLabel && <Row label="Installment" value={receipt.installmentLabel} />}
          <Row label="Payment Mode" value={receipt.mode} />
          <div className="my-2 border-t border-line" />
          <Row label="Fee Amount" value={formatINR(receipt.amount)} />
          {receipt.lateFee > 0 && (
            <Row label="Late Fee" value={formatINR(receipt.lateFee)} valueClass="text-status-overdue" />
          )}
          <div className="my-2 border-t border-line" />
          <div className="flex items-center justify-between">
            <span className="font-semibold text-content">Total Paid</span>
            <span className="text-lg font-bold text-content">{formatINR(receipt.total)}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-surface-2 px-6 py-3 text-center text-[11px] text-muted">
          This is a computer-generated receipt · {inst.phone} · {inst.email}
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-2 print:hidden">
        <Button variant="outline" onClick={() => window.print()}>
          <Printer className="h-4 w-4" /> Print / Save PDF
        </Button>
        {onDone && <Button onClick={onDone}>Done</Button>}
      </div>
    </div>
  )
}

function Row({ label, value, valueClass = '' }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted">{label}</span>
      <span className={`font-semibold text-content ${valueClass}`}>{value}</span>
    </div>
  )
}
