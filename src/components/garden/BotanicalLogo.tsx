import React from 'react';

interface BotanicalLogoProps {
  className?: string;
}

/**
 * Four-point luminous lavender sparkle emblem for the midnight portfolio brand.
 */
export const BotanicalLogo: React.FC<BotanicalLogoProps> = ({
  className = 'h-6 w-6',
}) => {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="yr-sparkle-grad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6EEFF" />
          <stop offset="48%" stopColor="#D2A8FF" />
          <stop offset="100%" stopColor="#9F6BFF" />
        </linearGradient>
      </defs>
      <path
        d="M16 2.5C16.8 10.6 21.4 15.2 29.5 16C21.4 16.8 16.8 21.4 16 29.5C15.2 21.4 10.6 16.8 2.5 16C10.6 15.2 15.2 10.6 16 2.5Z"
        fill="url(#yr-sparkle-grad)"
      />
      <circle cx="16" cy="16" r="2.2" fill="#FFFFFF" fillOpacity="0.92" />
    </svg>
  );
};
