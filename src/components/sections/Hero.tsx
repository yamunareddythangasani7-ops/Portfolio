import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
  onOpenContact?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenContact }) => {
  const [charFailed, setCharFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-x-clip bg-[#090512] pb-16 pt-28 sm:pt-32 lg:pb-14 lg:pt-24"
    >
      {/* Single restrained radial glow behind the portrait to ease the backdrop edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 hidden h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(168,120,240,0.11),transparent_70%)] blur-3xl lg:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Simple, High-Contrast Editorial Introduction */}
          <div className="max-w-xl lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C89BFF] uppercase">
              {PROFILE.eyebrow}
            </p>

            <h1 className="mt-5 font-display text-[clamp(3rem,6vw,5rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#F6F2FF]">
              <span className="block">{PROFILE.firstName}</span>
              <span className="block italic text-[#C89BFF]">{PROFILE.lastName}</span>
            </h1>

            <p className="mt-6 max-w-[48ch] text-base leading-[1.7] text-[#D4C9E8] sm:text-[1.0625rem]">
              {PROFILE.heroSupport}
            </p>

            {/* Two Focused Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#C89BFF] px-7 py-3 text-sm font-semibold text-[#090512] transition-colors duration-200 hover:bg-[#DCBFFF]"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#C89BFF]/28 bg-transparent px-6 py-3 text-sm font-medium text-[#F6F2FF] transition-colors duration-200 hover:border-[#C89BFF]/60 hover:bg-[#C89BFF]/8"
              >
                <FileText className="h-4 w-4 text-[#C89BFF]" aria-hidden="true" />
                <span>View Resume</span>
              </button>
            </div>

            {/* Quiet Academic Line & Direct Links */}
            <div className="mt-11 border-t border-[#C89BFF]/14 pt-6">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#A697C4] tabular-nums">
                {PROFILE.educationLine.split(' · ').map((part, index) => (
                  <React.Fragment key={part}>
                    {index > 0 && <span aria-hidden="true">·</span>}
                    <span className="whitespace-nowrap">{part}</span>
                  </React.Fragment>
                ))}
              </p>

              <div className="mt-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#D4C9E8]">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#F6F2FF]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A697C4]" aria-hidden="true" />
                </a>

                {PROFILE.linkedinUrl.trim() && (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#F6F2FF]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A697C4]" aria-hidden="true" />
                  </a>
                )}

                {onOpenContact ? (
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#F6F2FF]"
                  >
                    <span>Contact</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A697C4]" aria-hidden="true" />
                  </button>
                ) : (
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#F6F2FF]"
                  >
                    <span>Contact</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A697C4]" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Clean Blended Portrait (No Floating Cards or Badges) */}
          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[430px]">
            {!charFailed ? (
              <img
                src={PROFILE.assets.heroCharacter}
                alt="Illustration of Yamuna in a lavender knit sweater beside a sleeping white kitten on stacked books, framed by lavender sprigs"
                fetchPriority="high"
                decoding="async"
                onError={() => setCharFailed(true)}
                className="mask-blend-hero aspect-[3/4] w-full object-cover object-top"
              />
            ) : (
              <div className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-2 rounded-3xl border border-[#C89BFF]/16 bg-[#140B26]/60 p-8 text-center">
                <p className="font-display text-2xl font-medium text-[#F6F2FF]">
                  {PROFILE.fullName}
                </p>
                <p className="text-sm text-[#A697C4]">{PROFILE.primaryRole}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Hairline section separator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C89BFF]/18 to-transparent"
      />
    </section>
  );
};
