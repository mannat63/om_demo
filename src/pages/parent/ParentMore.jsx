import { Link } from 'react-router-dom'
import { MessageSquare, Heart, HeartPulse, BookOpen, ArrowRight } from 'lucide-react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { ChildSwitcher, useActiveChild } from '@/modules/parent/ChildSwitcher'
import { getTeacher } from '@/lib/dataStore'

export function ParentMore() {
  const child = useActiveChild()
  const teacher = getTeacher('t1')

  return (
    <Page>
      <PageHeader title="More" subtitle="Teacher chat, behaviour, health & library" />
      <ChildSwitcher />

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Teacher chat (static sample thread) */}
        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <MessageSquare className="h-4 w-4 text-accent" />
            <CardTitle>Chat with {teacher.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-end gap-2">
              <Avatar name={teacher.name} size="sm" />
              <div className="max-w-[75%] rounded-2xl rounded-bl-sm bg-surface-2 px-3 py-2 text-sm text-content">
                {child.name.split(' ')[0]} did really well in today's Math quiz — 18/20! 👏
              </div>
            </div>
            <div className="flex items-end justify-end gap-2">
              <div className="max-w-[75%] rounded-2xl rounded-br-sm bg-accent px-3 py-2 text-sm text-accent-fg">
                That's wonderful to hear, thank you for the update!
              </div>
            </div>
            <div className="flex items-end gap-2">
              <Avatar name={teacher.name} size="sm" />
              <div className="max-w-[75%] rounded-2xl rounded-bl-sm bg-surface-2 px-3 py-2 text-sm text-content">
                Please ensure the Ohm's Law lab report is submitted by Friday. 🙂
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <input disabled placeholder="Type a message… (demo)" className="flex-1 rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-muted" />
              <Badge tone="neutral" className="self-center">Sample</Badge>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-5">
          {/* Behaviour */}
          <Card>
            <CardHeader className="flex-row items-center gap-2">
              <Heart className="h-4 w-4 text-accent" />
              <CardTitle>Behaviour Report</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between rounded-xl border border-line p-3">
                <div>
                  <p className="text-sm font-medium text-content">Helped a classmate during group work</p>
                  <p className="text-xs text-muted">Noted by {teacher.name} · 21 Jul 2026</p>
                </div>
                <Badge tone="paid">Positive</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Health */}
          <Card>
            <CardHeader className="flex-row items-center gap-2">
              <HeartPulse className="h-4 w-4 text-accent" />
              <CardTitle>Health Record</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                <div className="rounded-xl bg-surface-2 p-3">
                  <p className="text-xs text-muted">Blood Group</p>
                  <p className="font-bold text-content">{child.blood_group}</p>
                </div>
                <div className="rounded-xl bg-surface-2 p-3">
                  <p className="text-xs text-muted">Height</p>
                  <p className="font-bold text-content">152 cm</p>
                </div>
                <div className="rounded-xl bg-surface-2 p-3">
                  <p className="text-xs text-muted">Last Checkup</p>
                  <p className="font-bold text-content">Jun 2026</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Library link */}
          <Link to="/admin/library">
            <Card className="transition-shadow hover:shadow-card-hover">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-soft text-accent">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-content">Library Status</p>
                  <p className="text-xs text-muted">Issued books & due dates</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted" />
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </Page>
  )
}
