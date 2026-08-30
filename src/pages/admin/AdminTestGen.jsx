import { Page, PageHeader } from '@/components/shared/Page'
import { TestGenerator } from '@/modules/lms/TestGenerator'
import { BATCHES } from '@/lib/mockData'

export function AdminTestGen() {
  return (
    <Page>
      <PageHeader
        title="Test Generator"
        subtitle="Create online tests for any class, or generate printable papers"
      />
      <TestGenerator classes={BATCHES} />
    </Page>
  )
}
