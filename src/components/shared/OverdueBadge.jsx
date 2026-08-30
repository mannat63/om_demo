import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react'

// ── SHARED status badge (spec §4: build once, reuse in Fees, Library, etc.) ──
// Maps a status string to the single app-wide colour system (§6).
const MAP = {
  paid: { tone: 'paid', label: 'Paid', Icon: CheckCircle2 },
  upcoming: { tone: 'upcoming', label: 'Upcoming', Icon: Clock },
  overdue: { tone: 'overdue', label: 'Overdue', Icon: AlertCircle },
  // library aliases
  available: { tone: 'paid', label: 'Available', Icon: CheckCircle2 },
  issued: { tone: 'upcoming', label: 'Issued', Icon: Clock },
  present: { tone: 'paid', label: 'Present', Icon: CheckCircle2 },
  absent: { tone: 'overdue', label: 'Absent', Icon: AlertCircle },
}

export function OverdueBadge({ status, label, showIcon = true, daysOverdue }) {
  const cfg = MAP[status] || { tone: 'neutral', label: status, Icon: Clock }
  const Icon = cfg.Icon
  const text =
    label ??
    (status === 'overdue' && daysOverdue
      ? `Overdue · ${daysOverdue}d`
      : cfg.label)
  return (
    <Badge tone={cfg.tone}>
      {showIcon && <Icon className="h-3.5 w-3.5" />}
      {text}
    </Badge>
  )
}
