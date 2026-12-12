import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || typeof window === 'undefined') return;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reduced, visible]);

  if (reduced || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none hidden lg:block transition-transform duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x - 16}px, ${pos.y - 16}px, 0)`,
      }}
    >
      <div className="h-8 w-8 rounded-full border border-[#F97316]/35 bg-[#F97316]/5 backdrop-blur-[1px]" />
    </div>
  );
}
