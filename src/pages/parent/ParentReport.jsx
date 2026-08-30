import { Page, PageHeader } from '@/components/shared/Page'
import { ChildSwitcher, useActiveChild } from '@/modules/parent/ChildSwitcher'
import { ReportCard } from '@/components/shared/ReportCard'

export function ParentReport() {
  const child = useActiveChild()
  return (
    <Page>
      <PageHeader title="Report Card" subtitle="Subject-wise performance across exams" />
      <ChildSwitcher />
      <ReportCard studentId={child.id} />
    </Page>
  )
}
