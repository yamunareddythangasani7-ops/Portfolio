import React, { useEffect, useRef } from 'react';

/**
 * Subtle pointer-following amethyst twilight aura using compositor-only transforms.
 */
export const CursorGlow: React.FC = () => {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const node = glowRef.current;
    if (!node) {
      return;
    }

    const HALF_SIZE = 120;
    let rafId = 0;
    let running = false;
    let initialized = false;
    let targetX = -HALF_SIZE * 2;
    let targetY = -HALF_SIZE * 2;
    let currentX = targetX;
    let currentY = targetY;

    const isEnabled = () => hoverQuery.matches && !reducedQuery.matches;

    const stopLoop = () => {
      running = false;
      window.cancelAnimationFrame(rafId);
    };

    const hideGlow = () => {
      node.style.opacity = '0';
      stopLoop();
    };

    const tick = () => {
      if (!isEnabled() || document.hidden) {
        hideGlow();
        return;
      }

      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.14;
      currentY += dy * 0.14;
      node.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      if (Math.hypot(dx, dy) > 0.25) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        node.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
        running = false;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || !isEnabled()) {
        return;
      }

      targetX = event.clientX - HALF_SIZE;
      targetY = event.clientY - HALF_SIZE;

      if (!initialized) {
        initialized = true;
        currentX = targetX;
        currentY = targetY;
        node.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      }

      node.style.opacity = '1';
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerLeave = () => {
      hideGlow();
    };

    const onPreferenceChange = () => {
      if (!isEnabled()) {
        hideGlow();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);
    reducedQuery.addEventListener('change', onPreferenceChange);
    hoverQuery.addEventListener('change', onPreferenceChange);

    return () => {
      stopLoop();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedQuery.removeEventListener('change', onPreferenceChange);
      hoverQuery.removeEventListener('change', onPreferenceChange);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[5] h-[240px] w-[240px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
      style={{
        background:
          'radial-gradient(circle, rgba(192,132,255,0.02) 0%, rgba(139,92,246,0.008) 40%, transparent 68%)',
      }}
    />
  );
};
