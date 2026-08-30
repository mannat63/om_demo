import { useState, useMemo } from 'react'
import { BookOpen, Search, Library as LibIcon } from 'lucide-react'
import { Page, PageHeader, StatCard } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table'
import { OverdueBadge } from '@/components/shared/OverdueBadge'
import { Badge } from '@/components/ui/badge'
import { DEMO_IDENTITY } from '@/context/DemoContext'
import { useStore, getBooks, toggleBook, getStudent } from '@/lib/dataStore'
import { prettyDate, daysBetween, today } from '@/lib/utils'

export function Library() {
  const version = useStore((_, v) => v)
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')

  const books = getBooks()
  const categories = ['All', ...new Set(books.map((b) => b.category))]

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase()
    return books.filter(
      (b) =>
        (cat === 'All' || b.category === cat) &&
        (!query || b.title.toLowerCase().includes(query) || b.author.toLowerCase().includes(query)),
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, cat, version])

  const issued = books.filter((b) => b.status === 'issued').length
  const overdue = books.filter((b) => b.status === 'issued' && b.due_date && daysBetween(b.due_date, today()) > 0).length

  return (
    <Page>
      <PageHeader title="Library" subtitle="Catalogue, issue & return, fines" />

      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        <StatCard icon={LibIcon} tone="brand" label="Total Books" value={books.length} sub={`${categories.length - 1} categories`} />
        <StatCard icon={BookOpen} tone="upcoming" label="Issued" value={issued} />
        <StatCard icon={BookOpen} tone="overdue" label="Overdue" value={overdue} sub="Fine ₹5/day" />
      </div>

      <Card>
        <CardHeader className="flex-row flex-wrap items-center justify-between gap-3">
          <CardTitle>Book Catalogue</CardTitle>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title or author…" className="w-56 pl-9" />
            </div>
            <div className="hidden gap-1 rounded-lg bg-surface-2 p-0.5 md:flex">
              {categories.slice(0, 5).map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${cat === c ? 'bg-surface text-accent shadow-sm' : 'text-muted'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Title</TH>
                <TH>Author</TH>
                <TH>Category</TH>
                <TH>Issued To</TH>
                <TH>Due</TH>
                <TH>Status</TH>
                <TH className="text-right">Action</TH>
              </TR>
            </THead>
            <TBody>
              {rows.map((b) => {
                const overdueDays = b.due_date ? Math.max(0, daysBetween(b.due_date, today())) : 0
                const student = b.issued_to ? getStudent(b.issued_to) : null
                return (
                  <TR key={b.id}>
                    <TD className="font-medium text-content">{b.title}</TD>
                    <TD className="text-muted">{b.author}</TD>
                    <TD><Badge tone="neutral">{b.category}</Badge></TD>
                    <TD className="text-muted">{student ? student.name : '—'}</TD>
                    <TD className="text-muted">{b.due_date ? prettyDate(b.due_date) : '—'}</TD>
                    <TD>
                      {b.status === 'issued' && overdueDays > 0
                        ? <OverdueBadge status="overdue" daysOverdue={overdueDays} />
                        : <OverdueBadge status={b.status} />}
                    </TD>
                    <TD className="text-right">
                      <Button
                        size="sm"
                        variant={b.status === 'available' ? 'default' : 'outline'}
                        // Issue to the demo student so it reflects in the Parent view.
                        onClick={() => toggleBook(b.id, DEMO_IDENTITY.student)}
                      >
                        {b.status === 'available' ? 'Issue' : 'Return'}
                      </Button>
                    </TD>
                  </TR>
                )
              })}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </Page>
  )
}
