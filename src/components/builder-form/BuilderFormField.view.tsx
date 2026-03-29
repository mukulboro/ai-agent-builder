import {
  builderGroupErrorShellClass,
  labelClass,
} from '../../helper/Common.tailwind'
import type { BuilderFormFieldProps } from './static/builderFormField.type'

const ERROR_UNDER_LABEL_CLASS = 'mt-1 text-xs font-medium text-danger-600'
const ERROR_UNDER_CONTROL_CLASS = 'text-xs font-medium text-danger-600'
const HINT_CLASS = 'mt-1 text-xs text-neutral-500'

function mergeControlGroupClasses(
  layoutClass: string,
  showErrorOutline: boolean,
): string {
  return [layoutClass, showErrorOutline ? builderGroupErrorShellClass : '']
    .filter(Boolean)
    .join(' ')
}

export function BuilderFormField({
  labelId,
  label,
  htmlFor,
  errorId,
  errorMessage,
  hint,
  wrapControlsInGroup,
  controlGroupClassName = '',
  groupShowsErrorOutline = false,
  errorPlacement = 'below-label',
  rootClassName,
  children,
}: BuilderFormFieldProps) {
  const showError = Boolean(errorMessage)
  const showHint = !showError && hint != null
  const errorDescriptionIdForGroup = showError ? errorId : undefined
  const controlGroupClass = mergeControlGroupClasses(
    controlGroupClassName,
    groupShowsErrorOutline,
  )

  return (
    <div className={rootClassName}>
      {htmlFor ? (
        <label htmlFor={htmlFor} id={labelId} className={labelClass}>
          {label}
        </label>
      ) : (
        <p id={labelId} className={labelClass}>
          {label}
        </p>
      )}

      {showError && errorPlacement === 'below-label' && errorMessage ? (
        <p
          id={errorId}
          className={ERROR_UNDER_LABEL_CLASS}
          role="alert"
        >
          {errorMessage}
        </p>
      ) : null}

      {showHint ? <div className={HINT_CLASS}>{hint}</div> : null}

      {wrapControlsInGroup ? (
        <div
          className={controlGroupClass}
          role="group"
          aria-labelledby={labelId}
          aria-describedby={errorDescriptionIdForGroup}
        >
          {children}
        </div>
      ) : (
        children
      )}

      {showError && errorPlacement === 'below-controls' && errorMessage ? (
        <p
          id={errorId}
          className={ERROR_UNDER_CONTROL_CLASS}
          role="alert"
        >
          {errorMessage}
        </p>
      ) : null}
    </div>
  )
}
