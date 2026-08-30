// ============================================================================
// dataStore.js — the ONE data-access layer for the whole demo.
//
// Every module reads/writes through this file. Today it is an in-memory store
// seeded from mockData.js, so demo actions (record a payment, mark attendance,
// submit a form) persist for the length of the session and disappear on reload
// — perfect for a live demo you can re-run cleanly.
//
// 🔁 SWAP TO REAL SUPABASE LATER: replace the bodies of these functions with
//    supabase.from('table').select()/insert()/update() calls (see
//    supabaseClient.js). No module component needs to change — they only ever
//    import from here.
// ============================================================================

import { useSyncExternalStore } from 'react'
import * as seed from './mockData.js'

// Deep-clone the seed so the pristine source is never mutated (clean re-seed).
const clone = (v) => JSON.parse(JSON.stringify(v))

const db = {
  institute: clone(seed.INSTITUTE),
  feePolicy: clone(seed.FEE_POLICY),
  students: clone(seed.students),
  parents: clone(seed.parents),
  teachers: clone(seed.teachers),
  fees: clone(seed.fees),
  homework: clone(seed.homework),
  marks: clone(seed.marks),
  circulars: clone(seed.circulars),
  events: clone(seed.events),
  books: clone(seed.library_books),
  busRoutes: clone(seed.bus_routes),
  admissions: clone(seed.admissions),
  quiz: clone(seed.quiz),
  badges: clone(seed.badges),
  calendarEvents: clone(seed.calendar_events),
  messages: clone(seed.messages),
  // Session-only demo artefacts — pre-seeded with a few recent collections so
  // Payment History looks lived-in at demo start.
  payments: [
    { id: 'RCPT-10007', studentId: 's9', studentName: 'Saanvi Joshi', amount: 15000, lateFee: 0, total: 15000, mode: 'UPI', date: '2026-07-10', time: '10:24 AM', installmentLabel: 'Term 3' },
    { id: 'RCPT-10006', studentId: 's19', studentName: 'Navya Pillai', amount: 15000, lateFee: 0, total: 15000, mode: 'Net Banking', date: '2026-07-09', time: '04:12 PM', installmentLabel: 'Term 3' },
    { id: 'RCPT-10005', studentId: 's24', studentName: 'Kartik Bansal', amount: 16000, lateFee: 0, total: 16000, mode: 'Card', date: '2026-07-08', time: '11:47 AM', installmentLabel: 'Term 3' },
    { id: 'RCPT-10004', studentId: 's13', studentName: 'Myra Agarwal', amount: 13333, lateFee: 0, total: 13333, mode: 'UPI', date: '2026-07-07', time: '09:05 AM', installmentLabel: 'Term 3' },
  ],
  attendanceLog: {}, // { [batch]: { [studentId]: 'present'|'absent' } } for today
  leaveApplications: [],
  onlineTests: [], // published online tests (teacher → students)
  // activity feed shared across modules (interconnection) — pre-seeded so the
  // Live Activity panel looks alive at demo start.
  notifications: [
    { id: 'seed-a1', kind: 'payment', text: 'Rahul Sharma — Fee paid ₹8,000', tone: 'paid', at: '2 min ago' },
    { id: 'seed-a2', kind: 'attendance', text: 'Class 9-B attendance marked — 11 present', tone: 'brand', at: '11:42 AM' },
    { id: 'seed-a3', kind: 'parent', text: 'Parent login — Mrs. Patel viewing Priya’s report', tone: 'brand', at: '11:38 AM' },
    { id: 'seed-a4', kind: 'admission', text: 'New admission enquiry — Aman Verma (walk-in)', tone: 'upcoming', at: '10:15 AM' },
    { id: 'seed-a5', kind: 'transport', text: 'Bus 2 reached school gate', tone: 'paid', at: '8:03 AM' },
  ],
  // ── Cross-panel announcement bus (admin → parent/student/teacher, live) ──
  announcements: [
    { id: 'ann-seed1', title: 'Annual Sports Day — 12 August', body: 'Report by 8:00 AM in house colours. Parents welcome.', audience: 'Everyone', channels: ['Push', 'WhatsApp'], from: 'Principal', at: '25 Jul, 09:10 AM', tone: 'brand' },
  ],
  emergency: null, // { title, body, at } — persistent red banner across ALL views
  readAlerts: {}, // { [alertId]: true } — dismissed banners this session
}

