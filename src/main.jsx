import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { DemoProvider } from './context/DemoContext.jsx'
import { LanguageProvider } from './lib/i18n.jsx'
import { ToastProvider } from './components/ui/toast.jsx'
import { ErrorBoundary } from './ErrorBoundary.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <LanguageProvider>
          <DemoProvider>
            <ToastProvider>
              <App />
            </ToastProvider>
          </DemoProvider>
        </LanguageProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)
