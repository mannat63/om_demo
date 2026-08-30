// ============================================================================
// busSimulator.js — MOCK GPS animation (master prompt §5).
//
// Interpolates a bus marker smoothly along a list of [lat,lng] waypoints so it
// *visibly moves* on the Leaflet map during the demo — no GPS hardware, no
// backend. Also reports the nearest upcoming stop + a decrementing ETA so the
// "Bus arriving in 5 minutes" push can be triggered on cue.
// ============================================================================

/** Linear interpolate between two [lat,lng] points. */
function lerp(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}

function distMeters(a, b) {
  // Rough equirectangular distance — plenty accurate for a city-scale demo.
  const R = 6371000
  const dLat = ((b[0] - a[0]) * Math.PI) / 180
  const dLng = ((b[1] - a[1]) * Math.PI) / 180
  const lat = ((a[0] + b[0]) / 2) * (Math.PI / 180)
  const x = dLng * Math.cos(lat)
  return Math.sqrt(dLat * dLat + x * x) * R
}

/**
 * createBusSimulator(waypoints, opts)
 *   opts.segmentMs  — time to travel one waypoint→waypoint segment (default 6s)
 *   opts.tickMs     — animation frame interval (default 1000ms)
 *   opts.onUpdate   — ({ position, segmentIndex, progress, totalProgress }) => void
 *
 * Returns { start, stop, reset, isRunning }.
 */
export function createBusSimulator(waypoints, opts = {}) {
  const segmentMs = opts.segmentMs ?? 6000
  const tickMs = opts.tickMs ?? 1000
  const onUpdate = opts.onUpdate ?? (() => {})

  let seg = 0 // current segment index (from waypoints[seg] → waypoints[seg+1])
  let elapsed = 0 // ms elapsed within current segment
  let timer = null

  function frame() {
    elapsed += tickMs
    let t = elapsed / segmentMs
    if (t >= 1) {
      t = 0
      elapsed = 0
      seg++
      if (seg >= waypoints.length - 1) {
        // Reached the school — hold at the last waypoint and stop.
        seg = waypoints.length - 2
        t = 1
        emit(1)
        stop()
        return
      }
    }
    emit(t)
  }

  function emit(t) {
    const a = waypoints[seg]
    const b = waypoints[seg + 1]
    const position = lerp(a, b, t)
    const totalProgress = (seg + t) / (waypoints.length - 1)
    onUpdate({ position, segmentIndex: seg, progress: t, totalProgress })
  }

  function start() {
    if (timer) return
    emit(0)
    timer = setInterval(frame, tickMs)
  }
  function stop() {
    if (timer) clearInterval(timer)
    timer = null
  }
  function reset() {
    stop()
    seg = 0
    elapsed = 0
    emit(0)
  }

  return { start, stop, reset, get isRunning() { return !!timer } }
}

/**
 * nearestStopETA — given a live position and the list of stops, return the
 * next stop ahead and a mock ETA in seconds (based on straight-line distance
 * and an assumed 25 km/h city speed). Sells the "live ETA" counter cheaply.
 */
export function nearestStopETA(position, stops, avgSpeedKmh = 25) {
  const speedMps = (avgSpeedKmh * 1000) / 3600
  let best = null
  for (const s of stops) {
    const d = distMeters(position, [s.lat, s.lng])
    const eta = Math.round(d / speedMps)
    if (!best || d < best.distance) best = { stop: s, distance: d, etaSec: eta }
  }
  return best
}

export { distMeters }
