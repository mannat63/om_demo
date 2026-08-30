import { useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useDemo } from '@/context/DemoContext'
import { Sidebar } from '@/components/shared/Sidebar'
import { TopNav } from '@/components/shared/TopNav'
import { AlertsBar } from '@/components/shared/AlertsBar'
import { MobileNav } from '@/components/shared/MobileNav'
import { TransitionOverlay } from '@/components/shared/TransitionOverlay'
import { PlaceholderPage } from '@/components/shared/Page'
import { NAV, DEFAULT_ROUTE } from '@/config/navigation'
import { Login } from '@/pages/Login'
import { cn } from '@/lib/utils'

// Admin
import { AdminDashboard } from '@/pages/admin/AdminDashboard'
import { Finance } from '@/pages/admin/Finance'
import { AdminTestGen } from '@/pages/admin/AdminTestGen'
import { Beyond } from '@/pages/admin/Beyond'
import { Students } from '@/pages/admin/Students'
import { StudentDetail } from '@/pages/admin/StudentDetail'
import { Staff } from '@/pages/admin/Staff'
import { Communication } from '@/pages/admin/Communication'
import { Meetings } from '@/pages/admin/Meetings'
import { MoreModules } from '@/pages/admin/MoreModules'
import { Security } from '@/pages/admin/Security'
// Shared (used across views)
import { Transport } from '@/pages/Transport'
import { Library } from '@/pages/Library'
import { Events } from '@/pages/Events'
import { AcademicCalendar } from '@/pages/AcademicCalendar'
import { Admission } from '@/pages/Admission'
import { Messages } from '@/pages/Messages'
import { HealthRecords } from '@/pages/HealthRecords'
// Parent
import { ParentHome } from '@/pages/parent/ParentHome'
import { ParentFees } from '@/pages/parent/ParentFees'
import { ParentAttendance } from '@/pages/parent/ParentAttendance'
import { ParentHomework } from '@/pages/parent/ParentHomework'
import { ParentReport } from '@/pages/parent/ParentReport'
import { ParentId } from '@/pages/parent/ParentId'
import { ParentPTM } from '@/pages/parent/ParentPTM'
import { ParentCirculars } from '@/pages/parent/ParentCirculars'
import { ParentLeave } from '@/pages/parent/ParentLeave'
import { ParentMore } from '@/pages/parent/ParentMore'
// Student
import { StudentDashboard } from '@/pages/student/StudentDashboard'
import { StudentAttendance } from '@/pages/student/StudentAttendance'
import { StudentPerformance } from '@/pages/student/StudentPerformance'
import { StudentHomework } from '@/pages/student/StudentHomework'
import { StudentTimetable } from '@/pages/student/StudentTimetable'
import { StudentResults } from '@/pages/student/StudentResults'
import { StudentQuiz } from '@/pages/student/StudentQuiz'
import { StudentLMS } from '@/pages/student/StudentLMS'
import { StudentBadges } from '@/pages/student/StudentBadges'
import { StudentId } from '@/pages/student/StudentId'
// Teacher
import { TeacherDashboard } from '@/pages/teacher/TeacherDashboard'
import { TeacherAttendance } from '@/pages/teacher/TeacherAttendance'
import { TeacherMarks } from '@/pages/teacher/TeacherMarks'
import { TeacherHomework } from '@/pages/teacher/TeacherHomework'
import { TeacherTimetable } from '@/pages/teacher/TeacherTimetable'
import { TeacherPlanner } from '@/pages/teacher/TeacherPlanner'
import { TeacherLeave } from '@/pages/teacher/TeacherLeave'
import { TeacherTestGen } from '@/pages/teacher/TeacherTestGen'

