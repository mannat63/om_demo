import { cn } from '@/lib/utils'

export function Table({ className, ...props }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={cn('w-full text-sm', className)} {...props} />
    </div>
  )
}
export function THead({ className, ...props }) {
  return <thead className={cn('text-left text-xs uppercase tracking-wide text-muted', className)} {...props} />
}
export function TR({ className, ...props }) {
  return <tr className={cn('border-b border-line last:border-0', className)} {...props} />
}
export function TH({ className, ...props }) {
  return <th className={cn('whitespace-nowrap px-4 py-3 font-semibold', className)} {...props} />
}
export function TD({ className, ...props }) {
  return <td className={cn('whitespace-nowrap px-4 py-3 text-content', className)} {...props} />
}
export function TBody({ ...props }) {
  return <tbody {...props} />
}
