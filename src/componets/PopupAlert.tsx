import React, { useEffect, useState } from "react";

type PopupAlertProps = {
  message: string;
  type?: "success" | "error" | "info";
  onClose?: () => void;
  duration?: number;
};

export default function PopupAlert({ message, type = "info", onClose, duration = 3000 }: PopupAlertProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!visible) return null;

  const colors: Record<string, string> = {
    success: "bg-green-100 text-green-800",
    error: "bg-red-100 text-red-800",
    info: "bg-blue-100 text-blue-800",
  };

  return (
    <div className={`fixed top-5 right-5 px-4 py-3 rounded-md shadow-md ${colors[type]} transition-opacity`}>
      {message}
    </div>
  );
}