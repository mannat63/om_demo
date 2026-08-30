import { useDemo, DEMO_IDENTITY } from '@/context/DemoContext'
import { getChildrenOf, getStudent } from '@/lib/dataStore'
import { Avatar } from '@/components/shared/Avatar'
import { cn } from '@/lib/utils'

/** Returns the parent's currently-selected child (multi-child switcher). */
export function useActiveChild() {
  const { activeChildId } = useDemo()
  const children = getChildrenOf(DEMO_IDENTITY.parent)
  return getStudent(activeChildId) || children[0]
}

/** Tab-style switcher between a parent's children (spec §4.1). */
export function ChildSwitcher() {
  const { activeChildId, selectChild } = useDemo()
  const children = getChildrenOf(DEMO_IDENTITY.parent)
  if (children.length < 2) return null

  return (
    <div className="mb-5 inline-flex gap-1 rounded-xl border border-line bg-surface p-1 shadow-card">
      {children.map((c) => {
        const active = c.id === activeChildId
        return (
          <button
            key={c.id}
            onClick={() => selectChild(c.id)}
            className={cn(
              'flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-all',
              active ? 'bg-accent text-accent-fg shadow-sm' : 'text-muted hover:bg-surface-2',
            )}
          >
            <Avatar name={c.name} size="sm" className={active ? 'ring-2 ring-white/40' : ''} />
            <span>
              {c.name.split(' ')[0]}
              <span className={cn('ml-1 text-xs', active ? 'text-brand-100' : 'text-muted')}>
                {c.batch}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
