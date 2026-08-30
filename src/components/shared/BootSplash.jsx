import { useEffect, useState } from 'react'
import { getInstitute } from '@/lib/dataStore'
import { Logo } from '@/components/shared/Logo'

const SEEN_KEY = 'om-splash-seen'

/**
 * BootSplash — premium entrance shown once per session.
 * The institute monogram "pops" in with a glow + shimmer sweep, the name and
 * tagline rise beneath it, then the whole overlay fades out. Reduced-motion
 * users get the same screen without the long dwell (see index.css guard).
 */
export function BootSplash() {
  const inst = getInstitute()

  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem(SEEN_KEY)
    } catch {
      return true
    }
  })
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!show) return
    const leave = setTimeout(() => setLeaving(true), 1600)
    const done = setTimeout(() => {
      try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* ignore */ }
      setShow(false)
    }, 2150)
    return () => { clearTimeout(leave); clearTimeout(done) }
  }, [show])

  if (!show) return null

  return (
    <div
      className="fixed inset-0 z-[200] grid place-items-center overflow-hidden bg-canvas"
      style={{ animation: leaving ? 'splash-out 0.5s ease forwards' : undefined }}
      aria-hidden="true"
    >
      {/* Ambient premium glow field */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgb(var(--accent)/0.35), transparent 65%)' }} />
        <div className="absolute left-[62%] top-[38%] h-[320px] w-[320px] rounded-full opacity-40 blur-[110px]"
          style={{ background: 'radial-gradient(circle, rgb(var(--gold)/0.30), transparent 60%)' }} />
      </div>

      <div className="relative flex flex-col items-center px-6 text-center">
        {/* Logo */}
        <div className="splash-pop relative rounded-[26px]" style={{ boxShadow: '0 18px 60px -6px rgb(var(--accent) / 0.6)' }}>
          <Logo size={112} rounded="rounded-[26px]" ring={false} className="ring-1 ring-white/10" />
          {/* Shimmer sweep */}
          <span className="splash-sweep absolute inset-y-0 -left-1/2 w-1/2 overflow-hidden rounded-[26px]"
            style={{ background: 'linear-gradient(90deg, transparent, rgb(255 255 255 / 0.45), transparent)' }} />
        </div>

        {/* Name + tagline */}
        <h1 className="splash-rise mt-7 font-display text-2xl font-bold tracking-tight text-content sm:text-3xl"
          style={{ animationDelay: '0.35s' }}>
          {inst.name}
        </h1>
        <p className="splash-rise mt-2 text-sm text-muted" style={{ animationDelay: '0.5s' }}>
          {inst.tagline}
        </p>

        {/* Loading ticks */}
        <div className="splash-rise mt-8 flex items-center gap-1.5" style={{ animationDelay: '0.7s' }}>
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-accent"
              style={{ animation: 'nav-pop 0.6s ease both', animationDelay: `${0.8 + i * 0.12}s`, opacity: 0.5 }} />
          ))}
        </div>

        <p className="splash-rise absolute -bottom-24 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.2em] text-muted"
          style={{ animationDelay: '0.9s' }}>
          Powered by Intellogy
        </p>
      </div>
    </div>
  )
}
