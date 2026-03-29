import { Component, type ErrorInfo } from 'react'
import type {
  ErrorBoundaryProps,
  ErrorBoundaryState,
} from './static/errorBoundary.type'

/**
 * Catches render errors in the subtree and shows a recovery UI instead of a blank screen.
 * Does not catch event handlers, async code, or errors in the boundary itself.
 */
export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    const { hasError, error } = this.state

    if (hasError && error) {
      return (
        <div
          className="flex min-h-screen flex-col items-center justify-center gap-6 bg-neutral-50 px-4 py-12 font-sans"
          role="alert"
        >
          <div className="max-w-md rounded-2xl border border-danger-200 bg-surface p-8 text-center shadow-sm">
            <h1 className="text-lg font-bold text-neutral-900">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-neutral-600">
              The app hit an unexpected error. You can try loading again.
            </p>
            <pre className="mt-4 max-h-32 overflow-auto rounded-lg bg-neutral-100 p-3 text-left text-xs text-danger-800">
              {error.message}
            </pre>
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-6 rounded-xl bg-accent-600 px-4 py-2.5 text-sm font-semibold text-on-accent shadow-sm hover:bg-accent-700"
            >
              Try again
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