// ── tiny reactive layer so components re-render on mutation ──
let version = 0
const listeners = new Set()
function emit() {
  version++
  listeners.forEach((l) => l())
}
function subscribe(cb) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

/**
 * useStore(selector) — subscribe a component to a slice of the store.
 * Re-renders whenever any mutation calls emit().
 * NOTE: selector must return a stable-enough value; we snapshot on version.
 */
let lastVersion = -1
let lastSnapshot = null
export function useStore(selector) {
  const getSnap = () => {
    // Recompute only when the store version changes to keep referential
    // stability for useSyncExternalStore.
    if (version !== lastVersion) {
      lastVersion = version
      lastSnapshot = {}
    }
    return selector(db, version)
  }
  return useSyncExternalStore(subscribe, getSnap, getSnap)
}

// Force-read the raw db version (used by useStore memo key)
export function getVersion() {
  return version
}

// ── Reads (plain getters; safe to call outside React too) ──
export const getInstitute = () => db.institute
export const getFeePolicy = () => db.feePolicy
export const getStudents = () => db.students
export const getStudent = (id) => db.students.find((s) => s.id === id)
export const getParents = () => db.parents
export const getParent = (id) => db.parents.find((p) => p.id === id)
export const getTeachers = () => db.teachers
export const getTeacher = (id) => db.teachers.find((t) => t.id === id)
export const getFees = () => db.fees
export const getFeeForStudent = (sid) => db.fees.find((f) => f.student_id === sid)
export const getHomework = (batch) =>
  batch ? db.homework.filter((h) => h.batch === batch) : db.homework
export const getMarksForStudent = (sid) => db.marks.filter((m) => m.student_id === sid)
export const getCirculars = () => db.circulars
export const getEvents = () => db.events
export const getBooks = () => db.books
export const getBusRoutes = () => db.busRoutes
export const getAdmissions = () => db.admissions
export const getQuiz = () => db.quiz
export const getBadges = () => db.badges
export const getCalendarEvents = () => db.calendarEvents
export const getPayments = () => db.payments
export const getChildrenOf = (parentId) => {
  const p = getParent(parentId)
  return p ? p.children_ids.map(getStudent).filter(Boolean) : []
}
export const getMessagesForUser = (userId) =>
  db.messages.filter((m) => m.senderId === userId || m.receiverId === userId)

// ── Derived profile & analytics helpers (Phase 3) ───────────────────────────
// Deterministic, so a given student always shows the same "complete" data even
// though it's synthesised (keeps mockData lean while every screen has content).
function hashId(id) {
  let h = 0
  for (let i = 0; i < String(id).length; i++) h = (h * 31 + String(id).charCodeAt(i)) >>> 0
  return h
}
const LOCALITIES = ['Indiranagar', 'Koramangala', 'Jayanagar', 'Whitefield', 'HSR Layout', 'JP Nagar', 'Malleshwaram', 'BTM Layout']
const HOUSES = ['Sapphire', 'Emerald', 'Ruby', 'Topaz']
const CATEGORIES = ['General', 'OBC', 'SC', 'EWS']
const PREV_SCHOOLS = ['Little Angels School', 'Sunrise Montessori', 'Green Valley School']
const MOTHER_OCC = ['Homemaker', 'Teacher', 'Doctor', 'Entrepreneur']

/** Deterministic bus-route + stop assignment so every student has a home route. */
export function getRouteForStudent(studentId) {
  const routes = db.busRoutes
  if (!routes.length || !getStudent(studentId)) return null
  const route = routes[hashId(studentId) % routes.length]
  const nonSchool = Math.max(1, route.stops.length - 1)
  const stop = route.stops[hashId(studentId + 'stop') % nonSchool]
  return { route, stop }
}

