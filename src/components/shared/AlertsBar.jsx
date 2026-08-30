import { Siren, Megaphone, X } from 'lucide-react'
import { useDemo } from '@/context/DemoContext'
import {
  useStore, getAnnouncementsForView, getEmergency, isAlertRead, dismissAlert, getStudent,
} from '@/lib/dataStore'
import { cn } from '@/lib/utils'

/**
 * AlertsBar — the visible proof of cross-panel real-time sync.
 * Renders under the TopNav on EVERY view:
 *   • School emergency  → red banner in all four panels until dismissed.
 *   • Admin broadcasts  → info banner for the targeted stakeholders.
 * Because all panels read the same store, an alert the Admin sends shows up the
 * instant you switch to Parent / Student / Teacher.
 */
export function AlertsBar() {
  const { view, activeChildId } = useDemo()
  useStore((_, v) => v) // subscribe to store changes

  const emergency = getEmergency()
  const batch = view === 'parent' ? getStudent(activeChildId)?.batch : null
  const announcements = getAnnouncementsForView(view, batch)
  const latest = announcements.find((a) => !isAlertRead(a.id))

  const showEmergency = emergency && !isAlertRead(emergency.id)
  if (!showEmergency && !latest) return null

  return (
    <div className="space-y-px">
      {showEmergency && (
        <div className="flex items-center gap-3 border-b border-status-overdue/20 bg-status-overdue px-4 py-2.5 text-white md:px-8">
          <Siren className="h-5 w-5 shrink-0 animate-pulse" />
          <p className="flex-1 text-sm">
            <span className="font-bold uppercase tracking-wide">Emergency ·</span>{' '}
            <span className="font-semibold">{emergency.title}</span>
            <span className="hidden text-white/85 sm:inline"> — {emergency.body}</span>
          </p>
          <span className="hidden text-xs text-white/70 md:inline">{emergency.at}</span>
          <button onClick={() => dismissAlert(emergency.id)} className="rounded p-1 hover:bg-surface/20" aria-label="Dismiss">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {latest && (
        <div className="flex items-center gap-3 border-b border-accent bg-accent-soft px-4 py-2.5 md:px-8">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          <Megaphone className="hidden h-4 w-4 shrink-0 text-accent sm:block" />
          <p className="flex-1 text-sm text-content">
            <span className="font-semibold text-content">{latest.title}</span>
            <span className="hidden text-muted sm:inline"> — {latest.body}</span>
            <span className="ml-2 text-xs text-muted">via {latest.from}</span>
          </p>
          <button onClick={() => dismissAlert(latest.id)} className="rounded p-1 text-muted hover:bg-accent-soft hover:text-muted" aria-label="Dismiss">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}
