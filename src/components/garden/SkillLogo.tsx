import React from 'react';
import {
  BarChart3,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Network,
  NotebookPen,
  Rocket,
  Sparkles,
  Terminal,
  Webhook,
} from 'lucide-react';
import type { SkillItem } from '../../data/portfolio';

interface SkillLogoProps {
  logoKey: SkillItem['logoKey'];
  className?: string;
}

export const SkillLogo: React.FC<SkillLogoProps> = ({
  logoKey,
  className = 'h-6 w-6',
}) => {
  switch (logoKey) {
    case 'python':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <path
            d="M13.9 3.5C9.5 3.5 9.8 5.4 9.8 5.4v2.9h4.3v.9H8S5 8.8 5 13.4c0 4.5 2.6 4.3 2.6 4.3h1.6v-2.2s-.1-2.6 2.5-2.6h4.3s2.4 0 2.4-2.3V6.2S18.8 3.5 13.9 3.5Zm-2.2 1.7a.85.85 0 1 1 0 1.7.85.85 0 0 1 0-1.7Z"
            fill="#4B8BBE"
          />
          <path
            d="M14.1 24.5c4.4 0 4.1-1.9 4.1-1.9v-2.9h-4.3v-.9H20s3 .4 3-4.2c0-4.5-2.6-4.3-2.6-4.3h-1.6v2.2s.1 2.6-2.5 2.6H12s-2.4 0-2.4 2.3v4.4S9.2 24.5 14.1 24.5Zm2.2-1.7a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <path
            d="M10.5 21.4c4 .9 7.9.4 10-.9M10 18c3.8.7 7.1.3 9-.7M12.2 13.6h7.5c.2 2.5-.8 4-3.8 4-3 0-4-1.5-3.7-4Zm7.5.4h1.6c1.2 0 1.8.8 1.5 1.8-.3.9-1.2 1.3-2.5 1.2"
            stroke="#F58219"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 4.4c1.1 1.5-1 2.4-.5 4.1M18.2 5.6c1 1.2-.7 1.9-.3 3.2"
            stroke="#60A5FA"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'c':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <polygon
            points="14,3 23.5,8.5 23.5,19.5 14,25 4.5,19.5 4.5,8.5"
            stroke="#7DA3FF"
            strokeWidth="1.6"
            fill="#3B5BBE"
            fillOpacity="0.28"
          />
          <path
            d="M17.8 11.4a4.6 4.6 0 1 0 0 5.2"
            stroke="#F6F2FF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="21" height="21" rx="4.5" fill="#F7DF1E" />
          <path
            d="M12.3 12.2v6.6c0 1.5-.8 2.2-2.1 2.2-.9 0-1.5-.4-1.9-1.1M19.5 13.7c-.4-.7-1-1.1-1.9-1.1-1.1 0-1.8.6-1.8 1.3 0 .9.7 1.2 2 1.6 1.4.4 2.3 1 2.3 2.3 0 1.5-1.1 2.4-2.8 2.4-1.4 0-2.4-.5-2.9-1.4"
            stroke="#16111F"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <path
            d="M5.8 4.2h16.4l-1.5 16.9L14 23.8l-6.7-2.7L5.8 4.2Z"
            fill="#E34F26"
            fillOpacity="0.22"
            stroke="#FF7043"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M9.9 9.5h8.2m-7.8 4.2h7.2l-.4 4.2-3.1 1-3.1-1-.2-1.8"
            stroke="#F6F2FF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <path
            d="M5.8 4.2h16.4l-1.5 16.9L14 23.8l-6.7-2.7L5.8 4.2Z"
            fill="#2965F1"
            fillOpacity="0.24"
            stroke="#60A5FA"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M9.8 9.5h8.4l-6.6 4.2h6.1l-.4 4.1-3.3 1.1-3.3-1.1-.2-1.7"
            stroke="#F6F2FF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="2.2" fill="#61DAFB" />
          <ellipse cx="14" cy="14" rx="10.2" ry="3.9" stroke="#61DAFB" strokeWidth="1.45" />
          <ellipse
            cx="14"
            cy="14"
            rx="10.2"
            ry="3.9"
            transform="rotate(60 14 14)"
            stroke="#61DAFB"
            strokeWidth="1.45"
          />
          <ellipse
            cx="14"
            cy="14"
            rx="10.2"
            ry="3.9"
            transform="rotate(-60 14 14)"
            stroke="#61DAFB"
            strokeWidth="1.45"
          />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="9.6" stroke="#F6F2FF" strokeWidth="1.5" />
          <path d="M10.5 18.6v-9.1l8.6 11.2" stroke="#F6F2FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17.5 9.5v5.1" stroke="#C89BFF" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <path
            d="M14 8c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.2.7 1.8 1.3.9.9 2 2 4.3 2 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.2-.7-1.8-1.3C17.4 9.1 16.3 8 14 8ZM9.1 14.3c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.2.7 1.8 1.3.9.9 2 2 4.3 2 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.2-.7-1.8-1.3-.9-.9-2-2-4.3-2Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <path
            d="M14 4.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.5-1.3.1-2.6 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.8 9.8 0 0 0 14 4.2Z"
            fill="#F6F2FF"
          />
        </svg>
      );
    case 'sql':
    case 'mysql':
      return <Database className={`${className} text-[#60A5FA]`} strokeWidth={1.75} aria-hidden="true" />;
    case 'ml':
      return <Brain className={`${className} text-[#E879F9]`} strokeWidth={1.75} aria-hidden="true" />;
    case 'dl':
      return <Network className={`${className} text-[#818CF8]`} strokeWidth={1.75} aria-hidden="true" />;
    case 'datascience':
      return <BarChart3 className={`${className} text-[#A78BFA]`} strokeWidth={1.75} aria-hidden="true" />;
    case 'dataanalysis':
      return <Layers className={`${className} text-[#F472B6]`} strokeWidth={1.75} aria-hidden="true" />;
    case 'ai':
      return <Sparkles className={`${className} text-[#C89BFF]`} strokeWidth={1.75} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={`${className} text-[#FB923C]`} strokeWidth={1.75} aria-hidden="true" />;
    case 'vscode':
      return <Code2 className={`${className} text-[#38BDF8]`} strokeWidth={1.75} aria-hidden="true" />;
    case 'jupyter':
      return <NotebookPen className={`${className} text-[#FB923C]`} strokeWidth={1.75} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={`${className} text-[#60A5FA]`} strokeWidth={1.75} aria-hidden="true" />;
    case 'api':
      return <Webhook className={`${className} text-[#C89BFF]`} strokeWidth={1.75} aria-hidden="true" />;
    case 'softwaredev':
      return <Terminal className={`${className} text-[#E8CCFF]`} strokeWidth={1.75} aria-hidden="true" />;
    case 'deployment':
      return <Rocket className={`${className} text-[#F472B6]`} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <Cpu className={`${className} text-[#C89BFF]`} strokeWidth={1.75} aria-hidden="true" />;
  }
};
