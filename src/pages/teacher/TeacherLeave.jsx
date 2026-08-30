import { Page, PageHeader } from '@/components/shared/Page'
import { LeaveApplicationForm } from '@/components/shared/LeaveApplicationForm'

export function TeacherLeave() {
  return (
    <Page>
      <PageHeader title="Leave Application" subtitle="Apply for leave — routed to the Principal" />
      <div className="max-w-2xl">
        <LeaveApplicationForm who="teacher" reasonsFor="teacher" />
      </div>
    </Page>
  )
}
