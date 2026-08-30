import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Users, TrendingUp, Wallet, AlertTriangle, LayoutDashboard, Bus, GraduationCap,
  UserPlus, ArrowUpRight, ArrowRight,
} from 'lucide-react'
import { Page, PageHeader, StatCard } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs } from '@/components/ui/tabs'
import { Avatar } from '@/components/shared/Avatar'
import { OverdueBadge } from '@/components/shared/OverdueBadge'
import { InsightsPanel } from '@/components/shared/InsightsPanel'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table'
import {
  FeeCollectionChart, AttendanceTrendChart, BatchPerformanceChart, FeeStatusDonut,
} from '@/components/charts/Charts'
import { computeAnalytics } from '@/lib/analytics'
import { useStore, getTeachers, getAdmissions, getBusRoutes } from '@/lib/dataStore'
import { formatINR } from '@/lib/utils'
import {
  ActionCards, SmartInsights, QuickActions, ClassHeatmap, ActivityFeedPanel,
} from '@/modules/admin/DashboardWidgets'

const TABS = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'transport', label: 'Transport', icon: Bus },
  { key: 'staff', label: 'Staff', icon: GraduationCap },
  { key: 'admission', label: 'Admission', icon: UserPlus },
]

export function AdminDashboard() {
  const [tab, setTab] = useState('overview')
  const version = useStore((_, v) => v)
  const a = useMemo(() => computeAnalytics(), [version])

  return (
    <Page>
      <PageHeader
        title="Analytics Dashboard"
        subtitle="Live overview of academics, finance and operations."
        actions={<Tabs tabs={TABS} value={tab} onChange={setTab} />}
      />

      <InsightsPanel view="admin" />

      {tab === 'overview' && <Overview a={a} />}
      {tab === 'transport' && <TransportTab />}
      {tab === 'staff' && <StaffTab />}
      {tab === 'admission' && <AdmissionTab />}
    </Page>
  )
}

function Overview({ a }) {
  const targetYear = 3400000 // ₹34L annual target (demo)
  const rate = Math.round((a.collected / targetYear) * 100)
  return (
    <div className="space-y-4 md:space-y-5">
      {/* SECTION 1 — Action cards */}
      <ActionCards a={a} />

      {/* SECTION 2 — Insights · Fee chart · Quick actions */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5"><SmartInsights a={a} /></div>
        <div className="lg:col-span-4">
          <Card className="flex h-full flex-col">
            <CardHeader><CardTitle>Fee Collection Trend</CardTitle></CardHeader>
            <CardContent className="flex flex-1 flex-col">
              <div className="h-[260px] w-full"><FeeCollectionChart data={a.feeCollection} /></div>
              <p className="mt-3 text-sm text-content">
                <span className="font-semibold">{formatINR(a.collected)}</span> collected of {formatINR(targetYear)} target —{' '}
                <span className="font-semibold">{rate}%</span> collection rate
              </p>
              <p className="mt-0.5 text-xs font-medium text-status-paid">▲ ₹2.1L vs same period last year</p>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-3"><QuickActions a={a} /></div>
      </div>

      {/* SECTION 3 — Class heatmap · Live activity */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7"><ClassHeatmap a={a} /></div>
        <div className="lg:col-span-5"><ActivityFeedPanel /></div>
      </div>

      {/* Analytics charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader><CardTitle>Attendance Trend</CardTitle></CardHeader>
          <CardContent><div className="h-[240px] w-full"><AttendanceTrendChart data={a.attendanceTrend} /></div></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Fee Status</CardTitle></CardHeader>
          <CardContent><div className="flex h-[240px] w-full items-center justify-center"><FeeStatusDonut data={a.feeStatusDonut} /></div></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Batch Performance</CardTitle></CardHeader>
          <CardContent><div className="h-[240px] w-full"><BatchPerformanceChart data={a.batchPerf} /></div></CardContent>
        </Card>
      </div>
    </div>
  )
}

function TransportTab() {
  const routes = getBusRoutes()
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard icon={Bus} label="Active Routes" value={routes.length} tone="brand" />
        <StatCard icon={Users} label="Students on Transport" value="182" tone="slate" />
        <StatCard icon={TrendingUp} label="On-time Rate" value="97%" tone="paid" />
      </div>
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Fleet Status</CardTitle>
          <Link to="/admin/transport" className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline">
            View routes <ArrowRight className="h-3 w-3" />
          </Link>
        </CardHeader>
        <CardContent>
          <Table>
            <THead><TR><TH>Route</TH><TH>Bus No.</TH><TH>Driver</TH><TH>Status</TH></TR></THead>
            <TBody>
              {routes.map((r) => (
                <TR key={r.id}>
                  <TD className="font-medium text-content">{r.route_name}</TD>
                  <TD>{r.bus_no}</TD>
                  <TD className="text-muted">{r.driver_name}</TD>
                  <TD><Badge tone="paid">On route</Badge></TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

function StaffTab() {
  const teachers = getTeachers()
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard icon={GraduationCap} label="Teaching Staff" value={teachers.length} tone="brand" />
        <StatCard icon={Users} label="Support Staff" value="14" tone="slate" />
        <StatCard icon={TrendingUp} label="Avg Experience" value="8.8 yrs" tone="paid" />
      </div>
      <Card>
        <CardHeader><CardTitle>Teaching Staff</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <THead><TR><TH>Name</TH><TH>Subject</TH><TH>Experience</TH><TH>Classes</TH></TR></THead>
            <TBody>
              {teachers.map((t) => (
                <TR key={t.id}>
                  <TD>
                    <div className="flex items-center gap-2">
                      <Avatar name={t.name} size="sm" />
                      <span className="font-medium text-content">{t.name}</span>
                    </div>
                  </TD>
                  <TD>{t.subject}</TD>
                  <TD className="text-muted">{t.experience} yrs</TD>
                  <TD className="text-muted">{t.classes.join(', ')}</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

function AdmissionTab() {
  const admissions = getAdmissions()
  const counts = admissions.reduce((m, a) => ((m[a.status] = (m[a.status] || 0) + 1), m), {})
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <StatCard icon={UserPlus} label="New Enquiries" value={counts['Enquiry'] || 0} tone="brand" />
        <StatCard icon={LayoutDashboard} label="In Review" value={counts['Document Review'] || 0} tone="upcoming" />
        <StatCard icon={Users} label="Interviews" value={counts['Interview'] || 0} tone="slate" />
        <StatCard icon={TrendingUp} label="Approved" value={counts['Approved'] || 0} tone="paid" />
      </div>
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Recent Applications</CardTitle>
          <Link to="/admin/admissions" className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline">
            Manage <ArrowRight className="h-3 w-3" />
          </Link>
        </CardHeader>
        <CardContent>
          <Table>
            <THead><TR><TH>Applicant</TH><TH>Class</TH><TH>Submitted</TH><TH>Status</TH></TR></THead>
            <TBody>
              {admissions.map((ad) => (
                <TR key={ad.id}>
                  <TD className="font-medium text-content">{ad.applicant_name}</TD>
                  <TD className="text-muted">{ad.class_applied}</TD>
                  <TD className="text-muted">{ad.submitted_date}</TD>
                  <TD>
                    <Badge tone={ad.status === 'Approved' ? 'paid' : ad.status === 'Enquiry' ? 'neutral' : 'upcoming'}>
                      {ad.status}
                    </Badge>
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
