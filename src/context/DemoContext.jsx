import { createContext, useContext, useState, useCallback, useMemo } from 'react'

// ============================================================================
// DemoContext — single source of truth for the demo session (spec §3).
//   • one hardcoded admin login (no signup, no roles)
//   • a "View As" switcher: Admin / Parent / Student / Teacher
//   • fixed demo identities per view so screens always have real data
// ============================================================================

const DemoContext = createContext(null)

// Demo identities (who you "are" in each view)
export const DEMO_IDENTITY = {
  parent: 'p1', // Meera Sharma (2 children → multi-child switcher)
  student: 's1', // Aarav Sharma
  teacher: 't1', // Anjali Menon
}

const STORAGE_KEY = 'intellogy-demo-session'

function loadSession() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}
function saveSession(s) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(s))
  } catch {
    /* ignore */
  }
}

export function DemoProvider({ children }) {
  const initial = loadSession()
  const [authed, setAuthed] = useState(!!initial.authed)
  const [view, setViewState] = useState(initial.view || 'admin')
  // Parent's currently-selected child (multi-child switcher)
  const [activeChildId, setActiveChildId] = useState(initial.activeChildId || 's1')

  const persist = useCallback((patch) => {
    const next = { authed, view, activeChildId, ...patch }
    saveSession(next)
  }, [authed, view, activeChildId])

  const login = useCallback(() => {
    setAuthed(true)
    persist({ authed: true })
  }, [persist])

  const logout = useCallback(() => {
    setAuthed(false)
    saveSession({})
  }, [])

  const setView = useCallback(
    (v) => {
      setViewState(v)
      persist({ view: v })
    },
    [persist],
  )

  const selectChild = useCallback(
    (id) => {
      setActiveChildId(id)
      persist({ activeChildId: id })
    },
    [persist],
  )

  const value = useMemo(
    () => ({ authed, view, setView, login, logout, activeChildId, selectChild }),
    [authed, view, setView, login, logout, activeChildId, selectChild],
  )

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

export function useDemo() {
  const ctx = useContext(DemoContext)
  if (!ctx) throw new Error('useDemo must be used within DemoProvider')
  return ctx
}
