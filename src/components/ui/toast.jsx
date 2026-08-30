import { createContext, useContext, useCallback, useState } from 'react'
import { Bell, CheckCircle2, AlertTriangle, Bus, X, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

const ToastContext = createContext(null)

const ICONS = { info: Info, success: CheckCircle2, warning: AlertTriangle, bell: Bell, bus: Bus }
const TONES = {
  info: 'text-accent',
  success: 'text-status-paid',
  warning: 'text-status-upcoming',
  bell: 'text-accent',
  bus: 'text-accent',
}

/**
 * Toast provider. Call useToast() -> push({ title, message, variant, duration }).
 * variant: 'info' | 'success' | 'warning' | 'bell' | 'bus'
 * Styled like a mobile push notification (spec: attendance push, bus arrival).
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), [])

  const push = useCallback(
    ({ title, message, variant = 'info', duration = 5000, app = 'OM Public School' }) => {
      const id = Math.random().toString(36).slice(2)
      setToasts((t) => [...t, { id, title, message, variant, app }])
      if (duration) setTimeout(() => remove(id), duration)
      return id
    },
    [remove],
  )

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-[360px] max-w-[calc(100vw-2rem)] flex-col gap-2">
        {toasts.map((t) => {
          const Icon = ICONS[t.variant] || Info
          return (
            <div
              key={t.id}
              className="pointer-events-auto flex animate-toast-in items-start gap-3 rounded-2xl border border-line bg-surface/95 p-3.5 shadow-card-hover backdrop-blur"
            >
              <div className={cn('mt-0.5 shrink-0', TONES[t.variant])}>
                <Icon className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-muted">
                    {t.app}
                  </span>
                  <span className="text-[11px] text-muted">now</span>
                </div>
                <p className="text-sm font-semibold text-content">{t.title}</p>
                {t.message && <p className="mt-0.5 text-sm text-muted">{t.message}</p>}
              </div>
              <button
                onClick={() => remove(t.id)}
                className="shrink-0 rounded-md p-0.5 text-muted hover:bg-surface-2 hover:text-muted"
                aria-label="Dismiss"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
