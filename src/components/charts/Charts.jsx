import { useState, useEffect } from 'react'
import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line, AreaChart, Area,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'

// ── Read theme tokens from CSS vars so charts match light/dark automatically ──
function readVars() {
  if (typeof document === 'undefined') return {}
  const s = getComputedStyle(document.documentElement)
  const c = (n) => `rgb(${s.getPropertyValue(n).trim() || '0 0 0'})`
  return {
    accent: c('--accent'), muted: c('--muted'), line: c('--line'),
    surface: c('--surface'), content: c('--content'),
    paid: c('--paid'), upcoming: c('--upcoming'), overdue: c('--overdue'),
  }
}
function useThemeColors() {
  const [colors, setColors] = useState(readVars)
  useEffect(() => {
    const obs = new MutationObserver(() => setColors(readVars()))
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => obs.disconnect()
  }, [])
  return colors
}
export const CHART_COLORS = {}

function axisProps(c) {
  return { tick: { fontSize: 12, fill: c.muted }, axisLine: false, tickLine: false }
}
function tooltipStyle(c) {
  return {
    borderRadius: 10, border: `1px solid ${c.line}`, background: c.surface,
    boxShadow: '0 8px 24px -8px rgb(0 0 0 / 0.25)', fontSize: 13, color: c.content,
  }
}

export function FeeCollectionChart({ data }) {
  const c = useThemeColors()
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} barGap={6}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={c.line} />
        <XAxis dataKey="week" {...axisProps(c)} />
        <YAxis {...axisProps(c)} tickFormatter={(v) => `₹${v / 1000}k`} />
        <Tooltip contentStyle={tooltipStyle(c)} cursor={{ fill: c.line, opacity: 0.4 }} formatter={(v) => `₹${Number(v).toLocaleString('en-IN')}`} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: c.muted }} />
        <Bar dataKey="lastMonth" name="Last month" fill={c.muted} fillOpacity={0.3} radius={[4, 4, 0, 0]} />
        <Bar dataKey="thisMonth" name="This month" fill={c.accent} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function AttendanceTrendChart({ data }) {
  const c = useThemeColors()
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="attFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c.accent} stopOpacity={0.3} />
            <stop offset="100%" stopColor={c.accent} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={c.line} />
        <XAxis dataKey="label" {...axisProps(c)} />
        <YAxis domain={[60, 100]} {...axisProps(c)} tickFormatter={(v) => `${v}%`} />
        <Tooltip contentStyle={tooltipStyle(c)} formatter={(v) => `${v}%`} />
        <Area type="monotone" dataKey="value" stroke={c.accent} strokeWidth={2.5} fill="url(#attFill)" />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function BatchPerformanceChart({ data }) {
  const c = useThemeColors()
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} layout="vertical" margin={{ left: 8 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={c.line} />
        <XAxis type="number" domain={[0, 100]} {...axisProps(c)} tickFormatter={(v) => `${v}%`} />
        <YAxis type="category" dataKey="batch" width={54} {...axisProps(c)} />
        <Tooltip contentStyle={tooltipStyle(c)} cursor={{ fill: c.line, opacity: 0.4 }} formatter={(v) => `${v}%`} />
        <Bar dataKey="avg" name="Avg score" fill={c.accent} radius={[0, 4, 4, 0]} barSize={18} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function FeeStatusDonut({ data }) {
  const c = useThemeColors()
  const COLORS = { Paid: c.paid, Upcoming: c.upcoming, Overdue: c.overdue }
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={2} stroke={c.surface} strokeWidth={2}>
          {data.map((d) => (
            <Cell key={d.name} fill={COLORS[d.name]} />
          ))}
        </Pie>
        <Tooltip contentStyle={tooltipStyle(c)} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: c.muted }} />
      </PieChart>
    </ResponsiveContainer>
  )
}

export function PerformanceChart({ data, series }) {
  const c = useThemeColors()
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={c.line} />
        <XAxis dataKey="subject" {...axisProps(c)} />
        <YAxis domain={[0, 100]} {...axisProps(c)} />
        <Tooltip contentStyle={tooltipStyle(c)} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: c.muted }} />
        {series.map((s, i) => (
          <Line
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.label}
            stroke={i === 0 ? c.muted : c.accent}
            strokeWidth={2.5}
            dot={{ r: 3 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}
