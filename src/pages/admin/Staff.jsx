import { useState, useMemo } from 'react'
import { GraduationCap, Search, Phone, Mail, Plus } from 'lucide-react'
import { Page, PageHeader, StatCard } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { useStore, getTeachers } from '@/lib/dataStore'
import { useToast } from '@/components/ui/toast'

export function Staff() {
  const version = useStore((_, v) => v)
  const toast = useToast()
  const [q, setQ] = useState('')

  const teachers = getTeachers()
  const rows = useMemo(() => {
    const query = q.trim().toLowerCase()
    return teachers.filter((t) => !query || t.name.toLowerCase().includes(query) || t.subject.toLowerCase().includes(query))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, version])

  const avgExp = Math.round(teachers.reduce((a, t) => a + t.experience, 0) / teachers.length)

  return (
    <Page>
      <PageHeader
        title="Staff Management"
        subtitle="Teaching staff, subjects & assignments"
        actions={
          <Button onClick={() => toast.push({ variant: 'info', title: 'Add Staff', message: 'Staff onboarding form (demo).' })}>
            <Plus className="h-4 w-4" /> Add Staff
          </Button>
        }
      />

      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        <StatCard icon={GraduationCap} tone="brand" label="Teaching Staff" value={teachers.length} />
        <StatCard icon={GraduationCap} tone="paid" label="Subjects Covered" value={new Set(teachers.map((t) => t.subject)).size} />
        <StatCard icon={GraduationCap} tone="upcoming" label="Avg Experience" value={`${avgExp} yrs`} />
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>All Staff</CardTitle>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name / subject…" className="w-56 pl-9" />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Name</TH>
                <TH>Subject</TH>
                <TH>Classes</TH>
                <TH>Experience</TH>
                <TH>Contact</TH>
              </TR>
            </THead>
            <TBody>
              {rows.map((t) => (
                <TR key={t.id}>
                  <TD>
                    <div className="flex items-center gap-3">
                      <Avatar name={t.name} size="sm" />
                      <span className="font-medium text-content">{t.name}</span>
                    </div>
                  </TD>
                  <TD><Badge tone="brand">{t.subject}</Badge></TD>
                  <TD className="text-muted">{t.classes.join(', ')}</TD>
                  <TD className="text-content">{t.experience} yrs</TD>
                  <TD>
                    <div className="flex flex-col text-xs text-muted">
                      <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {t.phone}</span>
                      <span className="flex items-center gap-1"><Mail className="h-3 w-3" /> {t.email}</span>
                    </div>
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </Page>
  )
}
