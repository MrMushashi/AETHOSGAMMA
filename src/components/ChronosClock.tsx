import React, { useState, useEffect } from 'react';
import { chronos } from '../services/chronos';

export const ChronosClock = () => {
  const [timeLeft, setTimeLeft] = useState(chronos.getRemainingMs());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(chronos.getRemainingMs());
    }, 1000);

    const unsubscribe = chronos.subscribe(() => {
      setTimeLeft(chronos.getRemainingMs());
    });

    return () => {
      clearInterval(timer);
      unsubscribe();
    };
  }, []);

  const totalSeconds = Math.floor(timeLeft / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const formattedTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  const progress = Math.max(0, Math.min(100, ((24 * 60 * 60 * 1000 - timeLeft) / (24 * 60 * 60 * 1000)) * 100));

  return (
    <section className="border-y border-white/10 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-text-s">Time left today</p>
        <p className="text-2xl sm:text-3xl font-semibold tabular-nums tracking-tight text-text-p">{formattedTime}</p>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full bg-cyan transition-all duration-1000 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
    </section>
  );
};
