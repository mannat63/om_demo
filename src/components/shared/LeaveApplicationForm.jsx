import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input, Label, Select } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'
import { submitForm } from '@/lib/dataStore'
import { today, prettyDate } from '@/lib/utils'

/**
 * LeaveApplicationForm — SHARED (spec §4.1 & §4.3: reused by Parent + Teacher).
 * Submit → confirmation. No backend workflow needed.
 */
export function LeaveApplicationForm({ who = 'student', reasonsFor = 'child' }) {
  const toast = useToast()
  const [from, setFrom] = useState(today())
  const [to, setTo] = useState(today())
  const [type, setType] = useState('Sick Leave')
  const [reason, setReason] = useState('')
  const [submitted, setSubmitted] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    const entry = submitForm('leave', { who, from, to, type, reason })
    setSubmitted(entry)
    toast.push({
      variant: 'success',
      title: 'Leave application submitted',
      message: `${type} from ${prettyDate(from)} to ${prettyDate(to)} — sent for approval.`,
    })
  }

  if (submitted) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center py-10 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-status-paid-bg text-status-paid">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-content">Application Submitted</h3>
          <p className="mt-1 max-w-sm text-sm text-muted">
            Your {submitted.type.toLowerCase()} request from {prettyDate(submitted.from)} to{' '}
            {prettyDate(submitted.to)} has been sent to the class teacher for approval.
          </p>
          <Button className="mt-5" variant="outline" onClick={() => setSubmitted(null)}>
            New application
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader><CardTitle>Apply for Leave</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>From</Label>
              <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <Label>To</Label>
              <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} required />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Leave Type</Label>
            <Select value={type} onChange={(e) => setType(e.target.value)}>
              <option>Sick Leave</option>
              <option>Casual Leave</option>
              <option>Family Function</option>
              <option>Medical Appointment</option>
              {who === 'teacher' && <option>Earned Leave</option>}
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Reason</Label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              placeholder={`Brief reason for the ${reasonsFor}'s leave…`}
              className="w-full rounded-lg border border-line px-3 py-2 text-sm text-content placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              required
            />
          </div>
          <Button type="submit"><Send className="h-4 w-4" /> Submit Application</Button>
        </form>
      </CardContent>
    </Card>
  )
}
