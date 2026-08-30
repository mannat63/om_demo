import { cn } from '@/lib/utils'

/**
 * Simple controlled tabs.
 *   <Tabs tabs={[{key,label,icon?}]} value={v} onChange={setV} />
 */
export function Tabs({ tabs, value, onChange, className }) {
  return (
    <div className={cn('inline-flex gap-0.5 rounded-lg bg-surface-2 p-0.5', className)}>
      {tabs.map((t) => {
        const active = t.key === value
        const Icon = t.icon
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
              active ? 'bg-surface text-accent shadow-sm' : 'text-muted hover:text-content',
            )}
          >
            {Icon && <Icon className="h-3.5 w-3.5" />}
            {t.label}
          </button>
        )
      })}
    </div>
  )
}
