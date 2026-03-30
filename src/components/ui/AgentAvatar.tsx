interface AgentAvatarProps {
  active: boolean;
}

export const AgentAvatar = ({ active }: AgentAvatarProps) => (
  <div
    style={{
      width: 40,
      height: 40,
      borderRadius: "10px",
      flexShrink: 0,
      background: active
        ? "linear-gradient(135deg, var(--accent) 0%, var(--rose) 100%)"
        : "var(--surface3)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.1rem",
    }}
  >
    {active ? "⬡" : "○"}
  </div>
);
