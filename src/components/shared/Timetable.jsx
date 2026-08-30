import { Card, CardContent } from '@/components/ui/card'

// Static weekly timetable (spec §4.2 / §4.3). Colour by subject for scanability.
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const PERIODS = ['8:00', '8:50', '9:40', '10:50', '11:40', '12:30']
const SUBJECT_COLORS = {
  Math: 'bg-accent-soft text-accent',
  Science: 'bg-emerald-50 text-emerald-700',
  English: 'bg-amber-50 text-amber-700',
  Social: 'bg-sky-50 text-sky-700',
  Hindi: 'bg-rose-50 text-rose-700',
  CS: 'bg-violet-50 text-violet-700',
  PE: 'bg-teal-50 text-teal-700',
  Lib: 'bg-surface-2 text-muted',
}
// [period][day]
const GRID = [
  ['Math', 'Science', 'English', 'Social', 'Hindi'],
  ['Science', 'Math', 'Hindi', 'English', 'CS'],
  ['English', 'Social', 'Math', 'Science', 'Social'],
  ['Hindi', 'CS', 'Science', 'Math', 'English'],
  ['Social', 'English', 'CS', 'Hindi', 'Math'],
  ['PE', 'Lib', 'PE', 'Science', 'PE'],
]

export function Timetable() {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-separate border-spacing-1 text-center text-sm">
            <thead>
              <tr>
                <th className="w-16 text-xs font-semibold uppercase text-muted">Time</th>
                {DAYS.map((d) => (
                  <th key={d} className="text-xs font-semibold uppercase text-muted">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GRID.map((row, pi) => (
                <tr key={pi}>
                  <td className="text-xs font-medium text-muted">{PERIODS[pi]}</td>
                  {row.map((subj, di) => (
                    <td key={di}>
                      <div className={`rounded-lg px-2 py-2.5 text-xs font-semibold ${SUBJECT_COLORS[subj] || 'bg-surface-2 text-muted'}`}>
                        {subj}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
