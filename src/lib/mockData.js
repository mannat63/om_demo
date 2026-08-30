// ============================================================================
// mockData.js — SEED DATA for the Intellogy demo.
//
// Shape mirrors the Supabase tables in the master prompt §2 exactly, so this
// whole file can later be replaced by real Supabase queries via dataStore.js
// without touching any module component.
//
// ⚠️ PLACEHOLDER DATA — swap before real client onboarding:
//   • INSTITUTE.* → the client's real institute name / address / branding.
//   • All names / phones / ₹ amounts are fabricated (no real people).
//   • Student photos are intentionally rendered as INITIALS (no real photos).
//   • Event gallery images are gradient placeholders (see EventGallery).
// ============================================================================

// ── Institute identity (white-label: swap for client branding on demo day) ──
export const INSTITUTE = {
  name: 'OM Public School',
  tagline: 'Knowledge · Character · Excellence',
  address: '14, MG Road, Indiranagar, Bengaluru 560038',
  city: 'Bengaluru',
  phone: '+91 80 4123 6600',
  email: 'office@ompublicschool.edu.in',
  session: '2026–27',
  // Front-office contacts surfaced in the parent/student Directory (req #2)
  principal_phone: '+91 80 4123 6601',
  accounts_phone: '+91 80 4123 6602',
  transport_desk: '+91 80 4123 6611',
}

// The ONE fully-real, non-mocked feature — link out, never rebuild (spec §0.5).
export const TEST_GEN_URL = 'http://test-gen-theta.vercel.app/'

// ── Late-fee policy (drives lateFeeCalculator.js in the Finance demo) ──
export const FEE_POLICY = {
  baseLateFee: 200, // flat penalty once overdue
  perDayCharge: 50, // ₹/day after due date
}

export const CLASSES = ['Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10']
export const BATCHES = ['6-A', '7-A', '8-A', '8-B', '9-A', '10-A']
export const SUBJECTS = ['Mathematics', 'Science', 'English', 'Social Studies', 'Hindi', 'Computer Science']

// ── Teachers (5–6) ──
export const teachers = [
  { id: 't1', name: 'Anjali Menon', subject: 'Mathematics', photo_url: null, phone: '+91 98860 11001', email: 'anjali.menon@ompublicschool.edu.in', experience: 11, classes: ['9-A', '10-A'] },
  { id: 't2', name: 'Rajesh Iyer', subject: 'Science', photo_url: null, phone: '+91 98860 11002', email: 'rajesh.iyer@ompublicschool.edu.in', experience: 8, classes: ['8-A', '8-B', '9-A'] },
  { id: 't3', name: 'Priya Nair', subject: 'English', photo_url: null, phone: '+91 98860 11003', email: 'priya.nair@ompublicschool.edu.in', experience: 6, classes: ['6-A', '7-A'] },
  { id: 't4', name: 'Vikram Desai', subject: 'Social Studies', photo_url: null, phone: '+91 98860 11004', email: 'vikram.desai@ompublicschool.edu.in', experience: 14, classes: ['9-A', '10-A'] },
  { id: 't5', name: 'Sneha Kulkarni', subject: 'Computer Science', photo_url: null, phone: '+91 98860 11005', email: 'sneha.kulkarni@ompublicschool.edu.in', experience: 5, classes: ['8-A', '8-B', '10-A'] },
  { id: 't6', name: 'Arjun Reddy', subject: 'Hindi', photo_url: null, phone: '+91 98860 11006', email: 'arjun.reddy@ompublicschool.edu.in', experience: 9, classes: ['6-A', '7-A', '8-A'] },
]