/** A complete, demo-safe student profile (real fields + deterministic extras). */
export function getStudentProfile(id) {
  const s = getStudent(id)
  if (!s) return null
  const parent = getParent(s.parent_id)
  const inst = db.institute
  const h = hashId(id)
  const usesTransport = h % 5 !== 0 // ~80% ride the bus
  const assigned = usesTransport ? getRouteForStudent(id) : null
  const surname = s.name.split(' ').slice(1).join(' ') || s.name
  const docs = ['Birth Certificate', 'Aadhaar Card', 'Transfer Certificate', 'Passport Photo', 'Address Proof']
  return {
    ...s,
    guardian: parent && {
      name: parent.name, phone: parent.phone, email: parent.email, occupation: parent.occupation,
    },
    father: { name: parent?.name || '—', occupation: parent?.occupation || '—', phone: parent?.phone || '—' },
    mother: { name: `Mrs. ${surname}`, occupation: MOTHER_OCC[h % MOTHER_OCC.length], phone: (parent?.phone || '').replace(/\d$/, '8') || '—' },
    address: `${101 + (h % 400)}, ${LOCALITIES[h % LOCALITIES.length]}, ${inst.city} ${560000 + (h % 100)}`,
    emergency_contact: parent?.phone || inst.phone,
    house: HOUSES[h % HOUSES.length],
    category: CATEGORIES[h % CATEGORIES.length],
    admission_date: `20${18 + (h % 6)}-06-${String(1 + (h % 27)).padStart(2, '0')}`,
    previous_school: h % 3 === 0 ? 'New Admission (KG)' : PREV_SCHOOLS[h % PREV_SCHOOLS.length],
    transport: assigned
      ? { mode: 'School Bus', route_name: assigned.route.route_name, bus_no: assigned.route.bus_no, driver_name: assigned.route.driver_name, driver_phone: assigned.route.driver_phone, stop: assigned.stop.name, pickup: assigned.stop.time }
      : { mode: 'Own transport' },
    medical: {
      blood_group: s.blood_group,
      height_cm: 130 + (h % 45),
      weight_kg: 30 + (h % 35),
      allergies: h % 4 === 0 ? ['Dust', 'Peanuts', 'Pollen'][h % 3] : 'None reported',
      conditions: h % 6 === 0 ? 'Mild Asthma' : 'None',
      last_checkup: `2026-0${1 + (h % 6)}-${String(10 + (h % 18)).padStart(2, '0')}`,
      vaccination: 'Up to date',
    },
    documents: docs.map((name, i) => ({ name, status: (h >> i) % 6 === 0 ? 'pending' : 'submitted' })),
  }
}

/** Overall % for a student — from real marks if present, else a stable synthetic. */
export function overallForStudent(sOrId, exam) {
  const s = typeof sOrId === 'string' ? getStudent(sOrId) : sOrId
  if (!s) return 0
  const marks = db.marks.filter((m) => m.student_id === s.id && (!exam || m.exam_name === exam))
  if (marks.length) {
    const pct = marks.map((m) => (m.marks_obtained / m.max_marks) * 100)
    return Math.round(pct.reduce((a, b) => a + b, 0) / pct.length)
  }
  return Math.min(97, Math.max(38, Math.round(100 - s.risk_score * 0.55)))
}

/** Class rank, percentile & class average for a student (batch cohort). */
export function getClassRank(studentId, exam) {
  const s = getStudent(studentId)
  if (!s) return null
  const roster = db.students.filter((x) => x.batch === s.batch)
  const scored = roster
    .map((x) => ({ id: x.id, score: overallForStudent(x, exam) }))
    .sort((a, b) => b.score - a.score)
  const total = roster.length
  const rank = scored.findIndex((x) => x.id === studentId) + 1
  const classAvg = Math.round(scored.reduce((a, b) => a + b.score, 0) / total)
  const percentile = total > 1 ? Math.round(((total - rank) / (total - 1)) * 100) : 100
  return { rank, total, classAvg, percentile }
}

// ── Writes (mutations → emit so the UI updates live) ──

