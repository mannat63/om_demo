import { Check, Palette, Globe, Sparkles } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useStore, getInstitute, setInstitute } from '@/lib/dataStore'
import { useToast } from '@/components/ui/toast'

// Tenant presets — each is a different school's brand on the SAME platform.
const TENANTS = [
  { name: 'OM Public School', tagline: 'Knowledge · Character · Excellence', letter: 'O', accent: '#4f46e5' },
  { name: 'Delhi Public Academy', tagline: 'Lead. Learn. Inspire.', letter: 'D', accent: '#4f46e5' },
  { name: "St. Xavier's High School", tagline: 'Faith & Knowledge', letter: 'X', accent: '#059669' },
  { name: 'Sunrise Global School', tagline: 'Nurturing Tomorrow', letter: 'S', accent: '#e11d48' },
]

export function WhiteLabel() {
  const version = useStore((_, v) => v)
  const inst = getInstitute()
  const toast = useToast()

  const apply = (t) => {
    setInstitute({ name: t.name, tagline: t.tagline })
    toast.push({ variant: 'success', title: 'Instance re-branded', message: `The whole platform is now "${t.name}". Check the sidebar, receipts & ID cards.` })
  }

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {/* Pitch */}
      <Card className="lg:col-span-1">
        <CardHeader className="flex-row items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-accent"><Palette className="h-5 w-5" /></div>
          <CardTitle>Fully White-Label</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted">
          <p>This is <span className="font-semibold text-content">your</span> platform, not ours. Every school runs its own branded instance:</p>
          <ul className="space-y-2">
            {[
              ['Palette', 'Your logo, colours & fonts'],
              ['Globe', 'Your own domain (portal.yourschool.edu.in)'],
              ['Sparkles', 'Your name on the parent app & every receipt'],
            ].map(([, text], i) => (
              <li key={i} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-status-paid" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-xl bg-surface-2 p-3 text-xs text-muted">
            Currently branded as <span className="font-semibold text-content">{inst.name}</span>. Try switching it live →
          </div>
        </CardContent>
      </Card>

      {/* Live rebrand */}
      <Card className="lg:col-span-2">
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Switch Brand — Live</CardTitle>
          <span className="text-xs text-muted">updates the whole instance instantly</span>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2">
            {TENANTS.map((t) => {
              const active = t.name === inst.name
              return (
                <div key={t.name} className={`overflow-hidden rounded-xl border transition-all ${active ? 'border-accent ring-1 ring-accent' : 'border-line'}`}>
                  {/* Mini branded header preview using the tenant accent */}
                  <div className="flex items-center gap-2.5 p-3 text-white" style={{ background: t.accent }}>
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-surface/20 text-lg font-bold">{t.letter}</div>
                    <div className="leading-tight">
                      <p className="text-sm font-bold">{t.name}</p>
                      <p className="text-[11px] opacity-80">{t.tagline}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3">
                    <div className="flex items-center gap-1.5">
                      {['#ffffff', t.accent, '#059669', '#d97706'].map((c, i) => (
                        <span key={i} className="h-4 w-4 rounded-full border border-line" style={{ background: c }} />
                      ))}
                    </div>
                    {active ? (
                      <Badge tone="paid" className="gap-1"><Check className="h-3 w-3" /> Applied</Badge>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => apply(t)}>Apply to demo</Button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
            <Sparkles className="h-3.5 w-3.5" /> Applying updates the sidebar, login, ID cards, receipts and certificates — everywhere the institute name appears.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