// ── Students (24, spread across batches) ──────────────────────────────────
// fee_status: 'paid' | 'upcoming' | 'overdue'   risk_score: 0–100 (higher = worse)
export const students = [
  // Hero family — parent "Meera Sharma" has two children (multi-child switcher)
  { id: 's1', name: 'Aarav Sharma', class: 'Grade 9', batch: '9-A', roll: 12, parent_id: 'p1', gender: 'M', dob: '2011-04-18', blood_group: 'B+', admission_no: 'OM-2019-0142', attendance_pct: 94, fee_status: 'overdue', risk_score: 38, photo_url: null },
  { id: 's2', name: 'Ananya Sharma', class: 'Grade 6', batch: '6-A', roll: 5, parent_id: 'p1', gender: 'F', dob: '2014-09-02', blood_group: 'B+', admission_no: 'OM-2022-0311', attendance_pct: 98, fee_status: 'paid', risk_score: 8, photo_url: null },

  // At-risk cohort (drives Admin "Top 5 at-risk")
  { id: 's3', name: 'Rohan Gupta', class: 'Grade 10', batch: '10-A', roll: 22, parent_id: 'p2', gender: 'M', dob: '2010-01-25', blood_group: 'O+', admission_no: 'OM-2018-0087', attendance_pct: 61, fee_status: 'overdue', risk_score: 86, photo_url: null },
  { id: 's4', name: 'Fatima Khan', class: 'Grade 9', batch: '9-A', roll: 8, parent_id: 'p3', gender: 'F', dob: '2011-07-11', blood_group: 'A+', admission_no: 'OM-2019-0155', attendance_pct: 68, fee_status: 'overdue', risk_score: 79, photo_url: null },
  { id: 's5', name: 'Kabir Malhotra', class: 'Grade 8', batch: '8-B', roll: 15, parent_id: 'p4', gender: 'M', dob: '2012-11-30', blood_group: 'AB+', admission_no: 'OM-2020-0203', attendance_pct: 72, fee_status: 'upcoming', risk_score: 74, photo_url: null },
  { id: 's6', name: 'Diya Reddy', class: 'Grade 10', batch: '10-A', roll: 3, parent_id: 'p5', gender: 'F', dob: '2010-03-14', blood_group: 'O-', admission_no: 'OM-2018-0091', attendance_pct: 70, fee_status: 'overdue', risk_score: 71, photo_url: null },
  { id: 's7', name: 'Aditya Rao', class: 'Grade 8', batch: '8-A', roll: 19, parent_id: 'p6', gender: 'M', dob: '2012-06-08', blood_group: 'B-', admission_no: 'OM-2020-0188', attendance_pct: 76, fee_status: 'overdue', risk_score: 66, photo_url: null },

  // Healthy / mixed cohort
  { id: 's8', name: 'Ishaan Verma', class: 'Grade 7', batch: '7-A', roll: 11, parent_id: 'p7', gender: 'M', dob: '2013-02-19', blood_group: 'A+', admission_no: 'OM-2021-0244', attendance_pct: 91, fee_status: 'upcoming', risk_score: 24, photo_url: null },
  { id: 's9', name: 'Saanvi Joshi', class: 'Grade 9', batch: '9-A', roll: 14, parent_id: 'p8', gender: 'F', dob: '2011-10-05', blood_group: 'O+', admission_no: 'OM-2019-0161', attendance_pct: 96, fee_status: 'paid', risk_score: 12, photo_url: null },
  { id: 's10', name: 'Vivaan Patel', class: 'Grade 10', batch: '10-A', roll: 7, parent_id: 'p9', gender: 'M', dob: '2010-08-22', blood_group: 'B+', admission_no: 'OM-2018-0099', attendance_pct: 89, fee_status: 'upcoming', risk_score: 31, photo_url: null },
  { id: 's11', name: 'Aisha Sheikh', class: 'Grade 6', batch: '6-A', roll: 9, parent_id: 'p10', gender: 'F', dob: '2014-05-17', blood_group: 'A-', admission_no: 'OM-2022-0318', attendance_pct: 93, fee_status: 'paid', risk_score: 16, photo_url: null },
  { id: 's12', name: 'Arnav Mehta', class: 'Grade 8', batch: '8-A', roll: 2, parent_id: 'p11', gender: 'M', dob: '2012-12-01', blood_group: 'O+', admission_no: 'OM-2020-0176', attendance_pct: 85, fee_status: 'upcoming', risk_score: 42, photo_url: null },
  { id: 's13', name: 'Myra Agarwal', class: 'Grade 7', batch: '7-A', roll: 6, parent_id: 'p12', gender: 'F', dob: '2013-03-28', blood_group: 'AB+', admission_no: 'OM-2021-0251', attendance_pct: 97, fee_status: 'paid', risk_score: 9, photo_url: null },
  { id: 's14', name: 'Reyansh Nair', class: 'Grade 9', batch: '9-A', roll: 17, parent_id: 'p13', gender: 'M', dob: '2011-09-19', blood_group: 'B+', admission_no: 'OM-2019-0168', attendance_pct: 88, fee_status: 'paid', risk_score: 27, photo_url: null },
  { id: 's15', name: 'Kiara Bhat', class: 'Grade 10', batch: '10-A', roll: 25, parent_id: 'p14', gender: 'F', dob: '2010-11-11', blood_group: 'O+', admission_no: 'OM-2018-0104', attendance_pct: 92, fee_status: 'upcoming', risk_score: 22, photo_url: null },
  { id: 's16', name: 'Advait Kulkarni', class: 'Grade 8', batch: '8-B', roll: 4, parent_id: 'p15', gender: 'M', dob: '2012-07-07', blood_group: 'A+', admission_no: 'OM-2020-0210', attendance_pct: 83, fee_status: 'paid', risk_score: 35, photo_url: null },
  { id: 's17', name: 'Anvi Deshpande', class: 'Grade 6', batch: '6-A', roll: 13, parent_id: 'p16', gender: 'F', dob: '2014-01-23', blood_group: 'B-', admission_no: 'OM-2022-0325', attendance_pct: 95, fee_status: 'upcoming', risk_score: 14, photo_url: null },
  { id: 's18', name: 'Shaurya Singh', class: 'Grade 7', batch: '7-A', roll: 20, parent_id: 'p17', gender: 'M', dob: '2013-10-14', blood_group: 'O+', admission_no: 'OM-2021-0258', attendance_pct: 79, fee_status: 'overdue', risk_score: 58, photo_url: null },
  { id: 's19', name: 'Navya Pillai', class: 'Grade 9', batch: '9-A', roll: 1, parent_id: 'p18', gender: 'F', dob: '2011-06-30', blood_group: 'A+', admission_no: 'OM-2019-0173', attendance_pct: 90, fee_status: 'paid', risk_score: 19, photo_url: null },
  { id: 's20', name: 'Dhruv Kapoor', class: 'Grade 10', batch: '10-A', roll: 18, parent_id: 'p19', gender: 'M', dob: '2010-04-04', blood_group: 'AB-', admission_no: 'OM-2018-0110', attendance_pct: 86, fee_status: 'upcoming', risk_score: 33, photo_url: null },
  { id: 's21', name: 'Riya Chauhan', class: 'Grade 8', batch: '8-A', roll: 10, parent_id: 'p20', gender: 'F', dob: '2012-08-16', blood_group: 'O+', admission_no: 'OM-2020-0219', attendance_pct: 94, fee_status: 'paid', risk_score: 15, photo_url: null },
  { id: 's22', name: 'Yuvraj Thakur', class: 'Grade 7', batch: '7-A', roll: 23, parent_id: 'p21', gender: 'M', dob: '2013-05-09', blood_group: 'B+', admission_no: 'OM-2021-0263', attendance_pct: 81, fee_status: 'upcoming', risk_score: 47, photo_url: null },
  { id: 's23', name: 'Zara Ahmed', class: 'Grade 6', batch: '6-A', roll: 16, parent_id: 'p22', gender: 'F', dob: '2014-12-21', blood_group: 'A+', admission_no: 'OM-2022-0330', attendance_pct: 96, fee_status: 'paid', risk_score: 11, photo_url: null },
  { id: 's24', name: 'Kartik Bansal', class: 'Grade 10', batch: '10-A', roll: 21, parent_id: 'p23', gender: 'M', dob: '2010-02-27', blood_group: 'O-', admission_no: 'OM-2018-0116', attendance_pct: 87, fee_status: 'paid', risk_score: 20, photo_url: null },
]