/** Record a fee payment, mark installment(s) paid, add a receipt. */
export function recordPayment({ studentId, amount, mode, lateFee = 0, installmentLabel }) {
  const fee = getFeeForStudent(studentId)
  const student = getStudent(studentId)
  if (!fee) return null
  fee.amount_paid = Math.min(fee.amount_due, fee.amount_paid + amount)
  fee.late_fee_amount = lateFee
  if (installmentLabel) {
    const inst = fee.installments.find((i) => i.label === installmentLabel)
    if (inst) inst.paid = true
  }
  // Recompute status
  if (fee.amount_paid >= fee.amount_due) {
    fee.status = 'paid'
    if (student) student.fee_status = 'paid'
  }
  const receipt = {
    id: 'RCPT-' + String(10000 + db.payments.length + 1),
    studentId,
    studentName: student?.name,
    amount,
    lateFee,
    total: amount + lateFee,
    mode,
    date: new Date().toISOString().slice(0, 10),
    time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    installmentLabel,
  }
  db.payments.unshift(receipt)
  logActivity('payment', `Fee paid: ${student?.name} — ₹${(amount + lateFee).toLocaleString('en-IN')} via ${mode}`, 'paid')
  emit()
  return receipt
}

/** Mark today's attendance for a batch: statuses = { [studentId]: 'present'|'absent' }. */
export function saveAttendance(batch, statuses) {
  db.attendanceLog[batch] = { ...statuses }
  // Nudge each student's rolling attendance % slightly for realism
  Object.entries(statuses).forEach(([sid, status]) => {
    const s = getStudent(sid)
    if (!s) return
    const delta = status === 'present' ? 0.2 : -0.6
    s.attendance_pct = Math.max(0, Math.min(100, Math.round((s.attendance_pct + delta) * 10) / 10))
  })
  const present = Object.values(statuses).filter((v) => v === 'present').length
  const total = Object.values(statuses).length
  logActivity('attendance', `Attendance marked for ${batch}: ${present}/${total} present`, 'paid')
  emit()
}
export const getAttendanceLog = (batch) => db.attendanceLog[batch] || null

/** Enter marks for a student (marks entry → report card). */
export function saveMarks(entries) {
  // entries: [{ student_id, subject, exam_name, marks_obtained, max_marks }]
  entries.forEach((e) => {
    const existing = db.marks.find(
      (m) => m.student_id === e.student_id && m.subject === e.subject && m.exam_name === e.exam_name,
    )
    if (existing) existing.marks_obtained = e.marks_obtained
    else db.marks.push({ id: 'm' + (db.marks.length + 1), ...e })
  })
  if (entries.length) {
    const ex = entries[0].exam_name
    const subj = entries[0].subject
    logActivity('marks', `${subj} ${ex} marks entered — ${entries.length} report cards generated`, 'brand')
  }
  emit()
}

/** Submit a leave / enquiry / registration form (generic demo capture). */
export function submitForm(kind, payload) {
  const entry = { id: kind + '-' + Date.now(), kind, ...payload, submitted: new Date().toISOString() }
  db.leaveApplications.push(entry)
  emit()
  return entry
}

/** Advance an admission to the next stage (status stepper demo). */
export function advanceAdmission(id) {
  const stages = ['Enquiry', 'Document Review', 'Interview', 'Approved']
  const a = db.admissions.find((x) => x.id === id)
  if (!a) return
  const idx = stages.indexOf(a.status)
  if (idx < stages.length - 1) {
    a.status = stages[idx + 1]
    logActivity('admission', `${a.applicant_name} advanced to ${a.status}`, a.status === 'Approved' ? 'paid' : 'upcoming')
  }
  emit()
}

/** Issue / return a library book. */
export function toggleBook(bookId, studentId = null) {
  const b = db.books.find((x) => x.id === bookId)
  if (!b) return
  if (b.status === 'available') {
    b.status = 'issued'
    b.issued_to = studentId
    b.due_date = new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10)
    logActivity('library', `Book issued: "${b.title}"${studentId ? ' → ' + (getStudent(studentId)?.name || '') : ''}`, 'upcoming')
  } else {
    b.status = 'available'
    b.issued_to = null
    b.due_date = null
    logActivity('library', `Book returned: "${b.title}"`, 'paid')
  }
  emit()
}

// ── Cross-module activity feed (interconnection glue) ──
// Any action anywhere pushes here; the Admin dashboard + notification bell read
// it, so a change made in one view is visible in another during the demo.
function logActivity(kind, text, tone = 'brand') {
  db.notifications.unshift({
    id: 'act-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    kind,
    text,
    tone,
    at: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
  })
  db.notifications = db.notifications.slice(0, 40)
}
export const getActivity = () => db.notifications

