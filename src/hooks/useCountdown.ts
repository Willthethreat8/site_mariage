import { useState, useEffect } from "react";
import type { CountdownTime } from "../types";

/** Compute remaining time until a target date */
export function getTimeLeft(target: Date): CountdownTime {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    jours: Math.floor(diff / (1000 * 60 * 60 * 24)),
    heures: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    secondes: Math.floor((diff / 1000) % 60),
  };
}

/** Live countdown hook — updates every second */
export function useCountdown(targetDate: Date): CountdownTime {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft(targetDate)), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
}
