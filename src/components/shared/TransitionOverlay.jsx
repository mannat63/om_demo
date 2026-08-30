import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useDemo } from '@/context/DemoContext'
import { useStore } from '@/lib/dataStore'
import { Logo } from '@/components/shared/Logo'

/**
 * TransitionOverlay — the OM logo "loading" animation.
 * Replays every time the demo context triggers a splash: on sign-in and on
 * every portal (view) switch, each with its own message. Portaled to <body>
 * so it always covers the viewport regardless of ancestor transforms.
 */
export function TransitionOverlay() {
  const { splash, clearSplash } = useDemo()
  const inst = useStore((db) => db.institute)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!splash) return
    setLeaving(false)
    const leave = setTimeout(() => setLeaving(true), 1150)
    const done = setTimeout(() => clearSplash(), 1600)
    return () => { clearTimeout(leave); clearTimeout(done) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [splash?.id])

  if (!splash || typeof document === 'undefined') return null

  return createPortal(
    <div
      className="fixed inset-0 z-[300] grid place-items-center overflow-hidden bg-canvas"
      style={{ animation: leaving ? 'splash-out 0.45s ease forwards' : undefined }}
      aria-hidden="true"
    >
      {/* Ambient premium glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgb(var(--accent)/0.35), transparent 65%)' }} />
        <div className="absolute left-[62%] top-[40%] h-[300px] w-[300px] rounded-full opacity-40 blur-[110px]"
          style={{ background: 'radial-gradient(circle, rgb(var(--gold)/0.30), transparent 60%)' }} />
      </div>

      {/* Keyed by splash.id so the CSS animation restarts on every trigger */}
      <div key={splash.id} className="relative flex flex-col items-center px-6 text-center">
        <div className="splash-pop relative rounded-[26px]" style={{ boxShadow: '0 18px 60px -6px rgb(var(--accent) / 0.6)' }}>
          <Logo size={104} rounded="rounded-[26px]" ring={false} className="ring-1 ring-white/10" />
          <span className="splash-sweep absolute inset-y-0 -left-1/2 w-1/2 overflow-hidden rounded-[26px]"
            style={{ background: 'linear-gradient(90deg, transparent, rgb(255 255 255 / 0.45), transparent)' }} />
        </div>

        <h1 className="splash-rise mt-7 font-display text-2xl font-bold tracking-tight text-content sm:text-3xl"
          style={{ animationDelay: '0.3s' }}>
          {inst.name}
        </h1>
        <p className="splash-rise mt-2 text-sm font-medium text-accent" style={{ animationDelay: '0.42s' }}>
          {splash.message}
        </p>

        <div className="splash-rise mt-8 flex items-center gap-1.5" style={{ animationDelay: '0.6s' }}>
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-accent"
              style={{ animation: 'nav-pop 0.6s ease both', animationDelay: `${0.7 + i * 0.12}s`, opacity: 0.5 }} />
          ))}
        </div>

        <p className="splash-rise absolute -bottom-24 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.2em] text-muted"
          style={{ animationDelay: '0.8s' }}>
          Powered by Intellogy
        </p>
      </div>
    </div>,
    document.body,
  )
}