/** Teacher creates homework → appears in Student & Parent homework lists. */
export function addHomework(hw) {
  const entry = { id: 'hw-' + Date.now(), ...hw }
  db.homework.unshift(entry)
  logActivity('homework', `New ${hw.subject} homework for ${hw.batch}: "${hw.title}"`, 'brand')
  emit()
  return entry
}

/** Today's attendance status for a student (interconnection: teacher → parent/student). */
export function getTodayAttendance(studentId) {
  for (const batch of Object.keys(db.attendanceLog)) {
    const s = db.attendanceLog[batch]?.[studentId]
    if (s) return s
  }
  return null
}

/** Teacher publishes an online test → students see it live. */
export function publishOnlineTest(test) {
  const entry = { id: 'ot-' + Date.now(), published: new Date().toISOString(), ...test }
  db.onlineTests.unshift(entry)
  logActivity('test', `Online test published for ${test.batch}: "${test.title}"`, 'brand')
  emit()
  return entry
}
export const getOnlineTests = () => db.onlineTests

/** New admission enquiry → shows in Admin admission pipeline + dashboard. */
export function addAdmission(payload) {
  const entry = {
    id: 'adm-' + Date.now(),
    status: 'Enquiry',
    submitted_date: new Date().toISOString().slice(0, 10),
    ...payload,
  }
  db.admissions.unshift(entry)
  logActivity('admission', `New admission enquiry: ${payload.applicant_name} (${payload.class_applied})`, 'upcoming')
  emit()
  return entry
}

export const getBooksIssuedTo = (studentId) => db.books.filter((b) => b.issued_to === studentId)

/** Add a new calendar event (with audience targeting + optional notification). */
export function addCalendarEvent(payload) {
  const entry = { id: 'cal-' + Date.now(), audience: 'Everyone', ...payload }
  db.calendarEvents.push(entry)
  db.calendarEvents.sort((a, b) => new Date(a.date) - new Date(b.date))
  logActivity('calendar', `New event added: ${payload.title}`, 'brand')
  if (payload.notify) {
    const audMap = { Everyone: 'Everyone', Parents: 'All Parents', Students: 'All Students', Staff: 'All Staff' }
    sendAnnouncement({
      title: `📅 ${payload.title}`,
      body: `New calendar event on ${payload.date}${payload.type ? ` · ${payload.type}` : ''}.`,
      audience: audMap[entry.audience] || 'Everyone', channels: ['Push'], category: 'calendar', from: 'School Calendar',
    })
  }
  emit()
  return entry
}

// ── Meeting requests: parent → admin approve/decline → confirmation ──────────
db.meetings = db.meetings || []
export const getMeetings = () => db.meetings
export const getMeetingsForStudents = (ids) => db.meetings.filter((m) => ids.includes(m.studentId))

export function requestMeeting({ studentId, studentName, withWhom, date, slot, reason }) {
  const entry = {
    id: 'mtg-' + Date.now(), studentId, studentName, withWhom, date, slot, reason,
    status: 'Pending', at: now(),
  }
  db.meetings.unshift(entry)
  logActivity('meeting', `Meeting request: ${studentName} — ${date} ${slot}`, 'upcoming')
  emit()
  return entry
}

export function respondMeeting(id, status, note) {
  const m = db.meetings.find((x) => x.id === id)
  if (!m) return
  m.status = status // 'Approved' | 'Declined'
  if (note) m.note = note
  sendAnnouncement({
    title: status === 'Approved' ? '✅ Meeting confirmed' : 'Meeting request declined',
    body: `${m.studentName}: meeting with ${m.withWhom} on ${m.date} at ${m.slot} — ${status}.${note ? ` Note: ${note}` : ''}`,
    audience: 'All Parents', channels: ['Push'], category: 'meeting', from: 'School Office',
  })
  if (status === 'Approved') {
    db.calendarEvents.push({ id: 'cal-mtg-' + Date.now(), title: `PTM — ${m.studentName}`, date: m.date, type: 'meeting', audience: 'Parents' })
    db.calendarEvents.sort((a, b) => new Date(a.date) - new Date(b.date))
  }
  logActivity('meeting', `Meeting ${status.toLowerCase()}: ${m.studentName}`, status === 'Approved' ? 'paid' : 'overdue')
  emit()
}

