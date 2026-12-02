import { useEffect, useState } from 'react';
import styles from './clock.module.css';

const TICK_MS = 1000;

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-GB', { hour12: false });
}

/**
 * A live clock. It changes every second on purpose: it is the demo's example of an ignore region.
 * `data-live="clock"` is the stable hook a ShiftLens config can mask.
 */
export function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(new Date());
    }, TICK_MS);
    return () => {
      window.clearInterval(id);
    };
  }, []);

  return (
    <time data-live="clock" dateTime={now.toISOString()} className={styles['clock']}>
      {formatTime(now)}
    </time>
  );
}
