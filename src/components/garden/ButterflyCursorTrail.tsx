import React, { useEffect, useRef } from 'react';

interface FollowerSpec {
  size: number;
  color: string;
  wingAccent: string;
  ease: number;
  offsetX: number;
  offsetY: number;
  flapDuration: string;
  glow: string;
}

interface ParticleState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  life: number;
  decay: number;
  size: number;
}

const FOLLOWERS: FollowerSpec[] = [
  {
    size: 24,
    color: '#C89BFF',
    wingAccent: '#F6F2FF',
    ease: 0.16,
    offsetX: 18,
    offsetY: -14,
    flapDuration: '0.28s',
    glow: 'drop-shadow(0 0 3px rgba(200, 155, 255, 0.25))',
  },
  {
    size: 19,
    color: '#E8B8FF',
    wingAccent: '#F6F2FF',
    ease: 0.1,
    offsetX: -22,
    offsetY: -22,
    flapDuration: '0.34s',
    glow: 'drop-shadow(0 0 3px rgba(232, 184, 255, 0.22))',
  },
  {
    size: 16,
    color: '#9F6BFF',
    wingAccent: '#E8CCFF',
    ease: 0.075,
    offsetX: -30,
    offsetY: 18,
    flapDuration: '0.38s',
    glow: 'drop-shadow(0 0 2px rgba(159, 107, 255, 0.2))',
  },
  {
    size: 14,
    color: '#F6F2FF',
    wingAccent: '#C89BFF',
    ease: 0.058,
    offsetX: 32,
    offsetY: 18,
    flapDuration: '0.42s',
    glow: 'drop-shadow(0 0 2px rgba(246, 242, 255, 0.18))',
  },
];

const TRAIL_BUTTERFLY_COUNT = 6;
const TRAIL_COLORS = ['#C89BFF', '#E8B8FF', '#9F6BFF', '#F6F2FF'];

const SPARK_COUNT = 10;
const SPARK_COLORS = ['#C89BFF', '#E8B8FF', '#DCBFFF', '#F6F2FF'];

function ButterflySvg({
  size,
  color,
  wingAccent,
  flapDuration,
}: {
  size: number;
  color: string;
  wingAccent: string;
  flapDuration: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 24"
      fill="none"
      className="h-full w-full overflow-visible"
    >
      <g
        className="animate-wing"
        style={{
          animationDuration: flapDuration,
          transformOrigin: '14px 12px',
        }}
      >
        <path
          d="M14 11.4C10.5 4.8 3.6 2.2 1.8 7.2C0.5 10.9 4.7 14 9.8 13.2C7.4 14.9 5.3 18.2 7.8 20.5C9.8 22.4 13 19.2 14 14.4"
          fill={color}
          fillOpacity="0.94"
        />
        <path
          d="M14 11.4C17.5 4.8 24.4 2.2 26.2 7.2C27.5 10.9 23.3 14 18.2 13.2C20.6 14.9 22.7 18.2 20.2 20.5C18.2 22.4 15 19.2 14 14.4"
          fill={color}
          fillOpacity="0.94"
        />
        <circle cx="8.2" cy="8.8" r="1.5" fill={wingAccent} fillOpacity="0.82" />
        <circle cx="19.8" cy="8.8" r="1.5" fill={wingAccent} fillOpacity="0.82" />
        <circle cx="9.6" cy="16.4" r="1" fill={wingAccent} fillOpacity="0.65" />
        <circle cx="18.4" cy="16.4" r="1" fill={wingAccent} fillOpacity="0.65" />
      </g>
      <path
        d="M14 7.6V18.2"
        stroke="#F6F2FF"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M14 7.6C13 5.8 12.1 4.9 11.2 4.6M14 7.6C15 5.8 15.9 4.9 16.8 4.6"
        stroke="#E8B8FF"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.88"
      />
    </svg>
  );
}

/**
 * Mouse-following butterfly companions positioned beneath foreground cards and copy.
 */