// ── Parents (one per student, plus p1 has two children) ──
export const parents = [
  { id: 'p1', name: 'Meera Sharma', phone: '+91 98450 22101', children_ids: ['s1', 's2'], photo_url: null, occupation: 'Architect', email: 'meera.sharma@gmail.com' },
  { id: 'p2', name: 'Sunil Gupta', phone: '+91 98450 22102', children_ids: ['s3'], photo_url: null, occupation: 'Business Owner', email: 'sunil.gupta@gmail.com' },
  { id: 'p3', name: 'Imran Khan', phone: '+91 98450 22103', children_ids: ['s4'], photo_url: null, occupation: 'Doctor', email: 'imran.khan@gmail.com' },
  { id: 'p4', name: 'Rohit Malhotra', phone: '+91 98450 22104', children_ids: ['s5'], photo_url: null, occupation: 'Software Engineer', email: 'rohit.m@gmail.com' },
  { id: 'p5', name: 'Lakshmi Reddy', phone: '+91 98450 22105', children_ids: ['s6'], photo_url: null, occupation: 'Bank Manager', email: 'lakshmi.reddy@gmail.com' },
  { id: 'p6', name: 'Venkat Rao', phone: '+91 98450 22106', children_ids: ['s7'], photo_url: null, occupation: 'Professor', email: 'venkat.rao@gmail.com' },
  { id: 'p7', name: 'Deepak Verma', phone: '+91 98450 22107', children_ids: ['s8'], photo_url: null, occupation: 'Chartered Accountant', email: 'deepak.verma@gmail.com' },
  { id: 'p8', name: 'Kavita Joshi', phone: '+91 98450 22108', children_ids: ['s9'], photo_url: null, occupation: 'Entrepreneur', email: 'kavita.joshi@gmail.com' },
  { id: 'p9', name: 'Nikhil Patel', phone: '+91 98450 22109', children_ids: ['s10'], photo_url: null, occupation: 'Pharmacist', email: 'nikhil.patel@gmail.com' },
  { id: 'p10', name: 'Yusuf Sheikh', phone: '+91 98450 22110', children_ids: ['s11'], photo_url: null, occupation: 'Contractor', email: 'yusuf.sheikh@gmail.com' },
  { id: 'p11', name: 'Sanjay Mehta', phone: '+91 98450 22111', children_ids: ['s12'], photo_url: null, occupation: 'Marketing Head', email: 'sanjay.mehta@gmail.com' },
  { id: 'p12', name: 'Pooja Agarwal', phone: '+91 98450 22112', children_ids: ['s13'], photo_url: null, occupation: 'Interior Designer', email: 'pooja.agarwal@gmail.com' },
  { id: 'p13', name: 'Suresh Nair', phone: '+91 98450 22113', children_ids: ['s14'], photo_url: null, occupation: 'Civil Engineer', email: 'suresh.nair@gmail.com' },
  { id: 'p14', name: 'Manjula Bhat', phone: '+91 98450 22114', children_ids: ['s15'], photo_url: null, occupation: 'Teacher', email: 'manjula.bhat@gmail.com' },
  { id: 'p15', name: 'Prasad Kulkarni', phone: '+91 98450 22115', children_ids: ['s16'], photo_url: null, occupation: 'HR Manager', email: 'prasad.k@gmail.com' },
  { id: 'p16', name: 'Ramesh Deshpande', phone: '+91 98450 22116', children_ids: ['s17'], photo_url: null, occupation: 'Journalist', email: 'ramesh.d@gmail.com' },
  { id: 'p17', name: 'Harpreet Singh', phone: '+91 98450 22117', children_ids: ['s18'], photo_url: null, occupation: 'Restaurateur', email: 'harpreet.singh@gmail.com' },
  { id: 'p18', name: 'Latha Pillai', phone: '+91 98450 22118', children_ids: ['s19'], photo_url: null, occupation: 'Nurse', email: 'latha.pillai@gmail.com' },
  { id: 'p19', name: 'Ajay Kapoor', phone: '+91 98450 22119', children_ids: ['s20'], photo_url: null, occupation: 'Real Estate', email: 'ajay.kapoor@gmail.com' },
  { id: 'p20', name: 'Neha Chauhan', phone: '+91 98450 22120', children_ids: ['s21'], photo_url: null, occupation: 'Dentist', email: 'neha.chauhan@gmail.com' },
  { id: 'p21', name: 'Mahesh Thakur', phone: '+91 98450 22121', children_ids: ['s22'], photo_url: null, occupation: 'Logistics', email: 'mahesh.thakur@gmail.com' },
  { id: 'p22', name: 'Salim Ahmed', phone: '+91 98450 22122', children_ids: ['s23'], photo_url: null, occupation: 'Textile Trader', email: 'salim.ahmed@gmail.com' },
  { id: 'p23', name: 'Vinod Bansal', phone: '+91 98450 22123', children_ids: ['s24'], photo_url: null, occupation: 'Jeweller', email: 'vinod.bansal@gmail.com' },
]

