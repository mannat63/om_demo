import { ShieldCheck, Lock, CreditCard, KeyRound, DatabaseBackup, ScrollText, Check } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardContent } from '@/components/ui/card'

// §4.12 — static slide. Present verbally; don't burn demo time clicking.
const FEATURES = [
  { icon: KeyRound, name: 'Role-Based Access Control', desc: 'Admin, teacher, parent and student roles with granular, least-privilege permissions.' },
  { icon: CreditCard, name: 'Secure Payment Gateway', desc: 'PCI-DSS compliant payments via Razorpay — no card data ever touches our servers.' },
  { icon: Lock, name: 'Data Encryption', desc: 'TLS 1.3 in transit and AES-256 at rest for all student and financial records.' },
  { icon: DatabaseBackup, name: 'Backup & Recovery', desc: 'Automated daily backups with point-in-time recovery and geo-redundant storage.' },
  { icon: ScrollText, name: 'Audit Logs', desc: 'Every sensitive action is logged with user, timestamp and IP for full traceability.' },
  { icon: ShieldCheck, name: 'Compliance Ready', desc: 'Built to align with data-protection norms; RLS isolation per institute instance.' },
]

export function Security() {
  return (
    <Page>
      <PageHeader title="Security & Compliance" subtitle="Enterprise-grade protection for your school's data" />

      {/* Hero band */}
      <Card className="mb-5 overflow-hidden">
        <div className="flex flex-col items-center gap-3 bg-surface-2 px-6 py-8 text-center text-content">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-accent-soft text-accent">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h2 className="text-2xl font-bold">Your data is safe with us</h2>
          <p className="max-w-xl text-sm text-muted">
            Every institute runs in an isolated instance with bank-grade security controls,
            continuous backups and a full audit trail.
          </p>
        </div>
      </Card>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => {
          const Icon = f.icon
          return (
            <Card key={f.name}>
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-status-paid-bg text-status-paid">
                    <Icon className="h-5 w-5" />
                  </div>
                  <Check className="ml-auto h-5 w-5 text-status-paid" />
                </div>
                <h3 className="mt-3 font-semibold text-content">{f.name}</h3>
                <p className="mt-1 text-sm text-muted">{f.desc}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </Page>
  )
}
