import { useEffect, useState } from "react";

/**
 * Current time, refreshed every `intervalMs` milliseconds.
 * Returns null until mounted so static web rendering doesn't bake in a
 * build-time timestamp (which would cause a hydration mismatch).
 */
export function useNow(intervalMs = 1000): Date | null {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
}
