import { initials } from '@/lib/utils'
import { cn } from '@/lib/utils'

// Monotonic avatar palette — grays + accent-soft for variety without being colourful.
const PALETTE = [
  'bg-accent-soft text-accent',
  'bg-surface-2 text-muted',
  'bg-surface-2 text-content',
  'bg-accent-soft text-accent',
  'bg-surface-2 text-muted',
  'bg-accent-soft text-accent',
]
function colorFor(name = '') {
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0
  return PALETTE[h % PALETTE.length]
}

const SIZES = {
  sm: 'h-7 w-7 text-[10px]',
  md: 'h-9 w-9 text-xs',
  lg: 'h-12 w-12 text-sm',
  xl: 'h-16 w-16 text-lg',
}

export function Avatar({ name = '', photoUrl = null, size = 'md', className }) {
  return (
    <div
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-medium',
        !photoUrl && colorFor(name),
        SIZES[size] || SIZES.md,
        className,
      )}
    >
      {photoUrl ? (
        <img src={photoUrl} alt={name} className="h-full w-full object-cover" />
      ) : (
        initials(name)
      )}
    </div>
  )
}
