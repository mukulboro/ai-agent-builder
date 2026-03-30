interface SkeletonListProps {
  count: number;
}

export const SkeletonList = ({ count }: SkeletonListProps) => (
  <>
    {Array.from({ length: count }, (_, i) => (
      <div
        key={i}
        style={{
          height: 50,
          borderRadius: "var(--r-sm)",
          marginBottom: "0.45rem",
          background: `linear-gradient(90deg,
          var(--surface2) 25%, var(--surface3) 50%, var(--surface2) 75%)`,
          backgroundSize: "200% 100%",
          animation: "shimmer 1.4s ease-in-out infinite",
        }}
      />
    ))}
  </>
);