export const ButterflyCursorTrail: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const followerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const trailRefs = useRef<Array<HTMLDivElement | null>>([]);
  const sparkRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    let rafId = 0;
    let running = false;
    let hasLeft = false;
    let pointerX = Math.round(window.innerWidth * 0.52);
    let pointerY = Math.round(window.innerHeight * 0.36);
    let lastTrailX = pointerX;
    let lastTrailY = pointerY;
    let lastSparkX = pointerX;
    let lastSparkY = pointerY;
    let trailCursor = 0;
    let sparkCursor = 0;

    const followerStates = FOLLOWERS.map((spec) => ({
      x: pointerX + spec.offsetX,
      y: pointerY + spec.offsetY,
      angle: 0,
    }));

    const trailStates: ParticleState[] = Array.from(
      { length: TRAIL_BUTTERFLY_COUNT },
      () => ({ x: -100, y: -100, vx: 0, vy: 0, angle: 0, life: 0, decay: 0.016, size: 13 }),
    );

    const sparkStates: ParticleState[] = Array.from(
      { length: SPARK_COUNT },
      () => ({ x: -100, y: -100, vx: 0, vy: 0, angle: 0, life: 0, decay: 0.02, size: 3.5 }),
    );

    const isEnabled = () => hoverQuery.matches && !reducedQuery.matches;

    const setVisible = (visible: boolean) => {
      if (containerRef.current) {
        containerRef.current.style.opacity = visible ? '1' : '0';
      }
    };

    const stopLoop = () => {
      running = false;
      window.cancelAnimationFrame(rafId);
    };

    const resetParticles = () => {
      for (let i = 0; i < TRAIL_BUTTERFLY_COUNT; i += 1) {
        trailStates[i].life = 0;
        const node = trailRefs.current[i];
        if (node) {
          node.style.opacity = '0';
        }
      }
      for (let i = 0; i < SPARK_COUNT; i += 1) {
        sparkStates[i].life = 0;
        const node = sparkRefs.current[i];
        if (node) {
          node.style.opacity = '0';
        }
      }
    };

    const spawnTrailButterfly = (x: number, y: number, dx: number) => {
      const state = trailStates[trailCursor];
      const node = trailRefs.current[trailCursor];
      trailCursor = (trailCursor + 1) % TRAIL_BUTTERFLY_COUNT;
      if (!state || !node) {
        return;
      }

      state.x = x + (Math.random() - 0.5) * 18;
      state.y = y + (Math.random() - 0.5) * 16;
      state.vx = (Math.random() - 0.5) * 1.3 - dx * 0.015;
      state.vy = -0.65 - Math.random() * 0.85;
      state.angle = (Math.random() - 0.5) * 40;
      state.life = 1;
      state.decay = 0.015 + Math.random() * 0.008;
      state.size = 11 + Math.random() * 6;
      node.style.width = `${state.size}px`;
      node.style.height = `${state.size}px`;
    };

    const spawnSpark = (x: number, y: number) => {
      const state = sparkStates[sparkCursor];
      const node = sparkRefs.current[sparkCursor];
      sparkCursor = (sparkCursor + 1) % SPARK_COUNT;
      if (!state || !node) {
        return;
      }

      state.x = x + (Math.random() - 0.5) * 20;
      state.y = y + (Math.random() - 0.5) * 20;
      state.vx = (Math.random() - 0.5) * 0.85;
      state.vy = -0.4 - Math.random() * 0.7;
      state.life = 1;
      state.decay = 0.019 + Math.random() * 0.012;
      state.size = 3 + Math.random() * 2.5;
      node.style.width = `${state.size}px`;
      node.style.height = `${state.size}px`;
    };

    const placeFollowers = (time: number, snap: boolean) => {
      for (let i = 0; i < FOLLOWERS.length; i += 1) {
        const spec = FOLLOWERS[i];
        const state = followerStates[i];
        const node = followerRefs.current[i];
        if (!spec || !state || !node) {
          continue;
        }

        const wobbleX = Math.sin(time * 0.0024 + i * 1.9) * (6 + i * 2.2);
        const wobbleY = Math.cos(time * 0.0031 + i * 1.5) * (5 + i * 2);
        const targetX = pointerX + spec.offsetX + wobbleX;
        const targetY = pointerY + spec.offsetY + wobbleY;

        if (snap) {
          state.x = targetX;
          state.y = targetY;
          state.angle = 0;
        } else {
          const dx = targetX - state.x;
          const dy = targetY - state.y;
          state.x += dx * spec.ease;
          state.y += dy * spec.ease;

          const speed = Math.hypot(dx, dy);
          const desiredAngle =
            speed > 1
              ? Math.max(-42, Math.min(42, dx * 0.52))
              : Math.sin(time * 0.0022 + i) * 10;
          state.angle += (desiredAngle - state.angle) * 0.16;
        }

        const half = spec.size / 2;
        node.style.transform = `translate3d(${(state.x - half).toFixed(1)}px, ${(state.y - half).toFixed(1)}px, 0) rotate(${state.angle.toFixed(1)}deg)`;
      }
    };

    const tick = (time: number) => {
      if (!isEnabled() || document.hidden || hasLeft) {
        running = false;
        return;
      }

      placeFollowers(time, false);

      for (let i = 0; i < TRAIL_BUTTERFLY_COUNT; i += 1) {
        const t = trailStates[i];
        const node = trailRefs.current[i];
        if (!t || !node) {
          continue;
        }
        if (t.life > 0) {
          t.x += t.vx + Math.sin(time * 0.006 + i * 1.7) * 0.42;
          t.y += t.vy;
          t.life = Math.max(0, t.life - t.decay);
          const half = t.size / 2;
          const scale = 0.55 + t.life * 0.55;
          node.style.opacity = (t.life * 0.4).toFixed(2);
          node.style.transform = `translate3d(${(t.x - half).toFixed(1)}px, ${(t.y - half).toFixed(1)}px, 0) rotate(${t.angle.toFixed(1)}deg) scale(${scale.toFixed(2)})`;
        } else {
          node.style.opacity = '0';
        }
      }

      for (let i = 0; i < SPARK_COUNT; i += 1) {
        const s = sparkStates[i];
        const node = sparkRefs.current[i];
        if (!s || !node) {
          continue;
        }
        if (s.life > 0) {
          s.x += s.vx;
          s.y += s.vy;
          s.life = Math.max(0, s.life - s.decay);
          node.style.opacity = (s.life * 0.45).toFixed(2);
          node.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) scale(${(0.45 + s.life * 0.7).toFixed(2)})`;
        } else {
          node.style.opacity = '0';
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!running && isEnabled() && !document.hidden && !hasLeft) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const syncEnabledState = () => {
      if (isEnabled()) {
        hasLeft = false;
        placeFollowers(performance.now(), true);
        setVisible(true);
        ensureLoop();
      } else {
        setVisible(false);
        resetParticles();
        stopLoop();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || !isEnabled()) {
        return;
      }

      const prevX = pointerX;
      pointerX = event.clientX;
      pointerY = event.clientY;
      hasLeft = false;
      setVisible(true);

      if (Math.hypot(pointerX - lastTrailX, pointerY - lastTrailY) > 36) {
        spawnTrailButterfly(pointerX, pointerY, pointerX - prevX);
        lastTrailX = pointerX;
        lastTrailY = pointerY;
      }

      if (Math.hypot(pointerX - lastSparkX, pointerY - lastSparkY) > 22) {
        spawnSpark(pointerX, pointerY);
        lastSparkX = pointerX;
        lastSparkY = pointerY;
      }

      ensureLoop();
    };

    const onPointerLeave = () => {
      hasLeft = true;
      setVisible(false);
      stopLoop();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        ensureLoop();
      }
    };

    syncEnabledState();

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);
    reducedQuery.addEventListener('change', syncEnabledState);
    hoverQuery.addEventListener('change', syncEnabledState);

    return () => {
      stopLoop();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedQuery.removeEventListener('change', syncEnabledState);
      hoverQuery.removeEventListener('change', syncEnabledState);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="butterfly-cursor-trail"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden opacity-0 transition-opacity duration-300"
    >
      {Array.from({ length: SPARK_COUNT }).map((_, index) => {
        const color = SPARK_COLORS[index % SPARK_COLORS.length];
        return (
          <span
            key={`spark-${index}`}
            ref={(el) => {
              sparkRefs.current[index] = el;
            }}
            className="absolute left-0 top-0 rounded-full opacity-0 will-change-transform"
            style={{
              width: '3px',
              height: '3px',
              backgroundColor: color,
              boxShadow: `0 0 3px ${color}`,
            }}
          />
        );
      })}

      {Array.from({ length: TRAIL_BUTTERFLY_COUNT }).map((_, index) => {
        const color = TRAIL_COLORS[index % TRAIL_COLORS.length];
        return (
          <div
            key={`trail-butterfly-${index}`}
            ref={(el) => {
              trailRefs.current[index] = el;
            }}
            className="absolute left-0 top-0 opacity-0 will-change-transform"
            style={{
              width: '14px',
              height: '14px',
              filter: `drop-shadow(0 0 2px ${color})`,
            }}
          >
            <ButterflySvg
              size={14}
              color={color}
              wingAccent="#F6F2FF"
              flapDuration={`${0.24 + (index % 3) * 0.06}s`}
            />
          </div>
        );
      })}

      {FOLLOWERS.map((spec, index) => (
        <div
          key={`butterfly-follower-${index}`}
          ref={(el) => {
            followerRefs.current[index] = el;
          }}
          className="absolute left-0 top-0 will-change-transform"
          style={{
            width: `${spec.size}px`,
            height: `${spec.size}px`,
            filter: spec.glow,
          }}
        >
          <ButterflySvg
            size={spec.size}
            color={spec.color}
            wingAccent={spec.wingAccent}
            flapDuration={spec.flapDuration}
          />
        </div>
      ))}
    </div>
  );
};