// ── Fees (per student). Term fee ₹45,000 typically split into 3 installments.
// Statuses give the Finance dues dashboard a genuine spread.
// due_date is relative to demo "now" (2026) so overdue students are visibly late.
export const fees = [
  { id: 'f1', student_id: 's1', amount_due: 45000, amount_paid: 30000, due_date: '2026-07-10', status: 'overdue', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 15000, paid: true }, { label: 'Term 2', amount: 15000, paid: true }, { label: 'Term 3', amount: 15000, paid: false }] },
  { id: 'f2', student_id: 's2', amount_due: 38000, amount_paid: 38000, due_date: '2026-07-10', status: 'paid', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 12667, paid: true }, { label: 'Term 2', amount: 12667, paid: true }, { label: 'Term 3', amount: 12666, paid: true }] },
  { id: 'f3', student_id: 's3', amount_due: 48000, amount_paid: 16000, due_date: '2026-06-15', status: 'overdue', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 16000, paid: true }, { label: 'Term 2', amount: 16000, paid: false }, { label: 'Term 3', amount: 16000, paid: false }] },
  { id: 'f4', student_id: 's4', amount_due: 45000, amount_paid: 15000, due_date: '2026-06-28', status: 'overdue', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 15000, paid: true }, { label: 'Term 2', amount: 15000, paid: false }, { label: 'Term 3', amount: 15000, paid: false }] },
  { id: 'f5', student_id: 's5', amount_due: 42000, amount_paid: 28000, due_date: '2026-08-05', status: 'upcoming', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 14000, paid: true }, { label: 'Term 2', amount: 14000, paid: true }, { label: 'Term 3', amount: 14000, paid: false }] },
  { id: 'f6', student_id: 's6', amount_due: 48000, amount_paid: 16000, due_date: '2026-06-20', status: 'overdue', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 16000, paid: true }, { label: 'Term 2', amount: 16000, paid: false }, { label: 'Term 3', amount: 16000, paid: false }] },
  { id: 'f7', student_id: 's7', amount_due: 42000, amount_paid: 14000, due_date: '2026-07-01', status: 'overdue', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 14000, paid: true }, { label: 'Term 2', amount: 14000, paid: false }, { label: 'Term 3', amount: 14000, paid: false }] },
  { id: 'f8', student_id: 's8', amount_due: 40000, amount_paid: 26667, due_date: '2026-08-10', status: 'upcoming', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 13334, paid: true }, { label: 'Term 2', amount: 13333, paid: true }, { label: 'Term 3', amount: 13333, paid: false }] },
  { id: 'f9', student_id: 's9', amount_due: 45000, amount_paid: 45000, due_date: '2026-07-10', status: 'paid', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 15000, paid: true }, { label: 'Term 2', amount: 15000, paid: true }, { label: 'Term 3', amount: 15000, paid: true }] },
  { id: 'f10', student_id: 's10', amount_due: 48000, amount_paid: 32000, due_date: '2026-08-12', status: 'upcoming', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 16000, paid: true }, { label: 'Term 2', amount: 16000, paid: true }, { label: 'Term 3', amount: 16000, paid: false }] },
  { id: 'f11', student_id: 's11', amount_due: 38000, amount_paid: 38000, due_date: '2026-07-10', status: 'paid', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 12667, paid: true }, { label: 'Term 2', amount: 12667, paid: true }, { label: 'Term 3', amount: 12666, paid: true }] },
  { id: 'f12', student_id: 's12', amount_due: 42000, amount_paid: 28000, due_date: '2026-08-05', status: 'upcoming', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 14000, paid: true }, { label: 'Term 2', amount: 14000, paid: true }, { label: 'Term 3', amount: 14000, paid: false }] },
  { id: 'f13', student_id: 's13', amount_due: 40000, amount_paid: 40000, due_date: '2026-07-10', status: 'paid', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 13334, paid: true }, { label: 'Term 2', amount: 13333, paid: true }, { label: 'Term 3', amount: 13333, paid: true }] },
  { id: 'f14', student_id: 's14', amount_due: 45000, amount_paid: 45000, due_date: '2026-07-10', status: 'paid', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 15000, paid: true }, { label: 'Term 2', amount: 15000, paid: true }, { label: 'Term 3', amount: 15000, paid: true }] },
  { id: 'f15', student_id: 's15', amount_due: 48000, amount_paid: 32000, due_date: '2026-08-15', status: 'upcoming', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 16000, paid: true }, { label: 'Term 2', amount: 16000, paid: true }, { label: 'Term 3', amount: 16000, paid: false }] },
  { id: 'f16', student_id: 's16', amount_due: 42000, amount_paid: 42000, due_date: '2026-07-10', status: 'paid', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 14000, paid: true }, { label: 'Term 2', amount: 14000, paid: true }, { label: 'Term 3', amount: 14000, paid: true }] },
  { id: 'f17', student_id: 's17', amount_due: 40000, amount_paid: 26667, due_date: '2026-08-08', status: 'upcoming', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 13334, paid: true }, { label: 'Term 2', amount: 13333, paid: true }, { label: 'Term 3', amount: 13333, paid: false }] },
  { id: 'f18', student_id: 's18', amount_due: 40000, amount_paid: 13333, due_date: '2026-07-03', status: 'overdue', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 13334, paid: true }, { label: 'Term 2', amount: 13333, paid: false }, { label: 'Term 3', amount: 13333, paid: false }] },
  { id: 'f19', student_id: 's19', amount_due: 45000, amount_paid: 45000, due_date: '2026-07-10', status: 'paid', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 15000, paid: true }, { label: 'Term 2', amount: 15000, paid: true }, { label: 'Term 3', amount: 15000, paid: true }] },
  { id: 'f20', student_id: 's20', amount_due: 48000, amount_paid: 32000, due_date: '2026-08-18', status: 'upcoming', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 16000, paid: true }, { label: 'Term 2', amount: 16000, paid: true }, { label: 'Term 3', amount: 16000, paid: false }] },
  { id: 'f21', student_id: 's21', amount_due: 42000, amount_paid: 42000, due_date: '2026-07-10', status: 'paid', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 14000, paid: true }, { label: 'Term 2', amount: 14000, paid: true }, { label: 'Term 3', amount: 14000, paid: true }] },
  { id: 'f22', student_id: 's22', amount_due: 40000, amount_paid: 26667, due_date: '2026-08-06', status: 'upcoming', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 13334, paid: true }, { label: 'Term 2', amount: 13333, paid: true }, { label: 'Term 3', amount: 13333, paid: false }] },
  { id: 'f23', student_id: 's23', amount_due: 38000, amount_paid: 38000, due_date: '2026-07-10', status: 'paid', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 12667, paid: true }, { label: 'Term 2', amount: 12667, paid: true }, { label: 'Term 3', amount: 12666, paid: true }] },
  { id: 'f24', student_id: 's24', amount_due: 48000, amount_paid: 48000, due_date: '2026-07-10', status: 'paid', late_fee_amount: 0, installments: [{ label: 'Term 1', amount: 16000, paid: true }, { label: 'Term 2', amount: 16000, paid: true }, { label: 'Term 3', amount: 16000, paid: true }] },
]

