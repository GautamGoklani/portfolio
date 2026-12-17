'use client';

import { useEffect, useState } from 'react';

const format = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date());

/**
 * The current time in Rajkot, so a recruiter in another time zone can tell at
 * a glance whether now is a good time to call.
 *
 * The page is prerendered, so any time in the HTML would be the build time.
 * It renders the time zone on the server (what a no-JavaScript visitor keeps
 * seeing) and fills in the clock after mount, then ticks
 * every 30 seconds (often enough to never look a minute stale).
 */
export default function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return <span>{time ? `${time} IST` : 'IST, UTC+5:30'}</span>;
}