const PAGES = {
  // Admin
  '/admin': <AdminDashboard />,
  '/admin/finance': <Finance />,
  '/admin/transport': <Transport />,
  '/admin/test-generator': <AdminTestGen />,
  '/admin/library': <Library />,
  '/admin/events': <Events />,
  '/admin/calendar': <AcademicCalendar />,
  '/admin/admissions': <Admission />,
  '/admin/beyond': <Beyond />,
  '/admin/students': <Students />,
  '/admin/staff': <Staff />,
  '/admin/communication': <Communication />,
  '/admin/meetings': <Meetings />,
  '/admin/more': <MoreModules />,
  '/admin/security': <Security />,
  // Parent
  '/parent': <ParentHome />,
  '/parent/fees': <ParentFees />,
  '/parent/attendance': <ParentAttendance />,
  '/parent/homework': <ParentHomework />,
  '/parent/report': <ParentReport />,
  '/parent/id': <ParentId />,
  '/parent/ptm': <ParentPTM />,
  '/parent/circulars': <ParentCirculars />,
  '/parent/transport': <Transport />,
  '/parent/events': <Events />,
  '/parent/calendar': <AcademicCalendar />,
  '/parent/messages': <Messages />,
  '/parent/health': <HealthRecords />,
  '/parent/leave': <ParentLeave />,
  '/parent/more': <ParentMore />,
  // Student
  '/student': <StudentDashboard />,
  '/student/attendance': <StudentAttendance />,
  '/student/performance': <StudentPerformance />,
  '/student/homework': <StudentHomework />,
  '/student/timetable': <StudentTimetable />,
  '/student/results': <StudentResults />,
  '/student/quiz': <StudentQuiz />,
  '/student/lms': <StudentLMS />,
  '/student/events': <Events />,
  '/student/calendar': <AcademicCalendar />,
  '/student/messages': <Messages />,
  '/student/health': <HealthRecords />,
  '/student/badges': <StudentBadges />,
  '/student/id': <StudentId />,
  // Teacher
  '/teacher': <TeacherDashboard />,
  '/teacher/attendance': <TeacherAttendance />,
  '/teacher/marks': <TeacherMarks />,
  '/teacher/homework': <TeacherHomework />,
  '/teacher/timetable': <TeacherTimetable />,
  '/teacher/planner': <TeacherPlanner />,
  '/teacher/events': <Events />,
  '/teacher/calendar': <AcademicCalendar />,
  '/teacher/messages': <Messages />,
  '/teacher/leave': <TeacherLeave />,
  '/teacher/test-generator': <TeacherTestGen />,
}

function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-canvas">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay/Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-content/30 animate-fade-in" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute top-0 bottom-0 right-0 w-64 border-l border-line bg-surface shadow-xl">
            <Sidebar isMobile onClose={() => setMobileMenuOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col pb-[60px] md:pb-0 relative">
        <TopNav />
        <AlertsBar />
        <main className="flex-1 overflow-y-auto">
          <AppRoutes />
        </main>
        <MobileNav onMenuClick={() => setMobileMenuOpen(true)} />
      </div>
    </div>
  )
}

function AppRoutes() {
  const { view } = useDemo()
  const location = useLocation()
  const allItems = Object.values(NAV).flat()
  return (
    // Keyed on pathname so each navigation replays the entrance transition.
    <div key={location.pathname} className="animate-fade-up">
      <Routes location={location}>
        {allItems.map((item) => (
          <Route
            key={item.path}
            path={item.path}
            element={PAGES[item.path] || <PlaceholderPage title={item.label} />}
          />
        ))}
        <Route path="/admin/students/:id" element={<StudentDetail />} />
        <Route path="/" element={<Navigate to={DEFAULT_ROUTE[view]} replace />} />
        <Route path="*" element={<Navigate to={DEFAULT_ROUTE[view]} replace />} />
      </Routes>
    </div>
  )
}

export default function App() {
  const { authed } = useDemo()
  return (
    <>
      {authed ? <Layout /> : <Login />}
      <TransitionOverlay />
    </>
  )
}
