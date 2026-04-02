import type { ToastItem } from "../hooks/useToast";

interface ToastProps {
  toast: ToastItem | null;
  onClose: () => void;
}

export default function Toast({ toast, onClose }: ToastProps) {
  if (!toast) return null;

  const toneClass =
    toast.type === "error"
      ? "border-rose-200 bg-rose-50/95 text-rose-900"
      : toast.type === "success"
        ? "border-emerald-200 bg-emerald-50/95 text-emerald-900"
        : "border-sky-200 bg-sky-50/95 text-sky-900";

  return (
    <div className="fixed right-5 top-20 z-60 md:right-8">
      <div
        className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg backdrop-blur-sm ${toneClass}`}
        role="status"
        aria-live="polite"
      >
        <p className="flex-1">{toast.message}</p>
        <button
          type="button"
          onClick={onClose}
          className="text-xs font-semibold uppercase tracking-[0.08em] opacity-70 transition hover:opacity-100"
          aria-label="Dismiss notification"
        >
          Close
        </button>
      </div>
    </div>
  );
}
