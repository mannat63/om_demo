import { NavLink } from 'react-router-dom'
import { useDemo } from '@/context/DemoContext'
import { NAV, VIEW_META } from '@/config/navigation'
import { useStore } from '@/lib/dataStore'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { X, Sparkles } from 'lucide-react'
import { Logo } from '@/components/shared/Logo'

export function Sidebar({ isMobile, onClose }) {
  const { view } = useDemo()
  const inst = useStore((db) => db.institute)
  const t = useT()
  const items = NAV[view] || []
  const meta = VIEW_META[view]

  return (
    <aside
      className={cn(
        'flex h-full flex-col glass',
        isMobile ? 'w-64' : 'w-64 shrink-0 border-r border-line',
      )}
    >
      {/* Brand */}
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <div className="flex min-w-0 items-center gap-3">
          <Logo size={44} rounded="rounded-2xl" />
          <div className="min-w-0 leading-tight">
            <p className="truncate font-display text-[15px] font-bold tracking-tight text-content">{inst.name}</p>
            <p className="mt-0.5 truncate text-[11px] font-medium text-muted">{inst.tagline}</p>
          </div>
        </div>
        {isMobile && (
          <button onClick={onClose} className="rounded-md p-1.5 text-muted hover:bg-surface-2 hover:text-content">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Gold hairline divider */}
      <div className="mx-5 h-px" style={{ background: 'linear-gradient(90deg, rgb(var(--gold)/0.5), transparent)' }} />

      {/* Current-view label */}
      <div className="px-5 pb-2 pt-4">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
          {t(meta.label)} {t('workspace')}
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={isMobile ? onClose : undefined}
              end={item.path.split('/').length <= 2}
              className={({ isActive }) =>
                cn(
                  'group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] transition-all duration-200',
                  isActive
                    ? 'accent-gradient font-semibold text-accent-fg'
                    : 'font-medium text-muted hover:bg-surface-2 hover:text-content',
                )
              }
              style={({ isActive }) =>
                isActive ? { boxShadow: '0 8px 20px -8px rgb(var(--accent) / 0.6)' } : undefined
              }
            >
              {({ isActive }) => (
                <>
                  {/* Gold jewel left rail on the active item */}
                  <span
                    className={cn(
                      'absolute left-1 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full transition-opacity duration-300',
                      isActive ? 'opacity-100' : 'opacity-0',
                    )}
                    style={{ background: 'rgb(var(--gold))', boxShadow: '0 0 8px rgb(var(--gold) / 0.9)' }}
                  />
                  <Icon className={cn('h-[18px] w-[18px] shrink-0 transition-transform group-hover:scale-110', isActive && 'scale-105')} />
                  <span className="flex-1 truncate">{t(item.label)}</span>
                  {item.star && (
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: isActive ? 'rgb(var(--accent-fg))' : 'rgb(var(--gold))' }}
                      title="Demo highlight"
                    />
                  )}
                </>
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-line px-5 py-3">
        <div className="flex items-center justify-between">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-content">{inst.name}</p>
            <p className="text-[11px] text-muted">{t('Session')} {inst.session}</p>
          </div>
          <span className="flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">
            <Sparkles className="h-3 w-3 text-gold" /> Intellogy
          </span>
        </div>
      </div>
    </aside>
  )
}
