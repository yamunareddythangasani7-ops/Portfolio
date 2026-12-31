import React from 'react';

interface GardenAtmosphereProps {
  density?: 'hero' | 'section';
  showOrbits?: boolean;
}

const HERO_SPARKLES = [
  { left: '7%', top: '26%', size: 8, color: '#D8B8FF', dur: '5.2s', delay: '0s' },
  { left: '38%', top: '16%', size: 9, color: '#C89BFF', dur: '6.0s', delay: '1.1s' },
  { left: '73%', top: '14%', size: 8, color: '#DEC2FF', dur: '5.8s', delay: '2.0s' },
  { left: '91%', top: '34%', size: 7, color: '#C89BFF', dur: '5.4s', delay: '1.5s' },
];

const HERO_MOTES = [
  { left: '11%', top: '19%', size: 2, color: '#C89BFF', dur: '9.2s', delay: '0.2s' },
  { left: '28%', top: '66%', size: 2, color: '#E8D8FF', dur: '10.4s', delay: '1.4s' },
  { left: '66%', top: '22%', size: 2, color: '#E8D8FF', dur: '9.6s', delay: '1.8s' },
  { left: '84%', top: '58%', size: 2, color: '#C89BFF', dur: '9.8s', delay: '0.5s' },
];

const SECTION_SPARKLES = [
  { left: '6%', top: '20%', size: 7, color: '#C89BFF', dur: '5.8s', delay: '0.3s' },
  { left: '92%', top: '18%', size: 7, color: '#C89BFF', dur: '6.4s', delay: '1.4s' },
];

const SECTION_MOTES = [
  { left: '12%', top: '76%', size: 2, color: '#C89BFF', dur: '10.1s', delay: '0.4s' },
  { left: '88%', top: '48%', size: 2, color: '#D8B8FF', dur: '10.5s', delay: '2.1s' },
];

function FourPointStar({ size, color }: { size: number; color: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 1C12.7 7.8 16.2 11.3 23 12C16.2 12.7 12.7 16.2 12 23C11.3 16.2 7.8 12.7 1 12C7.8 11.3 11.3 7.8 12 1Z"
        fill={color}
      />
    </svg>
  );
}

export const GardenAtmosphere: React.FC<GardenAtmosphereProps> = ({
  density = 'section',
  showOrbits = false,
}) => {
  const sparkles = density === 'hero' ? HERO_SPARKLES : SECTION_SPARKLES;
  const motes = density === 'hero' ? HERO_MOTES : SECTION_MOTES;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {showOrbits && (
        <svg
          className="animate-orbit-pulse absolute -right-24 top-[6%] h-[680px] w-[1120px] opacity-25"
          viewBox="0 0 1120 680"
          fill="none"
        >
          <defs>
            <linearGradient id="orbit-arc-1" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#9F6BFF" stopOpacity="0" />
              <stop offset="40%" stopColor="#C89BFF" stopOpacity="0.28" />
              <stop offset="72%" stopColor="#E6D2FF" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#9F6BFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse
            cx="650"
            cy="355"
            rx="470"
            ry="132"
            transform="rotate(-11 650 355)"
            stroke="url(#orbit-arc-1)"
            strokeWidth="1"
          />
          <ellipse
            cx="680"
            cy="370"
            rx="530"
            ry="188"
            transform="rotate(-6 680 370)"
            stroke="url(#orbit-arc-1)"
            strokeOpacity="0.2"
            strokeWidth="0.9"
          />
        </svg>
      )}

      {sparkles.map((star, index) => (
        <span
          key={`star-${density}-${index}`}
          className="animate-twinkle absolute"
          style={
            {
              left: star.left,
              top: star.top,
              '--tw-dur': star.dur,
              '--tw-delay': star.delay,
            } as React.CSSProperties
          }
        >
          <FourPointStar size={star.size} color={star.color} />
        </span>
      ))}

      {motes.map((mote, index) => (
        <span
          key={`mote-${density}-${index}`}
          className="animate-firefly absolute rounded-full"
          style={
            {
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              backgroundColor: mote.color,
              boxShadow: `0 0 4px ${mote.color}`,
              '--ff-dur': mote.dur,
              '--ff-delay': mote.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
