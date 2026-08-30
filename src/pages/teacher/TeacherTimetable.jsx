import { Page, PageHeader } from '@/components/shared/Page'
import { Timetable } from '@/components/shared/Timetable'

export function TeacherTimetable() {
  return (
    <Page>
      <PageHeader title="Timetable" subtitle="Your weekly teaching schedule" />
      <Timetable />
    </Page>
  )
}
