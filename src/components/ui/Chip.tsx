import type { ReactNode } from "react";

interface ChipProps {
  children: ReactNode;
}

export const Chip = ({ children }: ChipProps) => (
  <span
    style={{
      padding: "0.1rem 0.42rem",
      background: "var(--surface3)",
      border: "1px solid var(--border)",
      borderRadius: "4px",
      fontSize: "0.6rem",
      color: "var(--muted)",
      fontFamily: "var(--font-mono)",
    }}
  >
    {children}
  </span>
);
