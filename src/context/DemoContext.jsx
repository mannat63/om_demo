import { createContext, useContext, useState, useCallback, useMemo, useRef } from 'react'

const VIEW_LABEL = { admin: 'Admin', parent: 'Parent', student: 'Student', teacher: 'Teacher' }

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

  // Transition splash (logo loading animation) — replays on sign-in & portal switch.
  const [splash, setSplash] = useState(null) // { message, id } | null
  const splashId = useRef(0)
  const triggerSplash = useCallback((message) => {
    splashId.current += 1
    setSplash({ message, id: splashId.current })
  }, [])
  const clearSplash = useCallback(() => setSplash(null), [])

  const persist = useCallback((patch) => {
    const next = { authed, view, activeChildId, ...patch }
    saveSession(next)
  }, [authed, view, activeChildId])

  const login = useCallback(() => {
    setAuthed(true)
    persist({ authed: true })
    triggerSplash('Signing you in…')
  }, [persist, triggerSplash])

  const logout = useCallback(() => {
    setAuthed(false)
    setSplash(null)
    saveSession({})
  }, [])

  const setView = useCallback(
    (v) => {
      setViewState(v)
      persist({ view: v })
      triggerSplash(`Opening ${VIEW_LABEL[v] || 'the'} portal`)
    },
    [persist, triggerSplash],
  )

  const selectChild = useCallback(
    (id) => {
      setActiveChildId(id)
      persist({ activeChildId: id })
    },
    [persist],
  )

  const value = useMemo(
    () => ({ authed, view, setView, login, logout, activeChildId, selectChild, splash, clearSplash }),
    [authed, view, setView, login, logout, activeChildId, selectChild, splash, clearSplash],
  )

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

export function useDemo() {
  const ctx = useContext(DemoContext)
  if (!ctx) throw new Error('useDemo must be used within DemoProvider')
  return ctx
}
