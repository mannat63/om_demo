import { Page, PageHeader } from '@/components/shared/Page'
import { ReportCard } from '@/components/shared/ReportCard'
import { DEMO_IDENTITY } from '@/context/DemoContext'

export function StudentPerformance() {
  return (
    <Page>
      <PageHeader title="Performance" subtitle="Your subject-wise trend across exams" />
      <ReportCard studentId={DEMO_IDENTITY.student} />
    </Page>
  )
}
