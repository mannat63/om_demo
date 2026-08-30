import { Page, PageHeader } from '@/components/shared/Page'
import { TestGenerator } from '@/modules/lms/TestGenerator'
import { DEMO_IDENTITY } from '@/context/DemoContext'
import { getTeacher } from '@/lib/dataStore'

export function TeacherTestGen() {
  const teacher = getTeacher(DEMO_IDENTITY.teacher)
  return (
    <Page>
      <PageHeader
        title="Test Generator"
        subtitle="Create an online auto-graded test, or generate a printable paper"
      />
      <TestGenerator classes={teacher.classes} />
    </Page>
  )
}
