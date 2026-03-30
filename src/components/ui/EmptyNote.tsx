import type { ReactNode } from "react";

interface EmptyNoteProps {
  children: ReactNode;
}

export const EmptyNote = ({ children }: EmptyNoteProps) => (
  <p
    style={{
      fontSize: "0.7rem",
      color: "var(--muted)",
      fontStyle: "italic",
      padding: "0.2rem 0",
    }}
  >
    {children}
  </p>
);
