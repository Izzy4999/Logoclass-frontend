import { useEffect, useRef, useState } from "react";

import { COUNTDOWN_TICK_MS } from "@/lib/exam-monitoring";
import { remainingMs } from "@/lib/exam-session";

/**
 * Counts down to the server's deadline using the server's clock: the offset between the
 * server time and this device's clock is measured once, so a wrong device clock changes nothing.
 */
export const useServerCountdown = (
  deadlineAt: string | null,
  serverTime: string | null,
  onExpire: () => void,
): number | null => {
  const [offset] = useState(() => (serverTime ? new Date(serverTime).getTime() - Date.now() : 0));
  const [now, setNow] = useState(() => Date.now());
  const expired = useRef(false);
  const left = deadlineAt ? remainingMs(deadlineAt, offset, now) : null;

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), COUNTDOWN_TICK_MS);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (left === 0 && !expired.current) {
      expired.current = true;
      onExpire();
    }
  }, [left, onExpire]);

  return left;
};
