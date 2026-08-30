import {
  CalendarCheck, Calculator, FlaskConical, BookOpen, Trophy, Crown, Lock,
} from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardContent } from '@/components/ui/card'
import { getBadges } from '@/lib/dataStore'

const ICONS = { CalendarCheck, Calculator, FlaskConical, BookOpen, Trophy, Crown }

export function StudentBadges() {
  const badges = getBadges()
  const earned = badges.filter((b) => b.earned).length

  return (
    <Page>
      <PageHeader title="Achievement Badges" subtitle={`${earned} of ${badges.length} unlocked — keep going!`} />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {badges.map((b) => {
          const Icon = ICONS[b.icon] || Trophy
          return (
            <Card key={b.id} className={b.earned ? '' : 'opacity-60'}>
              <CardContent className="flex flex-col items-center gap-3 p-5 text-center">
                <div className={`relative grid h-16 w-16 place-items-center rounded-full ${b.earned ? 'bg-accent text-accent-fg shadow-lg' : 'bg-surface-2 text-muted'}`}>
                  <Icon className="h-8 w-8" />
                  {!b.earned && (
                    <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-surface-2 text-muted ring-2 ring-white">
                      <Lock className="h-3 w-3" />
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-content">{b.name}</p>
                  <p className="text-xs text-muted">{b.earned ? 'Unlocked' : 'Locked'}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </Page>
  )
}
