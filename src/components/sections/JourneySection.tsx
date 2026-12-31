import React from 'react';
import { BookOpen, Compass, GraduationCap, Sparkles } from 'lucide-react';
import { JOURNEY_MILESTONES } from '../../data/portfolio';
import { RevealOnScroll } from '../garden/RevealOnScroll';

const MILESTONE_ICONS = [GraduationCap, BookOpen, Compass] as const;

export const JourneySection: React.FC = () => {
  return (
    <section
      id="journey"
      className="relative scroll-mt-20 overflow-x-clip bg-transparent pb-14 pt-16 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C89BFF]/18 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="glass-badge inline-flex items-center gap-2 rounded-full px-3.5 py-1">
            <span className="text-[11px] font-medium tracking-wide text-[#EFE6FF]">
              My Journey
            </span>
            <Sparkles className="h-3 w-3 text-[#E2C2FF]" aria-hidden="true" />
          </div>

          <h2 className="mt-3.5 font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.12] text-[#F6F2FF]">
            Experience &amp;{' '}
            <span className="text-lavender-gradient">Education</span>
          </h2>
          <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[#CFC3E6] sm:text-[0.95rem]">
            Learning. Building. Growing.
          </p>
        </RevealOnScroll>

        <ol className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {JOURNEY_MILESTONES.map((milestone, index) => {
            const Icon = MILESTONE_ICONS[index] ?? Sparkles;
            const stepLabel = String(index + 1).padStart(2, '0');
            const isCurrent = index === 0;
            const isFuture = index === JOURNEY_MILESTONES.length - 1;

            return (
              <li key={milestone.id} className="flex flex-col">
                <RevealOnScroll delayMs={index * 70} className="flex h-full flex-col">
                  {/* Horizontal Stage Rail (Desktop) */}
                  <div className="mb-3.5 hidden items-center lg:flex">
                    <span
                      aria-hidden="true"
                      className={`relative z-10 h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                        isCurrent
                          ? 'bg-[#C89BFF] ring-4 ring-[#C89BFF]/18'
                          : isFuture
                            ? 'border border-[#C89BFF]/65 bg-[#090512]'
                            : 'bg-[#D8B8FF]/75 ring-4 ring-[#C89BFF]/10'
                      }`}
                    />
                    {!isFuture && (
                      <span
                        aria-hidden="true"
                        className={`ml-2.5 -mr-3.5 h-px flex-1 bg-gradient-to-r ${
                          isCurrent
                            ? 'from-[#C89BFF]/48 to-[#C89BFF]/28'
                            : 'from-[#C89BFF]/34 to-[#C89BFF]/18'
                        }`}
                      />
                    )}
                  </div>

                  {/* Period Label (Desktop, aligned cleanly beneath rail) */}
                  <p className="mb-3 hidden items-center gap-2 text-xs font-medium tracking-wide text-[#D8C8F0] tabular-nums lg:flex">
                    <span className="text-[#C89BFF]/85">{stepLabel}</span>
                    <span aria-hidden="true" className="text-[#C89BFF]/35">
                      /
                    </span>
                    <span>{milestone.period}</span>
                  </p>

                  {/* Calm Editorial Card */}
                  <article className="group flex h-full flex-col rounded-2xl border border-[#C89BFF]/14 bg-[#120A22]/65 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.035)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C89BFF]/32 hover:bg-[#170D2B]/78 sm:p-7">
                    {/* Mobile / Tablet Period Row */}
                    <div className="mb-4 flex items-center gap-2.5 text-xs font-medium tracking-wide text-[#D8C8F0] tabular-nums lg:hidden">
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          isCurrent
                            ? 'bg-[#C89BFF] ring-4 ring-[#C89BFF]/16'
                            : isFuture
                              ? 'border border-[#C89BFF]/65 bg-[#090512]'
                              : 'bg-[#D8B8FF]/75 ring-4 ring-[#C89BFF]/10'
                        }`}
                      />
                      <span className="text-[#C89BFF]/85">{stepLabel}</span>
                      <span aria-hidden="true" className="text-[#C89BFF]/35">
                        /
                      </span>
                      <span>{milestone.period}</span>
                    </div>

                    <div>
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C89BFF]/18 bg-[#C89BFF]/[0.07] text-[#DFC4FF] transition-colors duration-200 group-hover:border-[#C89BFF]/34 group-hover:bg-[#C89BFF]/[0.12]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#B6A5D4]">
                          {milestone.kind}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-[1.28rem] font-semibold leading-[1.26] text-[#F6F2FF] sm:text-[1.35rem]">
                        {milestone.title}
                      </h3>
                      <p className="mt-1.5 text-[0.83rem] font-medium text-[#D8B8FF]/92">
                        {milestone.organization}
                      </p>

                      <p className="mt-4 text-[0.875rem] leading-[1.68] text-[#CFC3E6]">
                        {milestone.summary}
                      </p>
                    </div>

                    <ul className="mt-6 flex-1 space-y-2 border-t border-[#C89BFF]/12 pt-5">
                      {milestone.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#C4B5DC]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#C89BFF]/75"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </RevealOnScroll>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
