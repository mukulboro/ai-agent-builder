import type { ErrorInfo, ReactNode } from 'react'

export type ErrorBoundaryProps = {
  children: ReactNode
}

export type ErrorBoundaryState = {
  hasError: boolean
  error: Error | null
}

export type ErrorBoundaryErrorInfo = ErrorInfo
