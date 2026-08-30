import { useState } from 'react'
import { Sparkles, Brain, TrendingDown, Palette } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Tabs } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { InstituteBrain } from '@/modules/beyond/InstituteBrain'
import { RiskPredictor } from '@/modules/beyond/RiskPredictor'
import { WhiteLabel } from '@/modules/beyond/WhiteLabel'

const TABS = [
  { key: 'brain', label: 'Institute Brain', icon: Brain },
  { key: 'risk', label: 'Fee Default Predictor', icon: TrendingDown },
  { key: 'whitelabel', label: 'White-Label', icon: Palette },
]

export function Beyond() {
  const [tab, setTab] = useState('brain')
  return (
    <Page>
      <PageHeader
        title={
          <span className="flex items-center gap-2">
            AI Buddy
            <Badge tone="brand" className="gap-1"><Sparkles className="h-3 w-3" /> Your AI assistant</Badge>
          </span>
        }
        subtitle="Ask about fees, attendance, risk & admissions — your data answers in plain language"
        actions={<Tabs tabs={TABS} value={tab} onChange={setTab} />}
      />

      {tab === 'brain' && (
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2"><InstituteBrain /></div>
          <div className="space-y-4">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <h3 className="text-sm font-semibold text-content">Ask it anything</h3>
              <p className="mt-1 text-sm text-muted">
                The Institute Brain reads your live data — fees, attendance, risk, admissions — and
                answers in plain language. No dashboards to hunt through.
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {['“How many students have overdue fees?”', '“Who is most at risk of leaving?”', '“What’s our collection rate?”'].map((q) => (
                  <li key={q} className="rounded-lg bg-surface-2 px-3 py-2 italic">{q}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {tab === 'risk' && <RiskPredictor />}
      {tab === 'whitelabel' && <WhiteLabel />}
    </Page>
  )
}
