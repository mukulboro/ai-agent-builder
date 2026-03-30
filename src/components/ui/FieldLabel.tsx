import type { ReactNode } from "react";

interface FieldLabelProps {
  children: ReactNode;
}

export const FieldLabel = ({ children }: FieldLabelProps) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "0.45rem",
      fontFamily: "var(--font-head)",
      fontWeight: 600,
      fontSize: "0.69rem",
      color: "#c4bbff",
      marginBottom: "0.55rem",
      letterSpacing: "0.03em",
    }}
  >
    {children}
  </div>
);
