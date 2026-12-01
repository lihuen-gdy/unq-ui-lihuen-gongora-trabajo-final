import { useEffect, useRef, useState } from 'react';

export function useCountdown({ duration, isRunning, resetKey, onExpire }) {
  const [secondsLeft, setSecondsLeft] = useState(duration);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    if (!isRunning) return undefined;

    setSecondsLeft(duration);
    const deadline = Date.now() + duration * 1000;

    const intervalId = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) {
        clearInterval(intervalId);
        onExpireRef.current();
      }
    }, 200);

    return () => clearInterval(intervalId);
  }, [duration, isRunning, resetKey]);

  return secondsLeft;
}
