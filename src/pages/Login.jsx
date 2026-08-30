import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, User, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/input'
import { Logo } from '@/components/shared/Logo'
import { useDemo } from '@/context/DemoContext'
import { INSTITUTE } from '@/lib/mockData'

const DEMO_USER = 'admin'
const DEMO_PASS = 'demo123'

export function Login() {
  const { login } = useDemo()
  const navigate = useNavigate()
  const [username, setUsername] = useState(DEMO_USER)
  const [password, setPassword] = useState(DEMO_PASS)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')
    
    // Simulate slight network delay for premium feel
    setTimeout(() => {
      if (username.trim() === DEMO_USER && password === DEMO_PASS) {
        login()
        navigate('/admin')
      } else {
        setError('Invalid credentials. Try admin / demo123')
        setIsSubmitting(false)
      }
    }, 600)
  }

  // Pre-fill effect with a slight stagger for a cool entrance
  useEffect(() => {
    setUsername('')
    setPassword('')
    const t1 = setTimeout(() => setUsername(DEMO_USER), 400)
    const t2 = setTimeout(() => setPassword(DEMO_PASS), 800)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div className="flex min-h-screen selection:bg-accent selection:text-white">
      {/* Left brand panel — Premium Mesh Gradient */}
      <div className="relative hidden w-[55%] flex-col justify-between overflow-hidden bg-slate-950 p-12 text-white lg:flex">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-accent/30 blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute top-[40%] -right-[20%] w-[60%] h-[60%] rounded-full bg-purple-600/20 blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '10s' }} />
          <div className="absolute -bottom-[20%] left-[20%] w-[80%] h-[80%] rounded-full bg-blue-600/20 blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '12s' }} />
          {/* Subtle inline noise overlay (self-contained — no external asset) */}
          <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }}></div>
        </div>

        <div className="relative z-10 flex items-center gap-3 animate-in fade-in slide-in-from-top-8 duration-1000">
          <Logo size={48} rounded="rounded-xl" ring={false} className="shadow-lg shadow-black/30" />
          <div className="leading-tight">
            <span className="block font-display text-xl font-bold tracking-tight text-white">OM Public School</span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">Powered by Intellogy</span>
          </div>
        </div>

        <div className="relative z-10 animate-in fade-in slide-in-from-left-8 duration-1000 delay-300 fill-mode-both">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 mb-6 backdrop-blur-md">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-white/80">Version 4.0 is here</span>
          </div>
          <h1 className="text-5xl font-bold leading-[1.1] tracking-tight text-white lg:text-6xl">
            The complete<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/60">
              School Operating System.
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-white/60 leading-relaxed font-light">
            Fees, students, transport, communication and admissions — one unified platform
            for <span className="text-white font-medium">{INSTITUTE.name}</span>.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {['Finance', 'Transport & Contacts', 'AI Test Generator', 'Parent App'].map((f, i) => (
              <span 
                key={f} 
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-md hover:bg-white/10 transition-colors cursor-default animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both"
                style={{ animationDelay: `${500 + (i * 100)}ms` }}
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-sm text-white/40 animate-in fade-in duration-1000 delay-700 fill-mode-both">
          <p>© {new Date().getFullYear()} OM Public School · Powered by Intellogy</p>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" />
            <span>Enterprise Grade Security</span>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="relative flex w-full items-center justify-center bg-canvas p-6 lg:w-[45%]">
        {/* Subtle background gradient for depth on right side */}
        <div className="absolute inset-0 bg-gradient-to-b from-canvas via-canvas to-surface/50 pointer-events-none z-0" />
        
        <div className="w-full max-w-md z-10">
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <Logo size={48} rounded="rounded-xl" />
            <span className="font-display text-xl font-bold tracking-tight text-content sm:text-2xl">OM Public School</span>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h2 className="text-3xl font-bold tracking-tight text-content">Welcome back</h2>
            <p className="mt-2 text-base text-muted">Sign in to the {INSTITUTE.name} dashboard.</p>
          </div>

          <form onSubmit={submit} className="mt-10 space-y-5 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-content/90">Username</Label>
              <div className="relative group">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted transition-colors group-focus-within:text-accent" />
                <Input
                  className="pl-10 h-12 bg-surface border-line/60 focus:bg-canvas transition-colors shadow-sm"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-semibold text-content/90">Password</Label>
                <a href="#" className="text-xs font-medium text-accent hover:underline">Forgot password?</a>
              </div>
              <div className="relative group">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted transition-colors group-focus-within:text-accent" />
                <Input
                  className="pl-10 h-12 bg-surface border-line/60 focus:bg-canvas transition-colors shadow-sm font-mono text-lg tracking-widest placeholder:tracking-normal placeholder:font-sans placeholder:text-sm"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-status-overdue-bg p-3 text-sm text-status-overdue animate-in fade-in slide-in-from-top-2">
                {error}
              </div>
            )}

            <Button 
              type="submit" 
              size="lg" 
              className="w-full h-12 mt-2 text-base shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Authenticating...
                </div>
              ) : (
                <>Sign in <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" /></>
              )}
            </Button>
          </form>

          <div className="mt-10 rounded-xl border border-line bg-surface/50 p-4 text-center text-sm text-muted animate-in fade-in duration-1000 delay-500 fill-mode-both shadow-sm">
            Demo credentials pre-filled
            <div className="mt-1 font-mono font-semibold text-content bg-canvas rounded py-1 px-2 inline-block mx-auto border border-line/50">
              admin / demo123
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
