import { cn } from '@/lib/utils'

/**
 * Logo — the OM Public School crest. Rendered on a clean white rounded tile so
 * the full-colour badge reads well on both light and dark surfaces.
 *   size    — pixel box (width = height)
 * The image lives in /public so it works in dev and production builds.
 */
export function Logo({ size = 40, className = '', rounded = 'rounded-xl', ring = true }) {
  return (
    <span
      className={cn(
        'inline-grid shrink-0 place-items-center overflow-hidden bg-white',
        rounded,
        ring && 'ring-1 ring-black/5 shadow-sm',
        className,
      )}
      style={{ width: size, height: size }}
    >
      <img
        src="/OM_logo.jpeg"
        alt="OM Public School"
        className="h-full w-full object-contain"
        style={{ padding: Math.max(1, Math.round(size * 0.04)) }}
        draggable={false}
      />
    </span>
  )
}
