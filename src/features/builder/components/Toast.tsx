import { memo, useEffect, useState, type JSX } from "react";

import { useBuilderState } from "../state/BuilderContext";

export const Toast = memo(function Toast(): JSX.Element | null {
  const { announcement } = useBuilderState();
  const [dismissedAnnouncement, setDismissedAnnouncement] = useState("");
  const visibleAnnouncement =
    announcement && announcement !== dismissedAnnouncement ? announcement : "";

  useEffect(() => {
    if (visibleAnnouncement) {
      const timer = setTimeout(
        () => setDismissedAnnouncement(visibleAnnouncement),
        3500,
      );
      return () => {
        clearTimeout(timer);
      };
    }
  }, [visibleAnnouncement]);

  if (!visibleAnnouncement) return null;

  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] px-4 py-3 bg-surface border border-border-strong rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.28)] text-sm font-medium text-text-main text-center transition-[opacity,transform] duration-300"
      role="status"
      aria-live="polite"
    >
      {visibleAnnouncement}
    </div>
  );
});
