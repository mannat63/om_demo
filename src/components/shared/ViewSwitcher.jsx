import { useNavigate } from 'react-router-dom'
import { Shield, Users, GraduationCap, Presentation } from 'lucide-react'
import { useDemo } from '@/context/DemoContext'
import { DEFAULT_ROUTE } from '@/config/navigation'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const OPTIONS = [
  { key: 'admin', label: 'Admin', icon: Shield },
  { key: 'parent', label: 'Parent', icon: Users },
  { key: 'student', label: 'Student', icon: GraduationCap },
  { key: 'teacher', label: 'Teacher', icon: Presentation },
]

export function ViewSwitcher() {
  const { view, setView } = useDemo()
  const navigate = useNavigate()
  const t = useT()

  const change = (key) => {
    setView(key)
    navigate(DEFAULT_ROUTE[key])
  }

  return (
    <div className="flex items-center gap-0.5 rounded-lg border border-line bg-surface-2 p-0.5">
      <span className="hidden pl-2 pr-1 text-[10px] font-semibold uppercase tracking-widest text-muted sm:inline">
        View
      </span>
      {OPTIONS.map((o) => {
        const active = view === o.key
        const Icon = o.icon
        return (
          <button
            key={o.key}
            onClick={() => change(o.key)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors',
              active
                ? 'bg-accent text-accent-fg'
                : 'text-muted hover:bg-surface hover:text-content',
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{t(o.label)}</span>
          </button>
        )
      })}
    </div>
  )
}
