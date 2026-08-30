import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { AlertTriangle } from 'lucide-react'

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, info: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    this.setState({ info })
    console.error("ErrorBoundary caught an error", error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center h-screen bg-canvas p-4">
          <Card className="w-full max-w-2xl border-overdue">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-status-overdue font-bold text-xl">
                <AlertTriangle />
                React Render Error
              </div>
              <p className="font-mono text-sm bg-surface-2 p-4 rounded text-content whitespace-pre-wrap">
                {this.state.error?.toString()}
              </p>
              {this.state.info && (
                <p className="font-mono text-xs bg-surface-2 p-4 rounded text-muted whitespace-pre-wrap overflow-auto max-h-64">
                  {this.state.info.componentStack}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      )
    }

    return this.props.children
  }
}
