interface TagGroupProps<T extends { id: string; name: string }> {
  label: string;
  items: T[];
  colorMap: Record<string, string>;
  colorKey: keyof T;
}

export const TagGroup = <T extends { id: string; name: string }>({
  label,
  items,
  colorMap,
  colorKey,
}: TagGroupProps<T>) => {
  if (items.length === 0) return null;

  return (
    <div style={{ marginBottom: "0.8rem" }}>
      <div
        style={{
          fontSize: "0.6rem",
          color: "var(--muted)",
          marginBottom: "0.38rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          fontFamily: "var(--font-mono)",
        }}
      >
        {label}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.28rem" }}>
        {items.map((item) => {
          const key = item[colorKey] as string;
          const color = colorMap[key] ?? "#6b6b85";
          return (
            <span
              key={item.id}
              style={{
                padding: "0.15rem 0.5rem",
                borderRadius: "4px",
                fontSize: "0.66rem",
                background: `${color}18`,
                color,
                border: `1px solid ${color}38`,
                fontFamily: "var(--font-mono)",
              }}
            >
              {item.name}
            </span>
          );
        })}
      </div>
    </div>
  );
};
