import { Page, PageHeader } from '@/components/shared/Page'
import { IDCard } from '@/components/shared/IDCard'
import { DEMO_IDENTITY } from '@/context/DemoContext'
import { getStudent } from '@/lib/dataStore'

export function StudentId() {
  const student = getStudent(DEMO_IDENTITY.student)
  return (
    <Page>
      <PageHeader title="Digital ID Card" subtitle="Your school identity" />
      <div className="flex justify-center py-4">
        <IDCard student={student} role="Student" />
      </div>
    </Page>
  )
}
