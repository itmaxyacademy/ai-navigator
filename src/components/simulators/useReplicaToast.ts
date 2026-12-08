import { useCallback, useEffect, useRef, useState } from 'react';

/** Shared temporary notification banner state with unmount cleanup for simulator replicas. */
export function useReplicaToast(durationMs = 2600) {
  const [toast, setToast] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearToast = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const notify = useCallback(
    (msg: string) => {
      clearToast();
      setToast(msg);
      timerRef.current = window.setTimeout(() => {
        setToast(null);
        timerRef.current = null;
      }, durationMs);
    },
    [clearToast, durationMs]
  );

  useEffect(() => clearToast, [clearToast]);

  return { toast, notify };
}
