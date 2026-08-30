import { useNavigate } from 'react-router-dom'
import { Sparkles, ArrowRight, AlertTriangle, TrendingUp } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { useStore, getInsights } from '@/lib/dataStore'
import { useT } from '@/lib/i18n'

const SEV = {
  bad: { chip: 'text-status-overdue bg-status-overdue-bg', icon: AlertTriangle, label: 'Action' },
  warn: { chip: 'text-status-upcoming bg-status-upcoming-bg', icon: AlertTriangle, label: 'Watch' },
  brand: { chip: 'text-accent bg-accent-soft', icon: TrendingUp, label: 'Info' },
}

/**
 * InsightsPanel — the "your data talks to you" strip (AI Buddy).
 * Reads the role's module data and surfaces what's happening + the next action.
 */
export function InsightsPanel({ view, ctx, title = 'AI Buddy — what needs your attention' }) {
  const navigate = useNavigate()
  const t = useT()
  useStore((_, v) => v) // live-update on any store change
  const insights = getInsights(view, ctx)
  if (!insights.length) return null

  return (
    <Card className="mb-5 overflow-hidden p-0">
      <div className="flex items-center gap-2 border-b border-line px-5 py-3">
        <div className="grid h-7 w-7 place-items-center rounded-lg accent-gradient text-accent-fg"><Sparkles className="h-4 w-4" /></div>
        <p className="text-sm font-semibold text-content">{t(title)}</p>
        <span className="ml-auto hidden text-[11px] text-muted sm:block">{t('reading your live data')}</span>
      </div>
      <div className="grid gap-px bg-line sm:grid-cols-3">
        {insights.map((it, i) => {
          const sev = SEV[it.severity] || SEV.brand
          const Icon = sev.icon
          return (
            <div key={i} className="flex flex-col gap-2 bg-surface p-4">
              <span className={`inline-flex w-fit items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${sev.chip}`}>
                <Icon className="h-3 w-3" /> {t(sev.label)}
              </span>
              <p className="text-sm text-content">{it.text}</p>
              {it.action && (
                <button
                  onClick={() => navigate(it.action.to)}
                  className="mt-auto inline-flex w-fit items-center gap-1 text-xs font-semibold text-accent transition-all hover:gap-2"
                >
                  {it.action.label} <ArrowRight className="h-3 w-3" />
                </button>
              )}
            </div>
          )
        })}
      </div>
    </Card>
  )
}