// ── Homework / classwork ──
export const homework = [
  { id: 'h1', class: 'Grade 9', batch: '9-A', subject: 'Mathematics', title: 'Quadratic Equations — Exercise 4.3', due_date: '2026-07-28', description: 'Solve Q1–Q15. Show all steps for the discriminant method.', assigned_by: 't1' },
  { id: 'h2', class: 'Grade 9', batch: '9-A', subject: 'Science', title: 'Lab Report: Ohm’s Law', due_date: '2026-07-27', description: 'Write up the V-I experiment with observations table and graph.', assigned_by: 't2' },
  { id: 'h3', class: 'Grade 9', batch: '9-A', subject: 'English', title: 'Essay: My Role Model', due_date: '2026-07-30', description: '300–350 words. Focus on structure and topic sentences.', assigned_by: 't3' },
  { id: 'h4', class: 'Grade 6', batch: '6-A', subject: 'Mathematics', title: 'Fractions Worksheet', due_date: '2026-07-26', description: 'Complete worksheet pages 12–13.', assigned_by: 't3' },
  { id: 'h5', class: 'Grade 6', batch: '6-A', subject: 'Science', title: 'Draw the Water Cycle', due_date: '2026-07-29', description: 'Label all stages: evaporation, condensation, precipitation.', assigned_by: 't2' },
  { id: 'h6', class: 'Grade 10', batch: '10-A', subject: 'Social Studies', title: 'Map Work: Indian Rivers', due_date: '2026-07-28', description: 'Mark and label 10 major rivers on the outline map.', assigned_by: 't4' },
  { id: 'h7', class: 'Grade 8', batch: '8-A', subject: 'Computer Science', title: 'Python: Loops Assignment', due_date: '2026-07-31', description: 'Write 5 programs using for/while loops. Submit .py files.', assigned_by: 't5' },
]

// ── Marks (subject-wise) for hero students, two exams ──
export const marks = [
  // Aarav (s1) — Term 1 & Mid-Term
  { id: 'm1', student_id: 's1', subject: 'Mathematics', exam_name: 'Term 1', marks_obtained: 82, max_marks: 100 },
  { id: 'm2', student_id: 's1', subject: 'Science', exam_name: 'Term 1', marks_obtained: 76, max_marks: 100 },
  { id: 'm3', student_id: 's1', subject: 'English', exam_name: 'Term 1', marks_obtained: 88, max_marks: 100 },
  { id: 'm4', student_id: 's1', subject: 'Social Studies', exam_name: 'Term 1', marks_obtained: 79, max_marks: 100 },
  { id: 'm5', student_id: 's1', subject: 'Hindi', exam_name: 'Term 1', marks_obtained: 84, max_marks: 100 },
  { id: 'm6', student_id: 's1', subject: 'Mathematics', exam_name: 'Mid-Term', marks_obtained: 88, max_marks: 100 },
  { id: 'm7', student_id: 's1', subject: 'Science', exam_name: 'Mid-Term', marks_obtained: 81, max_marks: 100 },
  { id: 'm8', student_id: 's1', subject: 'English', exam_name: 'Mid-Term', marks_obtained: 91, max_marks: 100 },
  { id: 'm9', student_id: 's1', subject: 'Social Studies', exam_name: 'Mid-Term', marks_obtained: 83, max_marks: 100 },
  { id: 'm10', student_id: 's1', subject: 'Hindi', exam_name: 'Mid-Term', marks_obtained: 86, max_marks: 100 },
  // Ananya (s2)
  { id: 'm11', student_id: 's2', subject: 'Mathematics', exam_name: 'Term 1', marks_obtained: 94, max_marks: 100 },
  { id: 'm12', student_id: 's2', subject: 'Science', exam_name: 'Term 1', marks_obtained: 90, max_marks: 100 },
  { id: 'm13', student_id: 's2', subject: 'English', exam_name: 'Term 1', marks_obtained: 96, max_marks: 100 },
  { id: 'm14', student_id: 's2', subject: 'Social Studies', exam_name: 'Term 1', marks_obtained: 89, max_marks: 100 },
  { id: 'm15', student_id: 's2', subject: 'Hindi', exam_name: 'Term 1', marks_obtained: 92, max_marks: 100 },
]

// ── Circulars / notices ──
export const circulars = [
  { id: 'c1', title: 'Annual Sports Day — 12 August', body: 'The Annual Sports Day will be held on 12 August at the main ground. Parents are cordially invited. Students must report by 8:00 AM in house colours.', date: '2026-07-22', audience: 'All' },
  { id: 'c2', title: 'PTM for Grades 6–10', body: 'Parent–Teacher Meetings are scheduled for 2 August (Saturday), 9:00 AM – 1:00 PM. Please book your preferred slot from the Parent portal.', date: '2026-07-20', audience: 'Parents' },
  { id: 'c3', title: 'Term 3 Fee Reminder', body: 'The Term 3 fee installment is due by 10 July. A late fee applies after the due date. Kindly clear dues via the app to avoid penalties.', date: '2026-07-15', audience: 'Parents' },
  { id: 'c4', title: 'Science Exhibition — Registrations Open', body: 'Registrations for the Inter-House Science Exhibition are now open. Interested students may register through the Events section.', date: '2026-07-12', audience: 'Students' },
  { id: 'c5', title: 'Revised Bus Timings (Route 3)', body: 'Due to road work on Old Airport Road, Route 3 morning pickup is advanced by 10 minutes from 24 July. Please check the Transport section.', date: '2026-07-18', audience: 'All' },
]

