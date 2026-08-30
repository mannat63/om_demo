import { Page, PageHeader } from '@/components/shared/Page'
import { TransportTracking } from '@/modules/transport/TransportTracking'

// Shared by Admin (/admin/transport) and Parent (/parent/transport).
export function Transport() {
  return (
    <Page>
      <PageHeader
        title="Transport"
        subtitle="Routes, stop timings, driver details & contacts"
      />
      <TransportTracking />
    </Page>
  )
}
