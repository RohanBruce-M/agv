import { useRef, useState, useCallback, useEffect } from 'react';
import { sendMove } from '@/lib/agv-api';

export default function JoystickControl() {
  const joyRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const throttleRef = useRef<number>(0);

  const RADIUS = 80;
  const KNOB_SIZE = 50;

  const handleMove = useCallback((clientX: number, clientY: number) => {
    if (!joyRef.current) return;
    const rect = joyRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let dx = clientX - centerX;
    let dy = -(clientY - centerY); // Invert Y for robot coords

    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > RADIUS) {
      dx = (dx / dist) * RADIUS;
      dy = (dy / dist) * RADIUS;
    }

    const normX = Math.round((dx / RADIUS) * 100);
    const normY = Math.round((dy / RADIUS) * 100);

    setPosition({ x: dx, y: -dy }); // Visual position (un-invert for CSS)

    const now = Date.now();
    if (now - throttleRef.current > 100) {
      throttleRef.current = now;
      sendMove(normX, normY).catch(() => {});
    }
  }, []);

  const resetPosition = useCallback(() => {
    setPosition({ x: 0, y: 0 });
    setIsDragging(false);
    sendMove(0, 0).catch(() => {});
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      handleMove(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onUp = () => resetPosition();

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onUp);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [isDragging, handleMove, resetPosition]);

  const normX = Math.round((position.x / RADIUS) * 100);
  const normY = Math.round((-position.y / RADIUS) * 100);

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        ref={joyRef}
        className="relative rounded-full cursor-pointer select-none"
        style={{
          width: RADIUS * 2 + KNOB_SIZE,
          height: RADIUS * 2 + KNOB_SIZE,
          background: 'radial-gradient(circle, var(--color-surface-elevated) 0%, var(--color-secondary) 100%)',
          border: '2px solid var(--color-border)',
        }}
        onMouseDown={(e) => {
          setIsDragging(true);
          handleMove(e.clientX, e.clientY);
        }}
        onTouchStart={(e) => {
          setIsDragging(true);
          handleMove(e.touches[0].clientX, e.touches[0].clientY);
        }}
      >
        {/* Crosshair lines */}
        <div className="absolute left-1/2 top-3 bottom-3 w-px bg-border opacity-40 -translate-x-1/2" />
        <div className="absolute top-1/2 left-3 right-3 h-px bg-border opacity-40 -translate-y-1/2" />

        {/* Knob */}
        <div
          className="absolute rounded-full transition-shadow"
          style={{
            width: KNOB_SIZE,
            height: KNOB_SIZE,
            left: `calc(50% + ${position.x}px - ${KNOB_SIZE / 2}px)`,
            top: `calc(50% + ${position.y}px - ${KNOB_SIZE / 2}px)`,
            background: 'var(--gradient-neon)',
            boxShadow: isDragging ? 'var(--shadow-neon)' : 'none',
          }}
        />
      </div>

      <div className="flex gap-6 text-xs font-mono text-muted-foreground">
        <span>X: <span className="text-primary">{normX}</span></span>
        <span>Y: <span className="text-primary">{normY}</span></span>
      </div>
    </div>
  );
}
