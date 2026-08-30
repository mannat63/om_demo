import { Page, PageHeader } from '@/components/shared/Page'
import { ChildSwitcher, useActiveChild } from '@/modules/parent/ChildSwitcher'
import { IDCard } from '@/components/shared/IDCard'

export function ParentId() {
  const child = useActiveChild()
  return (
    <Page>
      <PageHeader title="Digital ID Card" subtitle="Tap-and-go identity for gate, library & transport" />
      <ChildSwitcher />
      <div className="flex justify-center py-4">
        <IDCard student={child} role="Student" />
      </div>
    </Page>
  )
}
