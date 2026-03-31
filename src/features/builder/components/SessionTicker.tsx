import { memo, useEffect, useState } from "react";

export const SessionTicker = memo(function SessionTicker() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSeconds((current) => current + 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-raised text-text-muted text-[0.78rem] font-semibold tabular-nums border border-border">
      <span
        className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-dot"
        aria-hidden="true"
      />
      {seconds}s
    </span>
  );
});
