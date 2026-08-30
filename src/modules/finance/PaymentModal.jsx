import { useState, useEffect } from 'react'
import { Smartphone, CreditCard, Landmark, Loader2, ShieldCheck } from 'lucide-react'
import { Dialog, DialogHeader, DialogTitle, DialogBody } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Receipt } from './Receipt'
import { recordPayment } from '@/lib/dataStore'
import { formatINR } from '@/lib/utils'
import { cn } from '@/lib/utils'

const METHODS = [
  { key: 'UPI', label: 'UPI', sub: 'GPay / PhonePe / Paytm', icon: Smartphone },
  { key: 'Card', label: 'Card', sub: 'Credit / Debit', icon: CreditCard },
  { key: 'Net Banking', label: 'Net Banking', sub: 'All major banks', icon: Landmark },
]

/**
 * PaymentModal — mock payment flow (spec §4.8). No real Razorpay.
 * Props: { open, onClose, student, amount, lateFee=0, installmentLabel }
 * On success: records the payment in the store and shows the auto receipt.
 */
export function PaymentModal({ open, onClose, student, amount = 0, lateFee = 0, installmentLabel }) {
  const [stage, setStage] = useState('select') // select | processing | done
  const [method, setMethod] = useState('UPI')
  const [receipt, setReceipt] = useState(null)

  const total = amount + lateFee

  // Reset each time the modal opens
  useEffect(() => {
    if (open) {
      setStage('select')
      setMethod('UPI')
      setReceipt(null)
    }
  }, [open])

  const pay = () => {
    setStage('processing')
    // ~1.5s fake gateway processing
    setTimeout(() => {
      const r = recordPayment({
        studentId: student.id,
        amount,
        lateFee,
        mode: method,
        installmentLabel,
      })
      setReceipt(r)
      setStage('done')
    }, 1500)
  }

  return (
    <Dialog open={open} onClose={stage === 'processing' ? undefined : onClose}>
      {stage !== 'done' && (
        <DialogHeader>
          <DialogTitle>Collect Fee — {student?.name}</DialogTitle>
        </DialogHeader>
      )}

      <DialogBody>
        {stage === 'select' && (
          <>
            {/* Amount summary */}
            <div className="mb-4 rounded-xl bg-surface-2 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Fee amount</span>
                <span className="font-semibold text-content">{formatINR(amount)}</span>
              </div>
              {lateFee > 0 && (
                <div className="mt-1 flex items-center justify-between text-sm">
                  <span className="text-status-overdue">Late fee</span>
                  <span className="font-semibold text-status-overdue">{formatINR(lateFee)}</span>
                </div>
              )}
              <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
                <span className="font-semibold text-content">Total payable</span>
                <span className="text-lg font-bold text-content">{formatINR(total)}</span>
              </div>
            </div>

            <p className="mb-2 text-sm font-medium text-muted">Choose payment method</p>
            <div className="space-y-2">
              {METHODS.map((m) => {
                const Icon = m.icon
                const active = method === m.key
                return (
                  <button
                    key={m.key}
                    onClick={() => setMethod(m.key)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all',
                      active ? 'border-accent bg-accent-soft ring-1 ring-accent' : 'border-line hover:bg-surface-2',
                    )}
                  >
                    <div className={cn('grid h-10 w-10 place-items-center rounded-lg', active ? 'bg-accent text-accent-fg' : 'bg-surface-2 text-muted')}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-content">{m.label}</p>
                      <p className="text-xs text-muted">{m.sub}</p>
                    </div>
                    <div className={cn('h-4 w-4 rounded-full border-2', active ? 'border-brand-600 bg-accent' : 'border-line')} />
                  </button>
                )
              })}
            </div>

            <Button size="lg" className="mt-4 w-full" onClick={pay}>
              Pay {formatINR(total)}
            </Button>
            <p className="mt-2 flex items-center justify-center gap-1 text-[11px] text-muted">
              <ShieldCheck className="h-3.5 w-3.5" /> Secured by Razorpay · demo (no real charge)
            </p>
          </>
        )}

        {stage === 'processing' && (
          <div className="flex flex-col items-center justify-center py-10">
            <Loader2 className="h-10 w-10 animate-spin text-accent" />
            <p className="mt-4 text-sm font-medium text-content">Processing payment…</p>
            <p className="text-xs text-muted">Confirming with {method}</p>
          </div>
        )}

        {stage === 'done' && <Receipt receipt={receipt} onDone={onClose} />}
      </DialogBody>
    </Dialog>
  )
}
