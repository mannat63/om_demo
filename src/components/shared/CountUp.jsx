import { useEffect, useRef, useState } from 'react'

const easeOut = (t) => 1 - Math.pow(1 - t, 3)

/**
 * CountUp — animates 0 → value on mount (ease-out).
 * Props: value (number), duration (ms), format (fn), prefix, suffix.
 */
export function CountUp({ value = 0, duration = 1200, format, prefix = '', suffix = '', className }) {
  const [display, setDisplay] = useState(0)
  const raf = useRef()

  useEffect(() => {
    const start = performance.now()
    const from = 0
    const to = Number(value) || 0
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      setDisplay(from + (to - from) * easeOut(p))
      if (p < 1) raf.current = requestAnimationFrame(tick)
      else setDisplay(to)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [value, duration])

  const rounded = Math.round(display)
  const text = format ? format(rounded) : rounded.toLocaleString('en-IN')
  return <span className={className}>{prefix}{text}{suffix}</span>
}
