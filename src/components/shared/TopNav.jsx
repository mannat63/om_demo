import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  Bell, LogOut, Megaphone, Wallet, ClipboardCheck, Bus, Siren, CalendarClock, CheckCheck, Inbox,
} from 'lucide-react'
import { ViewSwitcher } from './ViewSwitcher'
import { ThemeToggle } from './ThemeToggle'
import { Avatar } from './Avatar'
import { useDemo, DEMO_IDENTITY } from '@/context/DemoContext'
import { NAV } from '@/config/navigation'
import {
  useStore, getParent, getStudent, getTeacher,
  getInboxForView, getUnreadCount, markInboxRead, markAllInboxRead,
} from '@/lib/dataStore'
import { useT, useLang, LANGS } from '@/lib/i18n'
import { cn } from '@/lib/utils'

function LanguageSelect() {
  const { lang, setLang } = useLang()
  return (
    <div className="hidden items-center gap-0.5 rounded-lg border border-line bg-surface-2 p-0.5 sm:flex" title="Language">
      {LANGS.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          className={cn(
            'rounded-md px-2 py-1 text-xs font-semibold transition-colors',
            lang === l.code ? 'accent-gradient text-accent-fg' : 'text-muted hover:text-content',
          )}
          title={l.name}
        >
          {l.short}
        </button>
      ))}
    </div>
  )
}

const CAT_ICON = {
  announcement: Megaphone, fee: Wallet, attendance: ClipboardCheck, transport: Bus,
  emergency: Siren, meeting: CalendarClock, calendar: CalendarClock,
}

function useCurrentIdentity() {
  const { view } = useDemo()
  if (view === 'admin') return { name: 'Administrator', sub: "Principal's Office" }
  if (view === 'parent') {
    const p = getParent(DEMO_IDENTITY.parent)
    return { name: p?.name, sub: 'Parent' }
  }
  if (view === 'student') {
    const s = getStudent(DEMO_IDENTITY.student)
    return { name: s?.name, sub: `${s?.class} · ${s?.batch}` }
  }
  const t = getTeacher(DEMO_IDENTITY.teacher)
  return { name: t?.name, sub: `${t?.subject} Teacher` }
}

export function TopNav() {
  const { view, logout, activeChildId } = useDemo()
  const location = useLocation()
  const identity = useCurrentIdentity()
  const t = useT()
  useStore((_, v) => v) // live-update on any store change
  const [bellOpen, setBellOpen] = useState(false)

  const batch = view === 'parent' ? getStudent(activeChildId)?.batch : null
  const inbox = getInboxForView(view, batch)
  const unread = getUnreadCount(view, batch)

  const items = NAV[view] || []
  const current = [...items]
    .sort((a, b) => b.path.length - a.path.length)
    .find((i) => location.pathname === i.path || location.pathname.startsWith(i.path + '/'))
  const title = current?.label || 'Dashboard'

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line glass px-4 md:px-6">
      <div className="min-w-0 flex-1">
        <h1 className="hidden truncate font-display text-base font-semibold tracking-tight text-content sm:block">{t(title)}</h1>
      </div>

      <LanguageSelect />
      <ViewSwitcher />
      <ThemeToggle />

      <div className="relative">
        <button
          onClick={() => setBellOpen((o) => !o)}
          className="relative rounded-md p-2 text-muted hover:bg-surface-2 hover:text-content transition-colors"
          title="Notifications"
        >
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full accent-gradient px-1 text-[9px] font-bold text-accent-fg ring-2 ring-surface"
              style={{ animation: 'nav-pop 0.35s cubic-bezier(0.16,1,0.3,1)' }}>
              {unread > 9 ? '9+' : unread}
            </span>
          )}
        </button>
        {bellOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setBellOpen(false)} />
            <div className="absolute right-0 top-12 z-50 w-[22rem] max-w-[calc(100vw-1.5rem)] animate-fade-in overflow-hidden rounded-xl border border-line bg-surface shadow-card-hover">
              <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                <Inbox className="h-4 w-4 text-accent" />
                <p className="text-sm font-semibold text-content">{t('Notifications')}</p>
                {unread > 0 && (
                  <button onClick={() => markAllInboxRead(view, batch)} className="ml-auto text-[11px] font-medium text-accent hover:underline">
                    {t('Mark all read')}
                  </button>
                )}
              </div>
              <div className="max-h-[22rem] overflow-y-auto">
                {inbox.length === 0 ? (
                  <p className="px-4 py-10 text-center text-sm text-muted">
                    No notifications yet. Messages from the school appear here.
                  </p>
                ) : (
                  inbox.map((n) => {
                    const Icon = CAT_ICON[n.category] || Megaphone
                    const emergency = n.priority === 'high'
                    return (
                      <button
                        key={n.id}
                        onClick={() => markInboxRead(view, n.id)}
                        className={cn(
                          'flex w-full items-start gap-3 border-b border-line/50 px-4 py-3 text-left transition-colors last:border-0 hover:bg-surface-2',
                          !n.read && 'bg-accent-soft/40',
                        )}
                      >
                        <span className={cn('mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg',
                          emergency ? 'bg-status-overdue text-white' : 'bg-accent-soft text-accent')}>
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-semibold text-content">{n.title}</p>
                            {!n.read && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />}
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-xs text-muted">{n.body}</p>
                          <p className="mt-1 text-[10px] text-muted">{n.from} · {n.at}</p>
                        </div>
                      </button>
                    )
                  })
                )}
              </div>
            </div>
          </>
        )}
      </div>

      <div className="flex items-center gap-2 border-l border-line pl-3">
        <Avatar name={identity.name || 'A'} size="sm" />
        <div className="hidden leading-tight sm:block">
          <p className="text-[13px] font-medium text-content">{identity.name}</p>
          <p className="text-[11px] text-muted">{identity.sub}</p>
        </div>
        <button
          onClick={logout}
          className="ml-1 rounded-md p-1.5 text-muted hover:bg-surface-2 hover:text-status-overdue transition-colors"
          title="Log out"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  )
}
