import { useEffect, useRef, useState } from 'react';
import { useIsMobile } from '@/hooks/usePortfolio';

/**
 * Desktop-only animated cursor: a trailing ring that grows over interactive
 * elements, with a precise dot at the real pointer position.
 */
export default function CustomCursor() {
  const isMobile = useIsMobile();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (isMobile) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);
  }, [isMobile]);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let lastX = window.innerWidth / 2;
    let lastY = window.innerHeight / 2;
    let rx = lastX;
    let ry = lastY;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
      const target = e.target as HTMLElement | null;
      setHovering(
        Boolean(
          target?.closest(
            'a, button, [role="button"], input, textarea, select, label, [data-cursor="pointer"]'
          )
        )
      );
    };

    const animate = () => {
      rx += (lastX - rx) * 0.16;
      ry += (lastY - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(animate);
    };

    const onLeave = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };
    const onEnter = () => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled]);

  useEffect(() => {
    document.documentElement.style.cursor = enabled ? 'none' : '';
    return () => {
      document.documentElement.style.cursor = '';
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-cyan-300"
        style={{ transform: 'translate(-50%,-50%)' }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] rounded-full border transition-[width,height,border-color,background] duration-200"
        style={{
          width: hovering ? 56 : 36,
          height: hovering ? 56 : 36,
          borderColor: hovering ? 'rgba(34,211,238,0.9)' : 'rgba(139,92,246,0.8)',
          background: hovering ? 'rgba(139,92,246,0.12)' : 'transparent',
          transform: 'translate(-50%,-50%)',
        }}
      />
    </>
  );
}
