interface HeaderProps {
  loading: boolean;
  error: string | null;
  onReload: () => Promise<void>;
}

export function Header({ loading, error, onReload }: HeaderProps) {
  return (
    <>
      <header
        style={{
          flexShrink: 0,
          padding: "1.6rem 2.5rem 1.2rem",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background:
            "linear-gradient(180deg,rgba(124,106,247,0.07) 0%,transparent 100%)",
        }}
      >
        <button
          onClick={onReload}
          disabled={loading}
          aria-label="Reload configuration data"
          style={{
            padding: "0.42rem 1rem",
            background: "var(--surface3)",
            color: loading ? "var(--muted)" : "var(--text)",
            border: "1px solid var(--border-hi)",
            borderRadius: "var(--r-sm)",
            fontSize: "0.72rem",
            opacity: loading ? 0.55 : 1,
            transition: "opacity 0.15s",
            cursor: loading ? "not-allowed" : "pointer",
            fontFamily: "var(--font-mono)",
          }}
        >
          {loading ? "⟳ loading…" : "↺ reload config"}
        </button>
      </header>

      {error && (
        <div
          role="alert"
          style={{
            margin: "0.875rem 2.5rem 0",
            padding: "0.65rem 0.9rem",
            background: "rgba(247,106,138,0.07)",
            border: "1px solid rgba(247,106,138,0.28)",
            borderRadius: "var(--r-sm)",
            fontSize: "0.76rem",
            color: "var(--rose)",
            fontFamily: "var(--font-mono)",
          }}
        >
          ⚠ {error}
        </div>
      )}
    </>
  );
}
