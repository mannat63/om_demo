import { getInstitute } from '@/lib/dataStore'
import { prettyDate } from '@/lib/utils'
import { Award } from 'lucide-react'

/**
 * CertificateTemplate — the ONE certificate design, reused by Events +
 * achievements (master prompt §4.10).
 */
export function CertificateTemplate({
  recipient = 'Student Name',
  title = 'Certificate of Achievement',
  reason = 'in recognition of outstanding performance',
  date,
  signatory = 'Principal',
}) {
  const inst = getInstitute()
  return (
    <div className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-xl bg-surface p-1 shadow-card-hover">
      {/* Ornamental border */}
      <div className="rounded-lg border-2 border-brand-600/70 p-1">
        <div className="rounded-md border border-amber-300 bg-gradient-to-b from-white to-brand-50/40 px-8 py-10 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-fg shadow-lg">
            <Award className="h-7 w-7" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            {inst.name}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-content">{title}</h2>
          <p className="mt-4 text-sm text-muted">This certificate is proudly presented to</p>
          <p className="mt-2 border-b-2 border-dashed border-line pb-2 font-serif text-2xl font-bold text-accent">
            {recipient}
          </p>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted">{reason}</p>

          <div className="mt-8 flex items-end justify-between px-4 text-xs">
            <div className="text-center">
              <p className="font-serif text-lg italic text-content">{prettyDate(date)}</p>
              <p className="mt-1 border-t border-line pt-1 text-muted">Date</p>
            </div>
            <div className="grid h-16 w-16 place-items-center rounded-full border-2 border-amber-400 text-[8px] font-bold uppercase text-amber-500">
              Official<br />Seal
            </div>
            <div className="text-center">
              <p className="font-serif text-lg italic text-content">{signatory}</p>
              <p className="mt-1 border-t border-line pt-1 text-muted">Signature</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
