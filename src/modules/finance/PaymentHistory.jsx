import { Receipt as ReceiptIcon } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { useStore } from '@/lib/dataStore'
import { formatINR, prettyDate } from '@/lib/utils'

/** Payment history — live: new collections appear at the top instantly. */
export function PaymentHistory() {
  const payments = useStore((db) => db.payments)

  return (
    <Card>
      <CardHeader className="flex-row items-center gap-2">
        <ReceiptIcon className="h-4 w-4 text-accent" />
        <CardTitle>Payment History</CardTitle>
        <span className="ml-auto text-xs text-muted">{payments.length} transactions</span>
      </CardHeader>
      <CardContent>
        <Table>
          <THead>
            <TR>
              <TH>Receipt #</TH>
              <TH>Student</TH>
              <TH>Installment</TH>
              <TH>Mode</TH>
              <TH>Date</TH>
              <TH className="text-right">Amount</TH>
            </TR>
          </THead>
          <TBody>
            {payments.map((p) => (
              <TR key={p.id}>
                <TD className="font-mono text-xs text-muted">{p.id}</TD>
                <TD className="font-medium text-content">{p.studentName}</TD>
                <TD className="text-muted">{p.installmentLabel || '—'}</TD>
                <TD><Badge tone="neutral">{p.mode}</Badge></TD>
                <TD className="text-muted">{prettyDate(p.date)} · {p.time}</TD>
                <TD className="text-right font-semibold text-content tabular-nums">
                  {formatINR(p.total)}
                  {p.lateFee > 0 && (
                    <span className="ml-1 text-xs text-status-overdue">(+{formatINR(p.lateFee)})</span>
                  )}
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </CardContent>
    </Card>
  )
}
