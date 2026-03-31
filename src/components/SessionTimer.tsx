import { useState, useEffect } from 'react';

export function SessionTimer() {
  const [sessionTime, setSessionTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="text-sm text-gray-500 font-medium">
      Session Active: {sessionTime}s
    </span>
  );
}