// ── Events (gallery images are gradient placeholders — see EventGallery) ──
export const events = [
  { id: 'e1', title: 'Annual Day 2025', date: '2025-12-14', category: 'Cultural', cover: 'annualday', gallery_image_urls: [], description: 'A grand evening of music, dance and drama by our talented students.' },
  { id: 'e2', title: 'Sports Day 2025', date: '2025-11-22', category: 'Sports', cover: 'sportsday', gallery_image_urls: [], description: 'Track and field events, march-past and the inter-house championship.' },
  { id: 'e3', title: 'Science Exhibition', date: '2026-02-08', category: 'Academic', cover: 'science', gallery_image_urls: [], description: 'Working models and experiments across physics, chemistry and biology.' },
  { id: 'e4', title: 'Independence Day', date: '2025-08-15', category: 'Celebration', cover: 'independence', gallery_image_urls: [], description: 'Flag hoisting, patriotic performances and prize distribution.' },
  { id: 'e5', title: 'Inter-School Quiz', date: '2026-01-19', category: 'Academic', cover: 'quiz', gallery_image_urls: [], description: 'Our team secured first place among 18 participating schools.' },
  { id: 'e6', title: 'Art & Craft Fair', date: '2026-03-05', category: 'Cultural', cover: 'art', gallery_image_urls: [], description: 'Student artwork, pottery and handmade craft on display and sale.' },
]

// ── Library ──
export const library_books = [
  { id: 'b1', title: 'Wings of Fire', author: 'A.P.J. Abdul Kalam', status: 'issued', issued_to: 's3', due_date: '2026-07-18', category: 'Biography' },
  { id: 'b2', title: 'The Alchemist', author: 'Paulo Coelho', status: 'available', issued_to: null, due_date: null, category: 'Fiction' },
  { id: 'b3', title: 'A Brief History of Time', author: 'Stephen Hawking', status: 'issued', issued_to: 's9', due_date: '2026-08-01', category: 'Science' },
  { id: 'b4', title: 'Harry Potter and the Sorcerer’s Stone', author: 'J.K. Rowling', status: 'available', issued_to: null, due_date: null, category: 'Fiction' },
  { id: 'b5', title: 'The Diary of a Young Girl', author: 'Anne Frank', status: 'issued', issued_to: 's4', due_date: '2026-07-12', category: 'Biography' },
  { id: 'b6', title: 'Cosmos', author: 'Carl Sagan', status: 'available', issued_to: null, due_date: null, category: 'Science' },
  { id: 'b7', title: 'Malgudi Days', author: 'R.K. Narayan', status: 'available', issued_to: null, due_date: null, category: 'Fiction' },
  { id: 'b8', title: 'The Story of My Experiments with Truth', author: 'M.K. Gandhi', status: 'issued', issued_to: 's14', due_date: '2026-08-05', category: 'Biography' },
  { id: 'b9', title: 'Sapiens (Young Readers)', author: 'Yuval Noah Harari', status: 'available', issued_to: null, due_date: null, category: 'History' },
  { id: 'b10', title: 'The Jungle Book', author: 'Rudyard Kipling', status: 'available', issued_to: null, due_date: null, category: 'Fiction' },
  { id: 'b11', title: 'Panchatantra Tales', author: 'Vishnu Sharma', status: 'issued', issued_to: 's11', due_date: '2026-07-25', category: 'Folklore' },
  { id: 'b12', title: 'Discovery of India', author: 'Jawaharlal Nehru', status: 'available', issued_to: null, due_date: null, category: 'History' },
  { id: 'b13', title: 'The Fault in Our Stars', author: 'John Green', status: 'available', issued_to: null, due_date: null, category: 'Fiction' },
  { id: 'b14', title: 'Physics for Curious Minds', author: 'V. Ramaswamy', status: 'available', issued_to: null, due_date: null, category: 'Science' },
  { id: 'b15', title: 'The Guide', author: 'R.K. Narayan', status: 'issued', issued_to: 's6', due_date: '2026-07-10', category: 'Fiction' },
  { id: 'b16', title: 'Train to Pakistan', author: 'Khushwant Singh', status: 'available', issued_to: null, due_date: null, category: 'Fiction' },
  { id: 'b17', title: 'My Family and Other Animals', author: 'Gerald Durrell', status: 'available', issued_to: null, due_date: null, category: 'Fiction' },
  { id: 'b18', title: 'The Book of Indian Birds', author: 'Sálim Ali', status: 'available', issued_to: null, due_date: null, category: 'Nature' },
]

