import {
  LayoutDashboard, Users, GraduationCap, Wallet, Bus, Megaphone, BookOpen,
  CalendarDays, UserPlus, ShieldCheck, Sparkles, LayoutGrid, IdCard, ClipboardCheck,
  FileText, CalendarClock, BarChart3, Home, Bell, ListChecks, Trophy, PlayCircle,
  PencilRuler, MessageSquare, Heart, HeartPulse, FlaskConical,
} from 'lucide-react'

// Route prefix per view keeps the URL readable and lets the ViewSwitcher jump
// straight to each view's default (first) route.
export const NAV = {
  admin: [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'Finance', path: '/admin/finance', icon: Wallet, star: true },
    { label: 'Students', path: '/admin/students', icon: Users },
    { label: 'Staff', path: '/admin/staff', icon: GraduationCap },
    { label: 'Admissions', path: '/admin/admissions', icon: UserPlus },
    { label: 'Transport', path: '/admin/transport', icon: Bus, star: true },
    { label: 'Communication', path: '/admin/communication', icon: Megaphone },
    { label: 'Meetings', path: '/admin/meetings', icon: CalendarClock },
    { label: 'Test Generator', path: '/admin/test-generator', icon: FlaskConical },
    { label: 'Library', path: '/admin/library', icon: BookOpen },
    { label: 'Events', path: '/admin/events', icon: CalendarDays },
    { label: 'Calendar', path: '/admin/calendar', icon: CalendarClock },
    { label: 'AI Buddy', path: '/admin/beyond', icon: Sparkles, star: true },
    { label: 'More Modules', path: '/admin/more', icon: LayoutGrid },
    { label: 'Security', path: '/admin/security', icon: ShieldCheck },
  ],
  parent: [
    { label: 'Home', path: '/parent', icon: Home },
    { label: 'Fees', path: '/parent/fees', icon: Wallet },
    { label: 'Attendance', path: '/parent/attendance', icon: ClipboardCheck },
    { label: 'Homework', path: '/parent/homework', icon: ListChecks },
    { label: 'Report Card', path: '/parent/report', icon: BarChart3 },
    { label: 'Digital ID', path: '/parent/id', icon: IdCard },
    { label: 'Request Meeting', path: '/parent/ptm', icon: CalendarClock },
    { label: 'Circulars', path: '/parent/circulars', icon: FileText },
    { label: 'Transport', path: '/parent/transport', icon: Bus },
    { label: 'Events', path: '/parent/events', icon: CalendarDays },
    { label: 'Calendar', path: '/parent/calendar', icon: CalendarClock },
    { label: 'Messages', path: '/parent/messages', icon: MessageSquare, star: true },
    { label: 'Health Records', path: '/parent/health', icon: HeartPulse },
    { label: 'Leave Application', path: '/parent/leave', icon: PencilRuler },
    { label: 'More', path: '/parent/more', icon: LayoutGrid },
  ],
  student: [
    { label: 'Dashboard', path: '/student', icon: Home },
    { label: 'Attendance', path: '/student/attendance', icon: ClipboardCheck },
    { label: 'Performance', path: '/student/performance', icon: BarChart3 },
    { label: 'Homework', path: '/student/homework', icon: ListChecks },
    { label: 'Timetable', path: '/student/timetable', icon: CalendarDays },
    { label: 'Results', path: '/student/results', icon: FileText },
    { label: 'Take Quiz', path: '/student/quiz', icon: ClipboardCheck },
    { label: 'Learning (LMS)', path: '/student/lms', icon: PlayCircle },
    { label: 'Events', path: '/student/events', icon: CalendarDays },
    { label: 'Calendar', path: '/student/calendar', icon: CalendarClock },
    { label: 'Messages', path: '/student/messages', icon: MessageSquare },
    { label: 'Health Records', path: '/student/health', icon: HeartPulse },
    { label: 'Badges', path: '/student/badges', icon: Trophy },
    { label: 'Digital ID', path: '/student/id', icon: IdCard },
  ],
  teacher: [
    { label: 'Dashboard', path: '/teacher', icon: Home },
    { label: 'Attendance', path: '/teacher/attendance', icon: ClipboardCheck, star: true },
    { label: 'Marks & Report Cards', path: '/teacher/marks', icon: BarChart3, star: true },
    { label: 'Test Generator', path: '/teacher/test-generator', icon: FlaskConical, star: true },
    { label: 'Homework', path: '/teacher/homework', icon: ListChecks },
    { label: 'Timetable', path: '/teacher/timetable', icon: CalendarDays },
    { label: 'Lesson Planner', path: '/teacher/planner', icon: FileText },
    { label: 'Events', path: '/teacher/events', icon: CalendarDays },
    { label: 'Calendar', path: '/teacher/calendar', icon: CalendarClock },
    { label: 'Messages', path: '/teacher/messages', icon: MessageSquare, star: true },
    { label: 'Leave Application', path: '/teacher/leave', icon: PencilRuler },
  ],
}

export const VIEW_META = {
  admin: { label: 'Admin', color: 'text-brand-600' },
  parent: { label: 'Parent', color: 'text-emerald-600' },
  student: { label: 'Student', color: 'text-sky-600' },
  teacher: { label: 'Teacher', color: 'text-violet-600' },
}

export const DEFAULT_ROUTE = {
  admin: '/admin',
  parent: '/parent',
  student: '/student',
  teacher: '/teacher',
}
