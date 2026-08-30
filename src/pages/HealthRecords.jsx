import { useDemo, DEMO_IDENTITY } from '@/context/DemoContext'
import { useStore, getStudent } from '@/lib/dataStore'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardContent } from '@/components/ui/card'
import { HeartPulse, AlertTriangle, Phone, Stethoscope, Syringe } from 'lucide-react'
import { ChildSwitcher } from '@/modules/parent/ChildSwitcher'
import { Badge } from '@/components/ui/badge'

export function HealthRecords() {
  const { view, activeChildId } = useDemo()
  
  // Resolve which student we're looking at based on the view
  const studentId = view === 'parent' ? activeChildId : DEMO_IDENTITY.student
  const student = useStore(() => getStudent(studentId))

  if (!student) return null
  const health = student.health || {}

  return (
    <Page>
      <PageHeader title="Health Records" subtitle="Medical profile and emergency contacts" />
      {view === 'parent' && <ChildSwitcher />}

      <div className="grid gap-5 sm:grid-cols-2">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-status-paid-bg text-status-paid">
              <HeartPulse className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted">Blood Group</p>
              <p className="text-lg font-bold text-content">{health.blood_group || 'N/A'}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-status-overdue-bg text-status-overdue">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted">Active Allergies</p>
              <div className="mt-1">
                {health.allergies === 'None' ? (
                  <p className="text-sm font-medium text-content">No known allergies</p>
                ) : (
                  <Badge tone="overdue">{health.allergies}</Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-500/10 text-brand-600">
              <Phone className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted">Emergency Contact</p>
              <p className="text-lg font-bold text-content">{health.emergency_contact || 'N/A'}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600">
              <Syringe className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted">Vaccination Status</p>
              <p className="text-lg font-bold text-content">{health.vaccination_status || 'N/A'}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="sm:col-span-2">
          <CardContent className="flex items-start gap-4 p-5">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
              <Stethoscope className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted">Medical History & Conditions</p>
              <p className="mt-1 text-base text-content">{health.medical_history || 'N/A'}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Page>
  )
}
