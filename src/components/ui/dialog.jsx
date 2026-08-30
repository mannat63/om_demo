import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Lightweight controlled modal. Usage:
 *   <Dialog open={open} onClose={...}><DialogHeader/>...</Dialog>
 *
 * Rendered through a portal to <body> so it's never affected by an ancestor's
 * CSS transform (which would otherwise re-anchor `position: fixed` and push the
 * modal off-screen — e.g. the route-transition wrapper).
 */
export function Dialog({ open, onClose, children, className }) {
  if (!open || typeof document === 'undefined') return null
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div
        className={cn(
          'relative z-10 my-auto w-full max-w-lg animate-fade-in rounded-2xl border border-line bg-surface shadow-card-hover',
          className,
        )}
        role="dialog"
        aria-modal="true"
      >
        {onClose && (
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 rounded-lg p-1 text-muted hover:bg-surface-2 hover:text-content"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        )}
        {children}
      </div>
    </div>,
    document.body,
  )
}

export function DialogHeader({ className, ...props }) {
  return <div className={cn('flex flex-col gap-1 p-6 pb-2', className)} {...props} />
}
export function DialogTitle({ className, ...props }) {
  return <h2 className={cn('text-lg font-semibold text-content', className)} {...props} />
}
export function DialogDescription({ className, ...props }) {
  return <p className={cn('text-sm text-muted', className)} {...props} />
}
export function DialogBody({ className, ...props }) {
  return <div className={cn('p-6 pt-2', className)} {...props} />
}
export function DialogFooter({ className, ...props }) {
  return <div className={cn('flex justify-end gap-2 p-6 pt-2', className)} {...props} />
}