// ── Bus routes (waypoints + stops drive busSimulator.js). Coords ≈ Bengaluru.
export const bus_routes = [
  {
    id: 'br1',
    route_name: 'Route 1 — Whitefield / Marathahalli',
    driver_name: 'Suresh Gowda',
    driver_phone: '+91 90000 33302',
    bus_no: 'KA-01-OM-1',
    current_lat: 12.9698,
    current_lng: 77.7500,
    waypoints: [
      [12.9698, 77.7500],
      [12.9569, 77.7011],
      [12.9400, 77.6500],
      [12.9345, 77.6100],
    ],
    stops: [
      { name: 'Whitefield Forum', lat: 12.9698, lng: 77.7500, time: '7:00 AM' },
      { name: 'Marathahalli Bridge', lat: 12.9569, lng: 77.7011, time: '7:20 AM' },
      { name: 'Agara Lake', lat: 12.9400, lng: 77.6500, time: '7:40 AM' },
      { name: 'OM Public School', lat: 12.9345, lng: 77.6100, time: '7:55 AM' },
    ],
  },
  {
    id: 'br2',
    route_name: 'Route 2 — Jayanagar / JP Nagar',
    driver_name: 'Basavaraj M',
    driver_phone: '+91 90000 33303',
    bus_no: 'KA-01-OM-2',
    current_lat: 12.9298,
    current_lng: 77.5855,
    waypoints: [
      [12.9298, 77.5855],
      [12.9150, 77.5900],
      [12.9250, 77.6000],
      [12.9345, 77.6100],
    ],
    stops: [
      { name: 'Jayanagar 4th Block', lat: 12.9298, lng: 77.5855, time: '7:15 AM' },
      { name: 'JP Nagar Phase 2', lat: 12.9150, lng: 77.5900, time: '7:30 AM' },
      { name: 'BTM Layout', lat: 12.9250, lng: 77.6000, time: '7:45 AM' },
      { name: 'OM Public School', lat: 12.9345, lng: 77.6100, time: '7:55 AM' },
    ],
  },
  {
    id: 'br3',
    route_name: 'Route 3 — Indiranagar / Koramangala',
    driver_name: 'Ramesh Kumar',
    driver_phone: '+91 90000 33301',
    bus_no: 'KA-01-OM-3',
    current_lat: 12.9719,
    current_lng: 77.6412,
    waypoints: [
      [12.9784, 77.6408],
      [12.9719, 77.6412],
      [12.9668, 77.6300],
      [12.9611, 77.6210],
      [12.9552, 77.6180],
      [12.9507, 77.6108],
      [12.9345, 77.6100],
    ],
    stops: [
      { name: 'CMH Road Stop', lat: 12.9784, lng: 77.6408, time: '7:15 AM' },
      { name: 'Indiranagar Metro', lat: 12.9719, lng: 77.6412, time: '7:22 AM' },
      { name: 'Domlur Bridge', lat: 12.9611, lng: 77.6210, time: '7:31 AM' },
      { name: 'Koramangala 4th Block', lat: 12.9507, lng: 77.6108, time: '7:42 AM' },
      { name: 'OM Public School', lat: 12.9345, lng: 77.6100, time: '7:55 AM' },
    ],
  },
]

// ── Admissions (status stepper: Enquiry → Document Review → Interview → Approved) ──
export const admissions = [
  { id: 'a1', applicant_name: 'Aryan Saxena', class_applied: 'Grade 7', status: 'Interview', submitted_date: '2026-07-08', parent_name: 'Rakesh Saxena', phone: '+91 98450 44001' },
  { id: 'a2', applicant_name: 'Ishita Roy', class_applied: 'Grade 6', status: 'Document Review', submitted_date: '2026-07-14', parent_name: 'Sombit Roy', phone: '+91 98450 44002' },
  { id: 'a3', applicant_name: 'Krish Menon', class_applied: 'Grade 9', status: 'Approved', submitted_date: '2026-06-30', parent_name: 'Gita Menon', phone: '+91 98450 44003' },
  { id: 'a4', applicant_name: 'Tara Iyer', class_applied: 'Grade 8', status: 'Enquiry', submitted_date: '2026-07-21', parent_name: 'Mohan Iyer', phone: '+91 98450 44004' },
  { id: 'a5', applicant_name: 'Neel Gupta', class_applied: 'Grade 6', status: 'Document Review', submitted_date: '2026-07-16', parent_name: 'Anil Gupta', phone: '+91 98450 44005' },
]

// ── MCQ quiz bank (Student + LMS auto-grading) ──
export const quiz = {
  id: 'qz1',
  title: 'Science — Chapter 5: Force & Motion',
  subject: 'Science',
  questions: [
    { id: 'q1', q: 'What is the SI unit of force?', options: ['Joule', 'Newton', 'Watt', 'Pascal'], answer: 1 },
    { id: 'q2', q: 'An object at rest stays at rest unless acted upon by a force. This is:', options: ['Newton’s 1st Law', 'Newton’s 2nd Law', 'Newton’s 3rd Law', 'Law of Gravitation'], answer: 0 },
    { id: 'q3', q: 'Acceleration is defined as the rate of change of:', options: ['Distance', 'Speed', 'Velocity', 'Momentum'], answer: 2 },
    { id: 'q4', q: 'Which quantity is a vector?', options: ['Mass', 'Time', 'Displacement', 'Temperature'], answer: 2 },
    { id: 'q5', q: 'For every action there is an equal and opposite reaction. This is:', options: ['Newton’s 1st Law', 'Newton’s 2nd Law', 'Newton’s 3rd Law', 'Hooke’s Law'], answer: 2 },
  ],
}

// ── Achievement badges (Student / Parent) ──
export const badges = [
  { id: 'bd1', name: 'Perfect Attendance', icon: 'CalendarCheck', earned: true, color: 'paid' },
  { id: 'bd2', name: 'Math Whiz', icon: 'Calculator', earned: true, color: 'brand' },
  { id: 'bd3', name: 'Science Star', icon: 'FlaskConical', earned: true, color: 'brand' },
  { id: 'bd4', name: 'Bookworm', icon: 'BookOpen', earned: true, color: 'brand' },
  { id: 'bd5', name: 'Sports Champion', icon: 'Trophy', earned: false, color: 'upcoming' },
  { id: 'bd6', name: 'Top of Class', icon: 'Crown', earned: false, color: 'upcoming' },
]

