'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export interface UseExamTimerOptions {
  durationMinutes: number;
  enabled: boolean;
  onExpire: () => void;
}

export function useExamTimer({ durationMinutes, enabled, onExpire }: UseExamTimerOptions) {
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() =>
    Math.max(0, Math.round(durationMinutes * 60)),
  );
  const endTimeRef = useRef<number>(Date.now() + durationMinutes * 60 * 1000);
  const expiredCalledRef = useRef<boolean>(false);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  const reset = useCallback((minutes: number) => {
    const secs = Math.max(0, Math.round(minutes * 60));
    endTimeRef.current = Date.now() + secs * 1000;
    expiredCalledRef.current = false;
    setRemainingSeconds(secs);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    endTimeRef.current = Date.now() + Math.max(0, Math.round(durationMinutes * 60)) * 1000;
    expiredCalledRef.current = false;
    setRemainingSeconds(Math.max(0, Math.round(durationMinutes * 60)));

    const interval = window.setInterval(() => {
      const diffMs = endTimeRef.current - Date.now();
      const nextSecs = Math.max(0, Math.ceil(diffMs / 1000));
      setRemainingSeconds(nextSecs);

      if (nextSecs <= 0 && !expiredCalledRef.current) {
        expiredCalledRef.current = true;
        window.clearInterval(interval);
        onExpireRef.current();
      }
    }, 500);

    return () => window.clearInterval(interval);
  }, [durationMinutes, enabled]);

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const formatted = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  const isWarning = enabled && remainingSeconds > 0 && remainingSeconds <= 60;

  return {
    remainingSeconds,
    formatted,
    isWarning,
    reset,
  };
}
