import { useEffect, useRef } from 'react';

export function CustomCursor({ reducedMotion }) {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return undefined;
    const isFinePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return undefined;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return undefined;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const render = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      rafId = window.requestAnimationFrame(render);
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      ring.classList.add('is-visible');
      dot.classList.add('is-visible');

      const interactive = e.target?.closest?.('a, button, input, textarea, [role="button"]');
      ring.classList.toggle('is-hover', Boolean(interactive));
    };

    const onLeave = () => {
      ring.classList.remove('is-visible');
      dot.classList.remove('is-visible');
    };

    rafId = window.requestAnimationFrame(render);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
