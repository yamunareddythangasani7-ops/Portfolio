import React from 'react';
import { PROFILE } from '../../data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-[#C89BFF]/12 bg-[#090512] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-[#F6F2FF] transition-opacity hover:opacity-85"
        >
          <span className="font-display text-xl font-bold leading-none tracking-tight text-[#C89BFF]">
            Y.
          </span>
          <span className="text-sm font-medium text-[#E8E0F6]">
            {PROFILE.fullName}
          </span>
        </a>

        <p className="text-xs tracking-[0.16em] text-[#A697C4]">
          Dream <span className="mx-1.5 text-[#C89BFF]/70">•</span> Build{' '}
          <span className="mx-1.5 text-[#C89BFF]/70">•</span> Innovate
        </p>

        <p className="text-xs text-[#A697C4]">
          © 2026. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
