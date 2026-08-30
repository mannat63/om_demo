import { useState } from 'react'
import {
  Bus, MapPin, Clock, Phone, User, ShieldAlert, Bell, Route as RouteIcon,
  School, Building2, Wallet, Flag, Users, Home,
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/shared/Avatar'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table'
import { useToast } from '@/components/ui/toast'
import { useDemo, DEMO_IDENTITY } from '@/context/DemoContext'
import { ChildSwitcher, useActiveChild } from '@/modules/parent/ChildSwitcher'
import { getBusRoutes, getInstitute, getStudentProfile, getRouteForStudent } from '@/lib/dataStore'

/**
 * Transport — role-aware (no GPS / no live map).
 *   • Admin / Teacher → FLEET view: every route, drivers, a management table.
 *   • Parent / Student → PERSONAL view: only their own assigned bus & driver.
 */
export function TransportTracking() {
  const { view } = useDemo()
  if (view === 'parent') return <PersonalTransport parent />
  if (view === 'student') return <PersonalTransport />
  return <FleetTransport />
}

/* ───────────────────────── Admin / Teacher: fleet ───────────────────────── */
function FleetTransport() {
  const routes = getBusRoutes()
  const inst = getInstitute()
  const toast = useToast()
  const [activeId, setActiveId] = useState(routes[0].id)
  const route = routes.find((r) => r.id === activeId) || routes[0]

  const notifyRoute = () =>
    toast.push({
      variant: 'bus', app: inst.name,
      title: `Notification sent — ${routeShort(route)}`,
      message: `Parents on ${route.bus_no} alerted for today's schedule.`,
      duration: 6000,
    })

  return (
    <div className="space-y-5">
      {/* Fleet overview table — the management view */}
      <Card>
        <CardHeader className="flex-row items-center gap-2">
          <Bus className="h-4 w-4 text-accent" />
          <CardTitle>Fleet Overview</CardTitle>
          <Badge tone="neutral" className="ml-auto">{routes.length} routes</Badge>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <THead><TR><TH>Route</TH><TH>Bus No.</TH><TH>Driver</TH><TH>Contact</TH><TH className="text-center">Stops</TH><TH className="text-right">Action</TH></TR></THead>
              <TBody>
                {routes.map((r) => (
                  <TR key={r.id} className={r.id === activeId ? 'bg-accent-soft/40' : ''}>
                    <TD className="font-medium text-content">{routeShort(r)}</TD>
                    <TD className="text-muted tnum">{r.bus_no}</TD>
                    <TD className="text-muted">{r.driver_name}</TD>
                    <TD><a href={`tel:${r.driver_phone.replace(/\s/g, '')}`} className="text-accent">{r.driver_phone}</a></TD>
                    <TD className="text-center tnum">{r.stops.length}</TD>
                    <TD className="text-right">
                      <Button size="sm" variant={r.id === activeId ? 'default' : 'outline'} onClick={() => setActiveId(r.id)}>View</Button>
                    </TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Selected route detail */}
      <div className="grid gap-5 lg:grid-cols-3">
        <RouteTimeline route={route} className="lg:col-span-2" />
        <div className="space-y-5">
          <DriverCard route={route} onNotify={notifyRoute} notifyLabel="Notify parents on this route" />
          <EmergencyCard inst={inst} />
        </div>
      </div>

      <SchoolContacts inst={inst} />
    </div>
  )
}

/* ───────────────────────── Parent / Student: personal ────────────────────── */
function PersonalTransport({ parent = false }) {
  const inst = getInstitute()
  const toast = useToast()
  // Parent uses the active child; student is themselves. (Hook called
  // unconditionally; its value is only used in the parent view.)
  const activeChild = useActiveChild()
  const studentId = parent ? activeChild?.id : DEMO_IDENTITY.student
  const profile = getStudentProfile(studentId)
  const assigned = getRouteForStudent(studentId)
  const usesBus = profile?.transport?.mode === 'School Bus' && assigned

  const notify = () =>
    toast.push({
      variant: 'bus', app: inst.name,
      title: 'Bus reminder set',
      message: `You'll be alerted before ${assigned.route.bus_no} reaches ${assigned.stop.name}.`,
      duration: 6000,
    })

  return (
    <div className="space-y-5">
      {parent && <ChildSwitcher />}

      {usesBus ? (
        <>
          <div className="flex items-center gap-2 rounded-xl border border-line bg-surface-2/50 px-4 py-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg accent-gradient text-accent-fg"><Bus className="h-4 w-4" /></div>
            <div>
              <p className="text-sm font-semibold text-content">{profile.name}'s Bus — {assigned.route.bus_no}</p>
              <p className="text-xs text-muted">Boards at <span className="font-medium text-content">{assigned.stop.name}</span> · {assigned.stop.time}</p>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            <RouteTimeline route={assigned.route} highlight={assigned.stop.name} className="lg:col-span-2" />
            <div className="space-y-5">
              <DriverCard route={assigned.route} onNotify={notify} notifyLabel="Remind me before pickup" />
              <EmergencyCard inst={inst} />
            </div>
          </div>
        </>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-10 text-center">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent"><Home className="h-6 w-6" /></div>
            <p className="font-semibold text-content">{profile?.name} uses own transport</p>
            <p className="max-w-sm text-sm text-muted">No school bus is assigned. To opt in to school transport, contact the transport desk below.</p>
          </CardContent>
        </Card>
      )}

      <SchoolContacts inst={inst} />
    </div>
  )
}

/* ───────────────────────── Shared building blocks ────────────────────────── */
function routeShort(r) {
  return r.route_name.split('—')[0].trim()
}

function RouteTimeline({ route, highlight, className = '' }) {
  const firstStop = route.stops[0]
  const lastStop = route.stops[route.stops.length - 1]
  return (
    <Card className={className}>
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <RouteIcon className="h-4 w-4 text-accent" />
          <CardTitle>{route.route_name}</CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="brand">{route.bus_no}</Badge>
          <Badge tone="neutral">{route.stops.length} stops</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Summary icon={Clock} label="First pickup" value={firstStop.time} />
          <Summary icon={School} label="Reaches school" value={lastStop.time} />
          <Summary icon={MapPin} label="Total stops" value={String(route.stops.length)} />
        </div>

        <ol className="relative ml-2 space-y-5 border-l border-line pl-6">
          {route.stops.map((s, i) => {
            const isSchool = i === route.stops.length - 1
            const isMine = highlight && s.name === highlight
            return (
              <li key={s.name} className="relative">
                <span className={`absolute -left-[31px] grid h-6 w-6 place-items-center rounded-full ring-4 ring-surface ${
                  isSchool || isMine ? 'accent-gradient text-accent-fg' : 'bg-surface-2 text-accent'
                }`}>
                  {isSchool ? <Flag className="h-3 w-3" /> : isMine ? <MapPin className="h-3 w-3" /> : <span className="text-[11px] font-bold">{i + 1}</span>}
                </span>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className={`text-sm font-semibold ${isSchool || isMine ? 'text-accent' : 'text-content'}`}>
                      {s.name}{isMine && <span className="ml-2 text-[11px] font-medium text-accent">Your stop</span>}
                    </p>
                    <p className="text-xs text-muted">{isSchool ? 'Destination' : `Stop ${i + 1}`}</p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-surface-2 px-2.5 py-1 text-xs font-medium text-content tnum">{s.time}</span>
                </div>
              </li>
            )
          })}
        </ol>
      </CardContent>
    </Card>
  )
}

function DriverCard({ route, onNotify, notifyLabel }) {
  return (
    <Card>
      <CardHeader className="flex-row items-center gap-2">
        <User className="h-4 w-4 text-accent" />
        <CardTitle>Driver Details</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-3">
          <Avatar name={route.driver_name} size="lg" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-content">{route.driver_name}</p>
            <p className="flex items-center gap-1 text-sm text-muted"><Bus className="h-3.5 w-3.5" /> {route.bus_no}</p>
          </div>
        </div>
        <a href={`tel:${route.driver_phone.replace(/\s/g, '')}`} className="mt-3 block">
          <Button className="w-full"><Phone className="h-4 w-4" /> Call {route.driver_phone}</Button>
        </a>
        <Button variant="outline" className="mt-2 w-full" onClick={onNotify}>
          <Bell className="h-4 w-4" /> {notifyLabel}
        </Button>
      </CardContent>
    </Card>
  )
}

function EmergencyCard({ inst }) {
  return (
    <Card className="border-status-overdue/20 bg-status-overdue-bg/40">
      <CardContent className="flex items-center gap-3 p-4">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-status-overdue text-white"><ShieldAlert className="h-5 w-5" /></div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-content">Transport Emergency</p>
          <a href={`tel:${(inst.transport_desk || '').replace(/\s/g, '')}`} className="text-sm font-medium text-status-overdue">{inst.transport_desk} · 24×7</a>
        </div>
      </CardContent>
    </Card>
  )
}

function SchoolContacts({ inst }) {
  return (
    <Card>
      <CardHeader className="flex-row items-center gap-2">
        <Phone className="h-4 w-4 text-accent" />
        <CardTitle>School Contacts</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-3">
        <Contact icon={Building2} label="Front Office" value={inst.phone} />
        <Contact icon={School} label="Principal's Office" value={inst.principal_phone} />
        <Contact icon={Wallet} label="Accounts / Fees" value={inst.accounts_phone} />
      </CardContent>
    </Card>
  )
}

function Summary({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-line bg-surface-2/60 px-3 py-2.5">
      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent"><Icon className="h-4 w-4" /></div>
      <div className="min-w-0">
        <p className="text-[11px] text-muted">{label}</p>
        <p className="truncate text-sm font-semibold text-content tnum">{value}</p>
      </div>
    </div>
  )
}

function Contact({ icon: Icon, label, value }) {
  return (
    <a href={`tel:${(value || '').replace(/\s/g, '')}`} className="flex items-center gap-3 rounded-xl border border-line p-3 transition-all hover:border-accent/40 hover:bg-surface-2">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent"><Icon className="h-4 w-4" /></div>
      <div className="min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <p className="truncate text-sm font-semibold text-content">{value}</p>
      </div>
    </a>
  )
}
