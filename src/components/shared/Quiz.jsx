import { useState } from 'react'
import { CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getQuiz } from '@/lib/dataStore'
import { cn } from '@/lib/utils'

/**
 * Quiz — SHARED auto-graded MCQ (spec §4.2 Student & §4.7 LMS).
 * Instant scoring, per-question right/wrong reveal.
 */
export function Quiz() {
  const quiz = getQuiz()
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const score = quiz.questions.reduce((n, q) => (answers[q.id] === q.answer ? n + 1 : n), 0)
  const pct = Math.round((score / quiz.questions.length) * 100)
  const allAnswered = Object.keys(answers).length === quiz.questions.length

  const reset = () => {
    setAnswers({})
    setSubmitted(false)
  }

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>{quiz.title}</CardTitle>
          <p className="text-xs text-muted">{quiz.subject} · {quiz.questions.length} questions · auto-graded</p>
        </div>
        {submitted && (
          <div className="flex items-center gap-2 rounded-xl bg-accent-soft px-3 py-1.5">
            <Trophy className="h-4 w-4 text-accent" />
            <span className="font-bold text-accent">{score}/{quiz.questions.length}</span>
            <Badge tone={pct >= 60 ? 'paid' : 'overdue'}>{pct}%</Badge>
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-5">
        {quiz.questions.map((q, qi) => (
          <div key={q.id}>
            <p className="mb-2 text-sm font-medium text-content">
              {qi + 1}. {q.q}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {q.options.map((opt, oi) => {
                const chosen = answers[q.id] === oi
                const correct = q.answer === oi
                let style = 'border-line hover:border-accent hover:bg-accent-soft'
                if (submitted) {
                  if (correct) style = 'border-status-paid bg-status-paid-bg text-status-paid'
                  else if (chosen) style = 'border-status-overdue bg-status-overdue-bg text-status-overdue'
                  else style = 'border-line opacity-70'
                } else if (chosen) {
                  style = 'border-accent bg-accent-soft text-accent'
                }
                return (
                  <button
                    key={oi}
                    disabled={submitted}
                    onClick={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                    className={cn('flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm font-medium transition-all', style)}
                  >
                    <span className={cn('grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs', chosen || (submitted && correct) ? 'border-current' : 'border-line text-muted')}>
                      {String.fromCharCode(65 + oi)}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {submitted && correct && <CheckCircle2 className="h-4 w-4" />}
                    {submitted && chosen && !correct && <XCircle className="h-4 w-4" />}
                  </button>
                )
              })}
            </div>
          </div>
        ))}

        <div className="flex items-center gap-2 border-t border-line pt-4">
          {!submitted ? (
            <Button disabled={!allAnswered} onClick={() => setSubmitted(true)}>
              Submit Quiz {!allAnswered && `(${Object.keys(answers).length}/${quiz.questions.length})`}
            </Button>
          ) : (
            <>
              <p className="text-sm text-muted">
                {pct >= 80 ? 'Excellent work! 🎉' : pct >= 60 ? 'Good job — keep practising.' : 'Review the topic and try again.'}
              </p>
              <Button variant="outline" className="ml-auto" onClick={reset}>
                <RotateCcw className="h-4 w-4" /> Retake
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