/** Calendar events visible to a given role (audience targeting). */
export function getCalendarForView(view) {
  return db.calendarEvents.filter((e) => {
    const aud = e.audience || 'Everyone'
    if (aud === 'Everyone' || view === 'admin') return true
    if (view === 'parent') return aud === 'Parents'
    if (view === 'student') return aud === 'Students'
    if (view === 'teacher') return aud === 'Staff'
    return true
  })
}

/** Delete a calendar event */
export function deleteCalendarEvent(id) {
  db.calendarEvents = db.calendarEvents.filter(e => e.id !== id)
  logActivity('calendar', `Event deleted`, 'upcoming')
  emit()
}

// ── Announcement bus: admin broadcasts that sync to every panel live ──
const now = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })

/** Admin sends a broadcast → appears for the targeted stakeholders instantly. */
export function sendAnnouncement({ title, body, audience = 'Everyone', channels = ['Push'], from = 'Administration', category = 'announcement', priority = 'normal' }) {
  const entry = {
    id: 'ann-' + Date.now(), title, body, audience, channels, from, at: now(),
    tone: priority === 'high' ? 'overdue' : 'brand', category, priority,
    audienceCount: audienceSize(audience), seenBy: {},
  }
  db.announcements.unshift(entry)
  logActivity('broadcast', `Broadcast to ${audience}: "${title}"`, 'brand')
  emit()
  return entry
}

/** Estimated recipient count for an audience (delivery-receipt UI). */
function audienceSize(audience) {
  const s = db.students.length, p = db.parents.length, t = db.teachers.length
  if (audience === 'Everyone') return s + p + t
  if (audience === 'All Parents') return p
  if (audience === 'All Students') return s
  if (audience === 'All Staff') return t
  if (typeof audience === 'string' && audience.includes('Parents')) return 40
  if (typeof audience === 'string' && audience.startsWith('Transport')) return 55
  return 30
}

/** Raise a school-wide emergency → persistent red banner in ALL views. */
export function raiseEmergency({ title, body }) {
  db.emergency = { id: 'emg-' + Date.now(), title, body, at: now() }
  logActivity('emergency', `EMERGENCY: ${title}`, 'overdue')
  emit()
  return db.emergency
}
export function clearEmergency() {
  db.emergency = null
  emit()
}

/** Mark a banner dismissed for this session (per view). */
export function dismissAlert(id) {
  db.readAlerts[id] = true
  emit()
}
export const isAlertRead = (id) => !!db.readAlerts[id]
export const getEmergency = () => db.emergency
export const getAnnouncements = () => db.announcements

/**
 * Which announcements a given view should see (audience targeting).
 * batch (optional) lets a parent see batch-scoped notices for their child.
 */
export function getAnnouncementsForView(view, batch) {
  return db.announcements.filter((a) => {
    if (a.audience === 'Everyone') return true
    if (view === 'parent') return a.audience === 'All Parents' || (batch && a.audience === `Grade ${batch} Parents`) || a.audience === 'Transport Route 3'
    if (view === 'student') return a.audience === 'All Students'
    if (view === 'teacher') return a.audience === 'All Staff'
    if (view === 'admin') return true
    return false
  })
}

/** White-label: re-brand the whole demo instance live (name/tagline/accent). */
export function setInstitute(patch) {
  Object.assign(db.institute, patch)
  logActivity('brand', `Instance re-branded to ${db.institute.name}`, 'brand')
  emit()
}

/** Send a 1-on-1 message */
export function sendMessage(senderId, receiverId, content) {
  const entry = { id: 'msg-' + Date.now(), senderId, receiverId, content, timestamp: new Date().toISOString(), read: false }
  db.messages.push(entry)
  emit()
  return entry
}

// ── Synced inbox: per-view read-state + delivery receipts ───────────────────
db.inboxRead = db.inboxRead || { admin: {}, parent: {}, student: {}, teacher: {} }
const readKey = (view) => (db.inboxRead[view] ||= {})

