import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  speedMs?: number;
}

export function AnimatedText({
  text,
  className = '',
  delay = 0,
  speedMs = 28,
}: AnimatedTextProps) {
  const reduced = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(reduced ? text.length : 0);

  useEffect(() => {
    if (reduced) return;

    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setVisibleCount((prev) => {
          if (prev >= text.length) {
            if (intervalId) window.clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, speedMs);
    }, delay * 1000);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [text, delay, speedMs, reduced]);

  const displayed = reduced ? text : text.slice(0, visibleCount);
  const isDone = reduced || visibleCount >= text.length;

  return (
    <span className={`inline-block ${className}`}>
      <span>{displayed}</span>
      {!isDone && (
        <span
          aria-hidden="true"
          className="inline-block w-[3px] h-[0.85em] bg-sky-400 ml-1 align-middle animate-pulse"
        />
      )}
    </span>
  );
}
