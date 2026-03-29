import { lazy, Suspense } from 'react'
import ErrorBoundary from './components/error-boundary/ErrorBoundary.view'
import AppSuspenseFallback from './components/app-shell/AppSuspenseFallback.view'

const Home = lazy(() => import('./page/home/home.view'))

/**
 * App shell: isolates route-level failures and async chunk loading from the rest of the tree.
 * - ErrorBoundary: recoverable UI for uncaught render errors under Home.
 * - Suspense: fallback while the Home chunk is fetched (code-splitting).
 */
const App = () => {
  return (
    <ErrorBoundary>
      <Suspense fallback={<AppSuspenseFallback />}>
        <Home />
      </Suspense>
    </ErrorBoundary>
  )
}

export default App