/** The notification inbox a given view sees (announcements + active emergency). */
export function getInboxForView(view, batch) {
  const items = getAnnouncementsForView(view, batch).map((a) => ({ ...a, read: !!readKey(view)[a.id] }))
  if (db.emergency) {
    items.unshift({
      ...db.emergency, category: 'emergency', priority: 'high', from: 'Emergency Broadcast',
      audience: 'Everyone', channels: ['Push'], tone: 'overdue', read: !!readKey(view)[db.emergency.id],
    })
  }
  return items
}
export const getUnreadCount = (view, batch) => getInboxForView(view, batch).filter((i) => !i.read).length

export function markInboxRead(view, id) {
  readKey(view)[id] = true
  const a = db.announcements.find((x) => x.id === id) || (db.emergency && db.emergency.id === id ? db.emergency : null)
  if (a) { a.seenBy = a.seenBy || {}; a.seenBy[view] = true }
  emit()
}
export function markAllInboxRead(view, batch) {
  getInboxForView(view, batch).forEach((i) => {
    readKey(view)[i.id] = true
    const a = db.announcements.find((x) => x.id === i.id)
    if (a) { a.seenBy = a.seenBy || {}; a.seenBy[view] = true }
  })
  emit()
}
/** Which stakeholder groups have opened a broadcast (delivery-receipt UI). */
export const getSeenViews = (a) => Object.keys(a?.seenBy || {}).filter((v) => v !== 'admin')

// ── Add a new student (student entry form → live in every list) ──────────────
export function addStudent(p) {
  const n = db.students.length + 1
  const id = 's' + (2000 + n)
  const parentId = 'p' + (2000 + n)
  db.parents.push({
    id: parentId, name: p.parent_name || `Parent of ${p.name.split(' ')[0]}`, phone: p.parent_phone || '+91 90000 00000',
    children_ids: [id], photo_url: null, occupation: p.parent_occupation || 'Professional', email: p.parent_email || '',
  })
  const student = {
    id, name: p.name, class: p.class, batch: p.batch, roll: Number(p.roll) || (n % 40) + 1,
    parent_id: parentId, gender: p.gender || 'M', dob: p.dob || '2013-01-01',
    blood_group: p.blood_group || 'O+', admission_no: p.admission_no || `OM-2026-${String(2000 + n).slice(-4)}`,
    attendance_pct: 100, fee_status: 'upcoming', risk_score: 10, photo_url: null,
  }
  db.students.push(student)
  db.fees.push({
    id: 'f' + (2000 + n), student_id: id, amount_due: 45000, amount_paid: 0, due_date: '2026-09-30',
    status: 'upcoming', late_fee_amount: 0,
    installments: [{ label: 'Term 1', amount: 15000, paid: false }, { label: 'Term 2', amount: 15000, paid: false }, { label: 'Term 3', amount: 15000, paid: false }],
  })
  logActivity('admission', `New student enrolled: ${p.name} (${p.class})`, 'paid')
  emit()
  return student
}

