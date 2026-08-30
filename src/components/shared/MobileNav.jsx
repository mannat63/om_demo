import { NavLink } from 'react-router-dom'
import { useDemo } from '@/context/DemoContext'
import { NAV } from '@/config/navigation'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { Menu } from 'lucide-react'

export function MobileNav({ onMenuClick }) {
  const { view } = useDemo()
  const t = useT()
  const items = NAV[view] || []
  const primaryItems = items.slice(0, 4)

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex h-[60px] items-center justify-around border-t border-line glass px-1 pb-safe md:hidden">
      {primaryItems.map((item) => {
        const Icon = item.icon
        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path.split('/').length <= 2}
            className={({ isActive }) =>
              cn(
                'relative flex flex-col items-center justify-center w-full h-full gap-0.5 text-[10px] font-medium transition-colors',
                isActive ? 'text-accent' : 'text-muted',
              )
            }
          >
            {({ isActive }) => (
              <>
                {/* Animated active pill behind the icon */}
                <span
                  className={cn(
                    'absolute top-1.5 h-8 w-12 rounded-full transition-all duration-300',
                    isActive ? 'bg-accent-soft opacity-100 scale-100' : 'opacity-0 scale-75',
                  )}
                />
                <Icon className={cn('relative h-[18px] w-[18px] transition-transform', isActive && 'stroke-[2.2px] -translate-y-0.5')} />
                <span className="relative truncate max-w-[56px]">{t(item.label)}</span>
              </>
            )}
          </NavLink>
        )
      })}
      <button
        onClick={onMenuClick}
        className="flex flex-col items-center justify-center w-full h-full gap-0.5 text-[10px] font-medium text-muted transition-colors"
      >
        <Menu className="h-[18px] w-[18px]" />
        <span>{t('More')}</span>
      </button>
    </nav>
  )
}
