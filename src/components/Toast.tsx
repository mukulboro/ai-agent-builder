import type { ToastMessage } from '../types';

interface ToastProps {
  toast: ToastMessage | null;
}

const toastColors: Record<ToastMessage['type'], string> = {
  success: 'bg-cyan-700',
  error: 'bg-red-600',
  info: 'bg-blue-600',
};

export function Toast({ toast }: ToastProps) {
  if (!toast) return null;

  return (
    <div
      className={`fixed top-4 right-4 z-50 rounded-lg px-6 py-4 font-bold text-white ${toastColors[toast.type]}`}
    >
      {toast.message}
    </div>
  );
}
