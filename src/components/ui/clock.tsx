'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';

export function Clock() {
  const [date, setDate] = useState<Date | null>(null);

  useEffect(() => {
    setDate(new Date());
    const timerId = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  if (!date) {
    // Placeholder to avoid layout shift and hydration errors
    return <div className="h-5 w-[22rem] rounded bg-muted animate-pulse" />;
  }
  
  const formattedDate = format(date, "eeee, MMMM dd, yyyy 'at' hh:mm:ss a");

  return (
    <div className="font-mono text-sm text-muted-foreground whitespace-nowrap">
      {formattedDate}
    </div>
  );
}
