import { useEffect, useState } from "react";

export type ToastType = "error" | "success" | "info";

export interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

export function useToast(durationMs = 2800) {
  const [toast, setToast] = useState<ToastItem | null>(null);

  const showToast = (message: string, type: ToastType = "info") => {
    setToast({
      id: Date.now(),
      message,
      type,
    });
  };

  const hideToast = () => {
    setToast(null);
  };

  useEffect(() => {
    if (!toast) return;

    const timeout = setTimeout(() => {
      setToast(null);
    }, durationMs);

    return () => clearTimeout(timeout);
  }, [toast, durationMs]);

  return { toast, showToast, hideToast };
}
