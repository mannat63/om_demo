import { Page, PageHeader } from '@/components/shared/Page'
import { ChildSwitcher } from '@/modules/parent/ChildSwitcher'
import { LeaveApplicationForm } from '@/components/shared/LeaveApplicationForm'

export function ParentLeave() {
  return (
    <Page>
      <PageHeader title="Leave Application" subtitle="Request leave for your child" />
      <ChildSwitcher />
      <div className="max-w-2xl">
        <LeaveApplicationForm who="student" reasonsFor="child" />
      </div>
    </Page>
  )
}
