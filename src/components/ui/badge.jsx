import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Status tones map to the single app-wide color system (spec §6).
const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold',
  {
    variants: {
      tone: {
        neutral: 'bg-surface-2 text-muted',
        brand: 'bg-accent-soft text-accent',
        paid: 'bg-status-paid-bg text-status-paid',
        upcoming: 'bg-status-upcoming-bg text-status-upcoming',
        overdue: 'bg-status-overdue-bg text-status-overdue',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
)

export function Badge({ className, tone, ...props }) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />
}
