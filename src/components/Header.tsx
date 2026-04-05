import { useEffect, useState } from "react";
import { useFetch } from "../hooks/useFetchAPi";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function Header() {
  const [sessionTime, setSessionTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const { refetch, loading } = useFetch();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins > 0) {
      return `${mins}m ${secs}s`;
    }
    return `${secs}s`;
  };

  return (
    <>
      <header className="mb-8 space-y-4">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">
            AI Agent Builder
          </h1>
          <p className="text-lg text-muted-foreground">
            Design your custom AI personality and capability set.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between pt-2">
          <Button
            onClick={refetch}
            disabled={loading}
            variant="default"
            size="default"
          >
            {loading
              ? "Fetching Configuration..."
              : "Reload Configuration Data"}
          </Button>

          <Badge
            variant={loading ? "secondary" : "outline"}
            className="text-xs font-semibold px-3 py-1"
          >
            <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Session Active: {formatTime(sessionTime)}
          </Badge>
        </div>
      </header>
      <Separator className="mb-8" />
    </>
  );
}
