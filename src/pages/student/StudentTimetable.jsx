import { Page, PageHeader } from '@/components/shared/Page'
import { Timetable } from '@/components/shared/Timetable'

export function StudentTimetable() {
  return (
    <Page>
      <PageHeader title="Timetable" subtitle="Your weekly class schedule" />
      <Timetable />
    </Page>
  )
}
