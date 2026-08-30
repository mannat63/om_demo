import { useState } from 'react'
import { CalendarDays, MapPin, Award, CheckCircle2, ImageIcon } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogHeader, DialogTitle, DialogBody } from '@/components/ui/dialog'
import { CertificateTemplate } from '@/components/shared/CertificateTemplate'
import { getEvents, getStudent } from '@/lib/dataStore'
import { DEMO_IDENTITY, useDemo } from '@/context/DemoContext'
import { useToast } from '@/components/ui/toast'
import { prettyDate } from '@/lib/utils'

// ⚠️ PLACEHOLDER imagery — gradient tiles stand in for real event photography
// (spec §0.3: no real identifiable people). Swap for stock photos before onboarding.
const GRADIENTS = {
  annualday: 'from-fuchsia-500 to-brand-600',
  sportsday: 'from-emerald-500 to-teal-600',
  science: 'from-sky-500 to-brand-600',
  independence: 'from-amber-500 to-orange-600',
  quiz: 'from-violet-500 to-brand-600',
  art: 'from-rose-500 to-pink-600',
}
const grad = (c) => GRADIENTS[c] || 'from-brand-500 to-brand-700'

export function Events() {
  const { view } = useDemo()
  const events = getEvents()
  const toast = useToast()
  const student = getStudent(DEMO_IDENTITY.student)
  const [open, setOpen] = useState(null)
  const [registered, setRegistered] = useState({})
  const [cert, setCert] = useState(null)

  return (
    <Page>
      <PageHeader title="Events & Activities" subtitle="Photo gallery, registrations & certificates" />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((e) => (
          <Card key={e.id} className="group cursor-pointer overflow-hidden transition-shadow hover:shadow-card-hover" onClick={() => setOpen(e)}>
            <div className={`relative flex h-40 items-end bg-gradient-to-br ${grad(e.cover)} p-4`}>
              <ImageIcon className="absolute right-3 top-3 h-5 w-5 text-white/50" />
              <Badge className="bg-surface/25 text-white">{e.category}</Badge>
            </div>
            <CardContent className="p-4">
              <p className="font-semibold text-content">{e.title}</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                <CalendarDays className="h-3.5 w-3.5" /> {prettyDate(e.date)}
              </p>
              <p className="mt-2 line-clamp-2 text-sm text-muted">{e.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Event detail */}
      <Dialog open={!!open} onClose={() => setOpen(null)} className="max-w-2xl">
        {open && (
          <>
            <div className={`flex h-40 items-end bg-gradient-to-br ${grad(open.cover)} p-5`}>
              <div>
                <Badge className="bg-surface/25 text-white">{open.category}</Badge>
                <h2 className="mt-1 text-2xl font-bold text-white">{open.title}</h2>
              </div>
            </div>
            <DialogBody>
              <p className="flex items-center gap-2 text-sm text-muted">
                <CalendarDays className="h-4 w-4" /> {prettyDate(open.date)}
                <MapPin className="ml-2 h-4 w-4" /> School Campus
              </p>
              <p className="mt-3 text-sm text-muted">{open.description}</p>

              {/* Mini gallery (placeholder tiles) */}
              <div className="mt-4 grid grid-cols-4 gap-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className={`aspect-square rounded-lg bg-gradient-to-br ${grad(open.cover)} opacity-${i % 2 ? '70' : '90'}`} />
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {registered[open.id] ? (
                  <Badge tone="paid" className="gap-1 px-3 py-1.5"><CheckCircle2 className="h-4 w-4" /> Registered</Badge>
                ) : (
                  ['student', 'parent'].includes(view) ? (
                    <Button
                      onClick={() => {
                        setRegistered((r) => ({ ...r, [open.id]: true }))
                        toast.push({ variant: 'success', title: 'Registered', message: `${student?.name} registered for ${open.title}.` })
                      }}
                    >
                      Register {student?.name.split(' ')[0]}
                    </Button>
                  ) : (
                    <Button variant="outline">Manage Registrations</Button>
                  )
                )}
                {['student', 'parent'].includes(view) && (
                  <Button variant="outline" onClick={() => setCert(open)}>
                    <Award className="h-4 w-4" /> Participation Certificate
                  </Button>
                )}
              </div>
            </DialogBody>
          </>
        )}
      </Dialog>

      {/* Certificate (shared template) */}
      <Dialog open={!!cert} onClose={() => setCert(null)} className="max-w-3xl">
        {cert && (
          <>
            <DialogHeader><DialogTitle>Certificate Preview</DialogTitle></DialogHeader>
            <DialogBody>
              <CertificateTemplate
                recipient={student?.name || 'Student'}
                title="Certificate of Participation"
                reason={`for enthusiastic participation in ${cert.title} held at OM Public School.`}
                date={cert.date}
                signatory="Principal"
              />
            </DialogBody>
          </>
        )}
      </Dialog>
    </Page>
  )
}
