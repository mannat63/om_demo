import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'
import { CountUp } from '@/components/shared/CountUp'
import { useT } from '@/lib/i18n'
import { Construction } from 'lucide-react'

// Translate a prop only when it's a plain string (titles can also be JSX).
function Tx({ children }) {
  const t = useT()
  return typeof children === 'string' ? t(children) : children
}

// A value like "₹1,20,000" / "94%" / "24" → animate the numeric part, keep the rest.
function AnimatedValue({ value }) {
  if (typeof value !== 'string' && typeof value !== 'number') return value
  const str = String(value)
  const m = str.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/)
  if (!m) return str
  const [, prefix, digits, suffix] = m
  const num = Number(digits.replace(/,/g, ''))
  if (!Number.isFinite(num)) return str
  return <CountUp value={num} duration={900} prefix={prefix} suffix={suffix} />
}

/** Standard padded page wrapper. */
export function Page({ className, children }) {
  return <div className={cn('mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-6', className)}>{children}</div>
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <h2 className="font-display text-xl font-bold tracking-tight text-content sm:text-2xl">
          <Tx>{title}</Tx>
        </h2>
        {subtitle && <p className="mt-1 text-sm text-muted"><Tx>{subtitle}</Tx></p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

/** KPI stat tile — clean, minimal, monotonic. */
export function StatCard({ icon: Icon, label, value, sub, tone = 'brand', trend, className }) {
  const iconColors = {
    brand:   'text-accent bg-accent-soft',
    paid:    'text-status-paid bg-status-paid-bg',
    upcoming:'text-status-upcoming bg-status-upcoming-bg',
    overdue: 'text-status-overdue bg-status-overdue-bg',
    slate:   'text-muted bg-surface-2',
  }
  return (
    <Card className={cn('p-5', className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[13px] font-medium text-muted"><Tx>{label}</Tx></p>
          <p className="mt-1 font-display text-2xl font-bold tracking-tight text-content tnum">
            <AnimatedValue value={value} />
          </p>
          {sub && <p className="mt-0.5 text-xs text-muted"><Tx>{sub}</Tx></p>}
        </div>
        {Icon && (
          <div className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-lg', iconColors[tone])}>
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      {trend && (
        <p className={cn('mt-3 flex items-center gap-1 text-xs font-medium', trend.up ? 'text-status-paid' : 'text-status-overdue')}>
          {trend.up ? '↑' : '↓'} {trend.value}
          <span className="font-normal text-muted">{trend.label}</span>
        </p>
      )}
    </Card>
  )
}

/** Generic placeholder (kept for any unbuilt route). */
export function PlaceholderPage({ title, note }) {
  return (
    <Page>
      <div className="grid min-h-[50vh] place-items-center">
        <div className="max-w-sm text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-surface-2 text-muted border border-line">
            <Construction className="h-5 w-5" />
          </div>
          <h2 className="mt-5 text-lg font-semibold text-content">{title}</h2>
          <p className="mt-1.5 text-sm text-muted">
            {note || 'This module is currently under development.'}
          </p>
        </div>
      </div>
    </Page>
  )
}
