import type { ReactNode } from 'react'

/**
 * One “builder field”: title, optional validation error, optional hint, then controls.
 * Supports either a wrapped `role="group"` (profile cards, provider pills) or raw children (select + chips).
 */
export type BuilderFormFieldProps = {
  labelId: string
  label: ReactNode
  /** If set, renders `<label htmlFor={htmlFor}>` instead of a plain `<p>`. */
  htmlFor?: string

  errorId: string
  errorMessage?: string

  /** Helper line under the title; hidden while `errorMessage` is set. */
  hint?: ReactNode

  wrapControlsInGroup: boolean
  controlGroupClassName?: string
  groupShowsErrorOutline?: boolean

  errorPlacement?: 'below-label' | 'below-controls'
  rootClassName?: string

  children: ReactNode
}