// ── Academic Calendar (Events) ──
export const calendar_events = [
  { id: 'cal1', date: '2026-07-15', title: 'Mid-Term Examinations Begin', type: 'academic' },
  { id: 'cal2', date: '2026-08-02', title: 'Parent-Teacher Meeting', type: 'meeting' },
  { id: 'cal3', date: '2026-08-15', title: 'Independence Day Holiday', type: 'holiday' },
  { id: 'cal4', date: '2026-09-05', title: 'Teachers Day Celebration', type: 'event' },
]

// ── Messages (1-on-1 Chat) ──
export const messages = [
  { id: 'msg1', senderId: 'p1', receiverId: 't1', content: 'Hello Anjali ma\'am, Aarav is struggling a bit with the quadratic equations homework.', timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), read: true },
  { id: 'msg2', senderId: 't1', receiverId: 'p1', content: 'Hi Meera, no worries. I will review it with him during the break tomorrow.', timestamp: new Date(Date.now() - 3600000 * 23).toISOString(), read: true },
]

// ── Dynamic Seeding for Realistic Scale ──
;(function seedData() {
  // Add more buses
  for (let i = 4; i <= 6; i++) {
    bus_routes.push({
      id: `br${i}`,
      route_name: `Route ${i} — Extended City Line`,
      driver_name: `Driver ${i}`,
      driver_phone: `+91 90000 4440${i}`,
      bus_no: `KA-01-OM-${i}`,
      current_lat: 12.9345 + (Math.random() * 0.05 - 0.025),
      current_lng: 77.6100 + (Math.random() * 0.05 - 0.025),
      waypoints: [
        [12.9345 + (Math.random() * 0.05 - 0.025), 77.6100 + (Math.random() * 0.05 - 0.025)],
        [12.9345, 77.6100],
      ],
      stops: [
        { name: `Stop ${i}A`, lat: 12.9400, lng: 77.6200, time: '7:15 AM' },
        { name: 'OM Public School', lat: 12.9345, lng: 77.6100, time: '7:55 AM' },
      ],
    })
  }

  // Add more teachers (up to 24)
  const fNames = ['Amit', 'Raj', 'Sita', 'Pooja', 'Karan', 'Neha', 'Ravi', 'Sneha', 'Vijay', 'Kavya']
  const lNames = ['Sharma', 'Verma', 'Nair', 'Iyer', 'Reddy', 'Singh', 'Patel', 'Das', 'Kumar', 'Gowda']
  for (let i = 7; i <= 24; i++) {
    const fn = fNames[Math.floor(Math.random() * fNames.length)]
    const ln = lNames[Math.floor(Math.random() * lNames.length)]
    teachers.push({
      id: `t${i}`, name: `${fn} ${ln}`, subject: SUBJECTS[i % SUBJECTS.length],
      photo_url: null, phone: `+91 98860 110${(i < 10 ? '0'+i : i)}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@ompublicschool.edu.in`,
      experience: 2 + Math.floor(Math.random() * 15),
      classes: [BATCHES[i % BATCHES.length]],
    })
  }

  // Add more students (up to 400)
  const currentStudentsCount = students.length
  for (let i = currentStudentsCount + 1; i <= 400; i++) {
    const fn = fNames[Math.floor(Math.random() * fNames.length)]
    const ln = lNames[Math.floor(Math.random() * lNames.length)]
    const batch = BATCHES[Math.floor(Math.random() * BATCHES.length)]
    let cls = 'Grade 10'
    if (batch.startsWith('6')) cls = 'Grade 6'
    else if (batch.startsWith('7')) cls = 'Grade 7'
    else if (batch.startsWith('8')) cls = 'Grade 8'
    else if (batch.startsWith('9')) cls = 'Grade 9'

    const parentId = `p${i}`
    
    // Add Parent
    parents.push({
      id: parentId, name: `Parent of ${fn}`, phone: `+91 90000 55${i.toString().padStart(3, '0')}`,
      children_ids: [`s${i}`], photo_url: null, occupation: 'Professional', email: `parent${i}@gmail.com`
    })

    const fee_status_rand = Math.random()
    const fee_status = fee_status_rand > 0.8 ? 'overdue' : fee_status_rand > 0.5 ? 'upcoming' : 'paid'

    // Add Student
    students.push({
      id: `s${i}`, name: `${fn} ${ln}`, class: cls, batch: batch, roll: (i % 40) + 1,
      parent_id: parentId, gender: Math.random() > 0.5 ? 'M' : 'F', dob: '2012-05-15',
      blood_group: 'O+', admission_no: `OM-2023-${i.toString().padStart(4, '0')}`,
      attendance_pct: 60 + Math.floor(Math.random() * 40), fee_status,
      risk_score: Math.floor(Math.random() * 100), photo_url: null
    })

    // Add Fee
    fees.push({
      id: `f${i}`, student_id: `s${i}`, amount_due: 45000,
      amount_paid: fee_status === 'paid' ? 45000 : fee_status === 'upcoming' ? 30000 : 15000,
      due_date: fee_status === 'overdue' ? '2026-06-01' : '2026-08-01',
      status: fee_status, late_fee_amount: fee_status === 'overdue' ? 500 : 0,
      installments: []
    })
  }

  // Add Health Records to all students
  const ALLERGIES = ['None', 'Peanuts', 'Dust', 'Pollen', 'Penicillin', 'None', 'None', 'None']
  const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']
  students.forEach((s, idx) => {
    s.health = {
      blood_group: s.blood_group || BLOOD_GROUPS[Math.floor(Math.random() * BLOOD_GROUPS.length)],
      allergies: ALLERGIES[Math.floor(Math.random() * ALLERGIES.length)],
      emergency_contact: parents.find(p => p.children_ids.includes(s.id))?.phone || '+91 99000 11111',
      vaccination_status: 'Fully Vaccinated',
      medical_history: Math.random() > 0.85 ? 'Asthma (Mild)' : 'No major history'
    }
  })
})()
