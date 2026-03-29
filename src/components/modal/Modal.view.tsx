// import React from 'react'
import type { ModalProps } from './static/modal.type'
import { btnDanger, btnSecondary } from '../../helper/Common.tailwind'

const Modal = ({confirmDialog,setConfirmDialog,handleClearAll}: ModalProps) => {
  if (!confirmDialog) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-neutral-900/50 backdrop-blur-sm"
        aria-label="Close dialog"
        onClick={() => setConfirmDialog(null)}
      />
      <div
        className="relative z-10 w-full max-w-md rounded-2xl border border-neutral-200 bg-surface p-6 shadow-2xl shadow-neutral-900/20"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-desc"
      >
        <h3
          id="confirm-title"
          className="text-lg font-bold text-neutral-900"
        >
          {confirmDialog.kind === 'clear'
            ? 'Clear entire library?'
            : 'Delete this agent?'}
        </h3>
        <p id="confirm-desc" className="mt-2 text-sm text-neutral-600">
          {confirmDialog.kind === 'clear'
            ? 'This removes all saved presets from this browser. You cannot undo this.'
            : `“${confirmDialog.agent.name}” will be removed from your library.`}
        </p>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => setConfirmDialog(null)}
            className={btnSecondary}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleClearAll}
            className={btnDanger}
          >
            {confirmDialog.kind === 'clear' ? 'Clear all' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Modal