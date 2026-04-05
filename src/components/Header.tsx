import { useEffect, useState } from "react";
import { useFetch } from "../hooks/useFetchAPi";

export default function Header() {
  const [sessionTime, setSessionTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  const { refetch, loading } = useFetch();
  return (
    <header className="mb-8">
      <h1>AI Agent Builder</h1>
      <p>Design your custom AI personality and capability set.</p>
      <div className="flex gap-4 items-center">
        <button onClick={refetch} disabled={loading}>
          {loading ? "Fetching Configuration..." : "Reload Configuration Data"}
        </button>
        <span className="text-sm text-muted-foreground">
          Session Active: {sessionTime}s
        </span>
      </div>
    </header>
  );
}
