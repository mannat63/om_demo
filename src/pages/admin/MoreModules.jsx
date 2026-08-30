import { Wallet, Users2, Boxes, FileText, ArrowUpRight } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

// §4.4 🟡 — these modules exist in the platform; full flows are out of scope for
// today's demo. Present verbally: "these are built, we didn't wire the full flow."
const MODULES = [
  { icon: Wallet, name: 'Payroll', desc: 'Salary structures, payslips, TDS & bank disbursement for all staff.', points: ['Auto payslip generation', 'PF / ESI / TDS handling', 'Bulk bank transfer file'] },
  { icon: Users2, name: 'HR Management', desc: 'Staff records, leave balances, appraisals and recruitment pipeline.', points: ['Leave & attendance', 'Appraisal cycles', 'Document vault'] },
  { icon: Boxes, name: 'Inventory & Assets', desc: 'Track lab equipment, furniture, books and consumables across campuses.', points: ['Stock in / out', 'Low-stock alerts', 'Vendor & purchase orders'] },
  { icon: FileText, name: 'Document Management', desc: 'Central store for TCs, certificates, ID proofs and official records.', points: ['Secure e-vault', 'Bulk certificate issue', 'Version history'] },
]

export function MoreModules() {
  return (
    <Page>
      <PageHeader
        title="More Modules"
        subtitle="Additional operational modules included in the platform"
      />

      <div className="mb-5 rounded-xl border border-accent bg-accent-soft/50 p-4 text-sm text-muted">
        These modules are part of the full platform. For today's demo we focused the build on the
        parent-facing and finance workflows — the flows below are available on request.
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {MODULES.map((m) => {
          const Icon = m.icon
          return (
            <Card key={m.name}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-6 w-6" />
                  </div>
                  <Badge tone="neutral">Available</Badge>
                </div>
                <h3 className="mt-4 text-lg font-bold text-content">{m.name}</h3>
                <p className="mt-1 text-sm text-muted">{m.desc}</p>
                <ul className="mt-3 space-y-1.5">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-muted">
                      <ArrowUpRight className="h-3.5 w-3.5 text-accent" /> {p}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </Page>
  )
}