// ── Insights engine: "your data talks to you" + next action per role ─────────
const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`
export function getInsights(view, ctx = {}) {
  const out = []
  if (view === 'admin') {
    const overdue = db.students.filter((s) => s.fee_status === 'overdue')
    if (overdue.length) {
      const amt = overdue.reduce((a, s) => { const f = getFeeForStudent(s.id); return a + (f ? Math.max(0, f.amount_due - f.amount_paid) : 0) }, 0)
      out.push({ severity: 'bad', text: `${inr(amt)} in fees overdue across ${overdue.length} students.`, action: { label: 'Send reminders', to: '/admin/finance' } })
    }
    const lowAtt = db.students.filter((s) => s.attendance_pct < 75)
    if (lowAtt.length) out.push({ severity: 'warn', text: `${lowAtt.length} students below 75% attendance — exam-eligibility risk.`, action: { label: 'Review list', to: '/admin/students' } })
    const enq = db.admissions.filter((a) => a.status === 'Enquiry' || a.status === 'Document Review')
    if (enq.length) out.push({ severity: 'brand', text: `${enq.length} admission enquiries awaiting follow-up.`, action: { label: 'Open pipeline', to: '/admin/admissions' } })
    return out
  }
  if (view === 'teacher') {
    const t = getTeacher(ctx.teacherId)
    if (!t) return out
    const roster = db.students.filter((s) => t.classes.includes(s.batch))
    const risk = roster.filter((s) => overallForStudent(s) < 55)
    if (risk.length) out.push({ severity: 'bad', text: `${risk.length} students below 55% — ${risk.slice(0, 2).map((s) => s.name.split(' ')[0]).join(', ')}${risk.length > 2 ? '…' : ''}.`, action: { label: 'Enter marks', to: '/teacher/marks' } })
    const lowAtt = roster.filter((s) => s.attendance_pct < 75)
    if (lowAtt.length) out.push({ severity: 'warn', text: `${lowAtt.length} of your students below 75% attendance.`, action: { label: 'Mark attendance', to: '/teacher/attendance' } })
    out.push({ severity: 'brand', text: `Term-2 marks pending for ${t.classes[0]}.`, action: { label: 'Enter & publish', to: '/teacher/marks' } })
    return out
  }
  const sid = ctx.studentId
  const s = getStudent(sid)
  if (!s) return out
  const first = s.name.split(' ')[0]
  const who = view === 'parent' ? `${first}'s` : 'Your'
  if (view === 'parent') {
    const f = getFeeForStudent(sid)
    if (s.fee_status !== 'paid' && f) {
      const bal = f.amount_due - f.amount_paid
      out.push({ severity: s.fee_status === 'overdue' ? 'bad' : 'warn', text: `${who} fee balance ${inr(bal)} ${s.fee_status === 'overdue' ? 'is overdue' : 'is due soon'}.`, action: { label: 'Pay now', to: '/parent/fees' } })
    }
  }
  out.push({ severity: s.attendance_pct < 75 ? 'warn' : 'brand', text: `${who} attendance is ${s.attendance_pct}%${s.attendance_pct < 75 ? ' — below the 75% requirement' : ' — on track'}.`, action: { label: 'View', to: view === 'parent' ? '/parent/attendance' : '/student/performance' } })
  const rank = getClassRank(sid)
  if (rank) out.push({ severity: 'brand', text: `${view === 'parent' ? `${first} ranks` : 'You rank'} #${rank.rank} of ${rank.total} in class (${rank.percentile}th percentile).`, action: { label: 'Report card', to: view === 'parent' ? '/parent/report' : '/student/results' } })
  return out
}

// ── Fees: head-wise breakdown, concessions & defaulter report ────────────────
export function getFeeBreakdown(studentId) {
  const fee = getFeeForStudent(studentId)
  const s = getStudent(studentId)
  if (!fee || !s) return null
  const total = fee.amount_due
  const h = hashId(studentId)
  const usesBus = h % 5 !== 0
  const senior = ['Grade 8', 'Grade 9', 'Grade 10'].includes(s.class)
  let transport = usesBus ? 6000 : 0
  let lab = senior ? 4000 : 2500
  let exam = 3000
  if (transport + lab + exam > total - 5000) {
    transport = Math.round(total * 0.12); lab = Math.round(total * 0.08); exam = Math.round(total * 0.06)
  }
  const tuition = total - transport - lab - exam
  const heads = [
    { name: 'Tuition Fee', amount: tuition },
    { name: 'Transport Fee', amount: transport },
    { name: 'Lab & Activity', amount: lab },
    { name: 'Examination', amount: exam },
  ].filter((x) => x.amount > 0)
  const concessionPct = h % 7 === 0 ? 15 : h % 11 === 0 ? 10 : 0
  const concessionLabel = h % 7 === 0 ? 'Merit Scholarship' : h % 11 === 0 ? 'Sibling Discount' : null
  return { heads, total, concessionPct, concessionLabel, concessionAmount: Math.round(total * concessionPct / 100) }
}

export function getDefaulters() {
  return getStudents()
    .filter((s) => s.fee_status === 'overdue')
    .map((s) => {
      const f = getFeeForStudent(s.id)
      const p = getParent(s.parent_id)
      return {
        id: s.id, name: s.name, admission_no: s.admission_no, class: s.class, batch: s.batch,
        balance: f ? Math.max(0, f.amount_due - f.amount_paid) : 0, due_date: f?.due_date, phone: p?.phone,
      }
    })
    .sort((a, b) => b.balance - a.balance)
}

// Expose the raw db for read-only computed selectors in useStore.
export { db }
