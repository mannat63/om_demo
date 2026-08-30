import { useState, useMemo } from 'react'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'
import { CalendarPlus, Trash2, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
import { useStore, addCalendarEvent, deleteCalendarEvent, getCalendarForView } from '@/lib/dataStore'
import { useDemo } from '@/context/DemoContext'
import { prettyDate } from '@/lib/utils'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const AUDIENCES = ['Everyone', 'Parents', 'Students', 'Staff']
const EMPTY_EVENT = { title: '', date: '', type: 'event', audience: 'Everyone', notify: true }

export function AcademicCalendar() {
  const { view } = useDemo()
  const isAdmin = view === 'admin'
  useStore((_, v) => v)
  const events = getCalendarForView(view)
  const toast = useToast()

  const [showAdd, setShowAdd] = useState(false)
  const [newEvent, setNewEvent] = useState(EMPTY_EVENT)
  const [currentDate, setCurrentDate] = useState(new Date())

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newEvent.title || !newEvent.date) return
    addCalendarEvent(newEvent)
    setNewEvent(EMPTY_EVENT)
    setShowAdd(false)
    toast.push({
      variant: 'success',
      title: 'Event added',
      message: `Synced to ${newEvent.audience}${newEvent.notify ? ' + notification sent' : ''}.`,
    })
  }

  const handleDelete = (id) => {
    deleteCalendarEvent(id)
    toast.push({ variant: 'info', title: 'Event Removed', message: 'Calendar event deleted.' })
  }

  const getTypeStyle = (type) => {
    switch(type) {
      case 'academic': return 'bg-accent/10 text-accent border-accent/20'
      case 'holiday': return 'bg-status-paid-bg text-status-paid border-status-paid/20'
      case 'meeting': return 'bg-status-upcoming-bg text-status-upcoming border-status-upcoming/20'
      default: return 'bg-surface-2 text-muted border-line'
    }
  }

  const getTypeColorClass = (type) => {
    switch(type) {
      case 'academic': return 'bg-accent'
      case 'holiday': return 'bg-status-paid'
      case 'meeting': return 'bg-status-upcoming'
      default: return 'bg-muted'
    }
  }

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDay = new Date(year, month, 1).getDay()

  const calendarDays = useMemo(() => {
    const days = []
    for (let i = 0; i < firstDay; i++) {
      days.push(null)
    }
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(year, month, i)
      const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
      days.push({
        date: i,
        dateStr,
        events: events.filter(e => e.date === dateStr)
      })
    }
    return days
  }, [year, month, daysInMonth, firstDay, events])

  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1))
  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1))
  const today = () => setCurrentDate(new Date())

  const todayStr = (() => {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  })()

  return (
    <Page>
      <PageHeader 
        title="Academic Calendar" 
        subtitle={isAdmin ? 'Add events and choose who sees them — syncs to parents, students & staff' : 'School holidays, exams, and key events for the year'}
        actions={isAdmin ? (
          <Button onClick={() => setShowAdd(!showAdd)}>
            <CalendarPlus className="h-4 w-4" /> Add Event
          </Button>
        ) : null}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {showAdd && isAdmin && (
            <Card className="border-accent">
              <CardHeader><CardTitle>Add New Event</CardTitle></CardHeader>
              <CardContent>
                <form onSubmit={handleAdd} className="flex flex-col gap-4 sm:flex-row sm:items-end">
                  <div className="flex-1 space-y-1">
                    <label className="text-xs font-semibold text-muted">Event Title</label>
                    <input 
                      type="text" 
                      value={newEvent.title}
                      onChange={e => setNewEvent({...newEvent, title: e.target.value})}
                      className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-content outline-none focus:border-accent"
                      placeholder="e.g. Science Fair"
                      required
                    />
                  </div>
                  <div className="flex-1 space-y-1">
                    <label className="text-xs font-semibold text-muted">Date</label>
                    <input 
                      type="date" 
                      value={newEvent.date}
                      onChange={e => setNewEvent({...newEvent, date: e.target.value})}
                      className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-content outline-none focus:border-accent"
                      required
                    />
                  </div>
                  <div className="flex-1 space-y-1">
                    <label className="text-xs font-semibold text-muted">Type</label>
                    <select
                      value={newEvent.type}
                      onChange={e => setNewEvent({...newEvent, type: e.target.value})}
                      className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-content outline-none focus:border-accent"
                    >
                      <option value="event">General Event</option>
                      <option value="academic">Academic / Exam</option>
                      <option value="holiday">Holiday</option>
                      <option value="meeting">Meeting</option>
                    </select>
                  </div>
                  <div className="flex-1 space-y-1">
                    <label className="text-xs font-semibold text-muted">Visible to</label>
                    <select
                      value={newEvent.audience}
                      onChange={e => setNewEvent({ ...newEvent, audience: e.target.value })}
                      className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-content outline-none focus:border-accent"
                    >
                      {AUDIENCES.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>
                  </div>
                  <label className="flex items-center gap-2 whitespace-nowrap pb-2.5 text-sm text-content sm:pb-0 sm:self-center">
                    <input type="checkbox" checked={newEvent.notify} onChange={e => setNewEvent({ ...newEvent, notify: e.target.checked })} className="h-4 w-4 accent-[rgb(var(--accent))]" />
                    Notify
                  </label>
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
                    <Button type="submit">Save</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-line pb-4">
              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                <Button variant="outline" size="icon" onClick={prevMonth}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <CardTitle className="text-lg min-w-[150px] text-center">
                  {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </CardTitle>
                <Button variant="outline" size="icon" onClick={nextMonth}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <Button variant="outline" size="sm" onClick={today}>Today</Button>
            </CardHeader>
            <CardContent className="p-4 sm:p-6">
              <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
                {WEEKDAYS.map(day => (
                  <div key={day} className="text-center text-xs font-semibold text-muted uppercase">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1 sm:gap-2">
                {calendarDays.map((day, idx) => (
                  <div 
                    key={idx} 
                    className={`aspect-square sm:aspect-auto sm:min-h-[80px] p-1 sm:p-2 border rounded-md relative flex flex-col items-center sm:items-start
                      ${!day ? 'border-transparent bg-transparent' : 'border-line bg-surface hover:border-accent/50 transition-colors'}
                      ${day && day.dateStr === todayStr ? 'ring-2 ring-accent ring-inset bg-accent/5' : ''}
                    `}
                  >
                    {day && (
                      <>
                        <span className={`text-sm font-medium ${day.dateStr === todayStr ? 'text-accent' : 'text-content'}`}>
                          {day.date}
                        </span>
                        
                        {/* Mobile Dots */}
                        <div className="mt-auto flex sm:hidden gap-1 flex-wrap justify-center w-full">
                          {day.events.map((ev, i) => (
                            <div key={i} className={`h-1.5 w-1.5 rounded-full ${getTypeColorClass(ev.type)}`} />
                          ))}
                        </div>

                        {/* Desktop Labels */}
                        <div className="hidden sm:flex flex-col gap-1 mt-1 w-full overflow-hidden">
                          {day.events.map((ev, i) => (
                            <div key={i} className={`text-[10px] leading-tight px-1.5 py-0.5 rounded truncate ${getTypeStyle(ev.type)}`} title={ev.title}>
                              {ev.title}
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Upcoming Schedule</CardTitle></CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-line/60">
                {events.slice(0, 8).map(ev => (
                  <div key={ev.id} className="flex flex-col p-4 hover:bg-surface-2/40 transition-colors gap-3">
                    <div className="flex items-start gap-3">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                        <CalendarDays className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-content truncate">{ev.title}</p>
                        <p className="text-xs text-muted mt-0.5">{prettyDate(ev.date)}</p>
                      </div>
                      {isAdmin && (
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:bg-red-50 -mt-1 -mr-2 shrink-0" onClick={() => handleDelete(ev.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getTypeStyle(ev.type)} uppercase tracking-wider`}>
                        {ev.type}
                      </span>
                    </div>
                  </div>
                ))}
                {events.length === 0 && (
                  <div className="p-6 text-center text-sm text-muted">No events scheduled.</div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Page>
  )
}
