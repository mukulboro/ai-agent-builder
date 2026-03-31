import { memo, useEffect, useId, useRef } from "react";

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  confirmTone?: "danger" | "warning" | "success" | "accent";
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal = memo(function ConfirmModal({
  isOpen,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmTone = "danger",
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const confirmToneClasses = {
    danger:
      "bg-rose-950 text-rose-100 border border-rose-800 shadow-sm hover:bg-rose-900",
    warning:
      "bg-amber-950 text-amber-100 border border-amber-800 shadow-sm hover:bg-amber-900",
    success:
      "bg-emerald-950 text-emerald-100 border border-emerald-800 shadow-sm hover:bg-emerald-900",
    accent:
      "bg-blue-950 text-blue-100 border border-blue-800 shadow-sm hover:bg-blue-900",
  } as const;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      return () => {
        if (dialog.open) {
          dialog.close();
        }
      };
    }

    if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      aria-describedby={descriptionId}
      aria-labelledby={titleId}
      className="backdrop:bg-black/50 backdrop:backdrop-blur-sm fixed inset-0 m-auto p-0 rounded-2xl bg-surface border border-border-strong shadow-2xl max-w-md w-[calc(100%-48px)]"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onCancel();
        }
      }}
      ref={dialogRef}
    >
      <div className="flex flex-col gap-4 p-6">
        <h3
          className="m-0 text-xl font-bold tracking-tight text-text-main"
          id={titleId}
        >
          {title}
        </h3>
        <p
          className="m-0 text-sm text-text-soft leading-relaxed"
          id={descriptionId}
        >
          {message}
        </p>
        <div className="flex justify-end gap-3 mt-4">
          <button
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out bg-blue-950 text-blue-100 border border-blue-800 shadow-sm hover:bg-blue-900 hover:border-blue-700 hover:-translate-y-[1px]"
            onClick={onCancel}
            type="button"
          >
            {cancelText}
          </button>
          <button
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out hover:-translate-y-[1px] ${confirmToneClasses[confirmTone]}`}
            onClick={onConfirm}
            type="button"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </dialog>
  );
});
