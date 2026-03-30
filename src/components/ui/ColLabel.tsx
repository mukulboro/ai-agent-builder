import type { CSSProperties } from "react";
import { Chip } from "./Chip";

interface ColLabelProps {
  index: string;
  title: string;
  badge?: string;
  style?: CSSProperties;
}

export const ColLabel = ({ index, title, badge, style }: ColLabelProps) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "0.45rem",
      fontSize: "0.6rem",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: "var(--muted)",
      marginBottom: "1.2rem",
      fontWeight: 500,
      ...style,
    }}
  >
    <span style={{ color: "var(--accent)", fontWeight: 700 }}>{index}</span>
    <span>/</span>
    <span>{title}</span>
    {badge != null && <Chip>{badge}</Chip>}
  </div>
);
