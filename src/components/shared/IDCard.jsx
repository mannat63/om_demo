import { Avatar } from './Avatar'
import { getInstitute } from '@/lib/dataStore'
import { prettyDate } from '@/lib/utils'

// Static decorative "QR" placeholder
function QRPlaceholder({ className = '' }) {
  const cells = []
  for (let i = 0; i < 49; i++) {
    const on = (i * 7 + ((i % 5) * 3) + Math.floor(i / 7)) % 3 !== 0
    cells.push(on)
  }
  return (
    <svg viewBox="0 0 70 70" className={className} shapeRendering="crispEdges">
      <rect width="70" height="70" fill="white" />
      {cells.map((on, i) =>
        on ? <rect key={i} x={(i % 7) * 10} y={Math.floor(i / 7) * 10} width="10" height="10" fill="#0f172a" /> : null,
      )}
      {[[0, 0], [40, 0], [0, 40]].map(([x, y], k) => (
        <g key={k}>
          <rect x={x} y={y} width="30" height="30" fill="none" stroke="#0f172a" strokeWidth="6" />
        </g>
      ))}
    </svg>
  )
}

export function IDCard({ student, role = 'Student' }) {
  const inst = getInstitute()
  if (!student) return null
  
  return (
    <div className="relative flex w-[420px] max-w-full shrink-0 overflow-hidden rounded-[16px] bg-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)] ring-1 ring-black/10">
      {/* Decorative Backgrounds */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
      <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute -right-10 bottom-20 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />

      {/* Left side: Photo & Info */}
      <div className="relative z-10 flex w-[160px] flex-col items-center border-r border-gray-100 bg-gray-50/50 px-4 py-5 text-center">
        <div className="rounded-full bg-white p-1.5 shadow-md">
          <div className="h-24 w-24 overflow-hidden rounded-full ring-1 ring-line/50">
            <Avatar name={student.name} size="xl" className="h-full w-full object-cover" />
          </div>
        </div>
        <h3 className="mt-3 text-[15px] font-bold tracking-tight text-gray-900 leading-tight">{student.name}</h3>
        <Badge role={role} classGroup={student.class} batch={student.batch} />
        
        {/* Barcode inside the left column */}
        <div className="mt-auto pt-4 w-full">
          <div className="flex h-6 w-full items-center justify-center gap-[1px] opacity-70 grayscale mix-blend-multiply">
             {[3,1,2,3,1,1,2,1,3,2,1,1,2,3,1,2].map((w, i) => (
              <div key={i} className="h-full bg-gray-900" style={{ width: `${w}px` }} />
            ))}
          </div>
          <p className="mt-1 text-[7px] font-medium tracking-widest text-gray-500">{student.id.toUpperCase()}</p>
        </div>
      </div>

      {/* Right side: Institute & Details */}
      <div className="relative z-10 flex flex-1 flex-col">
        {/* Header Band */}
        <div className="relative flex items-center gap-3 bg-accent px-5 py-3 text-accent-fg">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-inner ring-1 ring-white/30">
            <img src="/OM_logo.jpeg" alt={inst.name} className="h-full w-full object-contain p-0.5" draggable={false} />
          </div>
          <div className="flex flex-col text-left">
            <p className="text-[13px] font-bold leading-tight tracking-tight">{inst.name}</p>
            <p className="text-[8px] font-medium uppercase tracking-[0.1em] opacity-80">{inst.tagline}</p>
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-x-2 gap-y-3 px-5 py-4 text-left">
          <Detail label="Adm. No." value={student.admission_no} />
          <Detail label="Roll No." value={student.roll} />
          <Detail label="D.O.B." value={prettyDate(student.dob)} />
          <Detail label="Blood Grp" value={student.blood_group} />
        </div>

        {/* QR & Address */}
        <div className="mt-auto flex items-end justify-between px-5 pb-4">
          <div className="text-[8px] font-medium leading-relaxed tracking-wide text-gray-500 pr-3">
            <span className="block font-bold text-gray-700 mb-0.5">Emergency Contact</span>
            {inst.phone.split(' ')[0]} <br />
            {inst.address.split(',')[0]}
          </div>
          <div className="shrink-0 rounded-lg bg-white p-1.5 shadow-sm ring-1 ring-black/5">
            <QRPlaceholder className="h-10 w-10" />
          </div>
        </div>
      </div>
    </div>
  )
}

function Detail({ label, value }) {
  return (
    <div className="flex flex-col">
      <span className="text-[8px] font-semibold uppercase tracking-wider text-gray-400">{label}</span>
      <span className="text-[11px] font-semibold text-gray-800">{value}</span>
    </div>
  )
}

function Badge({ role, classGroup, batch }) {
  return (
    <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2 py-0.5 ring-1 ring-accent/20">
      <span className="text-[9px] font-bold uppercase tracking-wider text-accent">{role}</span>
      <span className="h-1 w-1 rounded-full bg-accent/40" />
      <span className="text-[9px] font-bold text-accent">
        {classGroup} {batch}
      </span>
    </div>
  )
}
