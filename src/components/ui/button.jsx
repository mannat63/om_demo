import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]',
  {
    variants: {
      variant: {
        default: 'accent-gradient text-accent-fg shadow-glow hover:-translate-y-0.5 hover:shadow-card-hover',
        secondary: 'bg-surface-2 text-content hover:bg-line',
        outline: 'border border-line bg-surface text-content hover:bg-surface-2',
        ghost: 'text-muted hover:bg-surface-2 hover:text-content',
        success: 'bg-status-paid text-white hover:opacity-90',
        danger: 'bg-status-overdue text-white hover:opacity-90',
        white: 'bg-surface text-content hover:bg-surface-2 border border-line',
        dark: 'bg-content text-canvas hover:opacity-90',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-11 px-6',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export function Button({ className, variant, size, ...props }) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
}

export { buttonVariants }
