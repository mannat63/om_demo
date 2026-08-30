import { Link } from 'react-router-dom'
import { BarChart3 } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Button } from '@/components/ui/button'
import { ReportCard } from '@/components/shared/ReportCard'
import { DEMO_IDENTITY } from '@/context/DemoContext'

export function StudentResults() {
  return (
    <Page>
      <PageHeader
        title="Results"
        subtitle="Exam-wise marks & grades"
        actions={
          <Link to="/student/performance">
            <Button variant="outline"><BarChart3 className="h-4 w-4" /> Performance graph</Button>
          </Link>
        }
      />
      <ReportCard studentId={DEMO_IDENTITY.student} />
    </Page>
  )
}
