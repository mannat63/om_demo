import { useState, useRef, useEffect } from 'react'
import { Brain, Send, Sparkles, User } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { answerQuery, SUGGESTED } from './brainEngine'
import { cn } from '@/lib/utils'

const TONE_DOT = { paid: 'bg-status-paid', upcoming: 'bg-status-upcoming', overdue: 'bg-status-overdue', brand: 'bg-accent' }

export function InstituteBrain() {
  const [messages, setMessages] = useState([
    {
      role: 'brain',
      text: "Hi! I'm your Institute Brain. Ask me anything about your school — I read your live data in real time. What would you like to know?",
    },
  ])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, thinking])

  const ask = (text) => {
    const q = (text ?? input).trim()
    if (!q || thinking) return
    setMessages((m) => [...m, { role: 'user', text: q }])
    setInput('')
    setThinking(true)
    // Brief "thinking" delay so it reads like a real assistant.
    setTimeout(() => {
      const ans = answerQuery(q)
      setMessages((m) => [...m, { role: 'brain', ...ans }])
      setThinking(false)
    }, 650)
  }

  return (
    <Card className="flex h-[560px] flex-col overflow-hidden">
      <CardHeader className="flex-row items-center gap-3 border-b border-line">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-accent-fg">
          <Brain className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <CardTitle className="flex items-center gap-2">
            Institute Brain
            <Badge tone="brand" className="gap-1"><Sparkles className="h-3 w-3" /> AI</Badge>
          </CardTitle>
          <p className="text-xs text-muted">Answers from your live school data</p>
        </div>
        <span className="flex items-center gap-1.5 text-xs text-status-paid">
          <span className="h-2 w-2 rounded-full bg-status-paid" /> Online
        </span>
      </CardHeader>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto bg-surface-2/50 p-4">
        {messages.map((m, i) => (
          <Message key={i} m={m} onAsk={ask} />
        ))}
        {thinking && (
          <div className="flex items-center gap-2 text-muted">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent text-accent-fg">
              <Brain className="h-4 w-4" />
            </div>
            <div className="flex gap-1 rounded-2xl bg-surface px-4 py-3 shadow-card">
              <Dot /> <Dot delay="150ms" /> <Dot delay="300ms" />
            </div>
          </div>
        )}
      </div>

      {/* Suggestions + input */}
      <div className="border-t border-line bg-surface p-3">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {SUGGESTED.slice(0, 4).map((s) => (
            <button
              key={s}
              onClick={() => ask(s)}
              className="rounded-full border border-line bg-surface px-2.5 py-1 text-xs text-muted hover:border-accent hover:bg-accent-soft hover:text-accent"
            >
              {s}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); ask() }}
          className="flex items-center gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about fees, attendance, risk, admissions…"
          />
          <Button type="submit" size="icon" disabled={thinking}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </Card>
  )
}

function Message({ m, onAsk }) {
  const isUser = m.role === 'user'
  return (
    <div className={cn('flex gap-2', isUser && 'flex-row-reverse')}>
      <div className={cn('grid h-8 w-8 shrink-0 place-items-center rounded-lg', isUser ? 'bg-surface-2 text-content' : 'bg-accent text-accent-fg')}>
        {isUser ? <User className="h-4 w-4" /> : <Brain className="h-4 w-4" />}
      </div>
      <div className={cn('max-w-[78%] rounded-2xl px-4 py-2.5 text-sm shadow-card', isUser ? 'bg-accent text-accent-fg' : 'bg-surface text-content')}>
        <p className="whitespace-pre-line">{m.text}</p>
        {m.items && (
          <div className="mt-2.5 space-y-1.5">
            {m.items.map((it, i) => (
              <div key={i} className="flex items-center gap-2 rounded-lg bg-surface-2 px-2.5 py-1.5">
                <span className={cn('h-2 w-2 shrink-0 rounded-full', TONE_DOT[it.tone] || 'bg-accent')} />
                <span className="text-sm font-medium text-content">{it.name}</span>
                <span className="ml-auto text-xs text-muted">{it.meta}</span>
              </div>
            ))}
          </div>
        )}
        {m.fallback && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {SUGGESTED.map((s) => (
              <button key={s} onClick={() => onAsk(s)} className="rounded-full border border-line px-2 py-0.5 text-xs text-accent hover:bg-accent-soft">
                {s}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function Dot({ delay = '0ms' }) {
  return <span className="h-2 w-2 animate-bounce rounded-full bg-muted" style={{ animationDelay: delay }} />
}
