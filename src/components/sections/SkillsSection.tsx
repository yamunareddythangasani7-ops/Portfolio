import React, { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  SKILLS,
  SKILL_CATEGORIES,
  type SkillCategory,
  type SkillItem,
} from '../../data/portfolio';
import {
  filterSkills,
  groupSkillsByCategory,
  type SkillFilterValue,
} from '../../utils/portfolio';
import { RevealOnScroll } from '../garden/RevealOnScroll';
import { SkillLogo } from '../garden/SkillLogo';

const FILTER_TABS: ReadonlyArray<{ value: SkillFilterValue; label: string }> = [
  { value: 'All', label: 'All' },
  { value: 'Programming', label: 'Programming' },
  { value: 'AI & Machine Learning', label: 'AI & ML' },
  { value: 'Web Development', label: 'Web Dev' },
  { value: 'Databases & Tools', label: 'Databases & Tools' },
  { value: 'Cloud & Development', label: 'Cloud & Dev' },
];

const CATEGORY_NOTES: Record<SkillCategory, string> = {
  Programming: 'Core languages & problem solving',
  'AI & Machine Learning': 'B.Tech specialization & model fundamentals',
  'Web Development': 'Responsive & accessible interfaces',
  'Databases & Tools': 'Data workflows & daily tooling',
  'Cloud & Development': 'APIs, architecture & shipping basics',
};

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<SkillFilterValue>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

  const groupedDomains = useMemo(() => groupSkillsByCategory(SKILLS), []);

  const filteredItems = useMemo(
    () =>
      activeCategory === 'All'
        ? []
        : filterSkills(SKILLS, { category: activeCategory }),
    [activeCategory],
  );

  const selectedSkill: SkillItem | null = useMemo(() => {
    if (!selectedSkillId) {
      return null;
    }
    return SKILLS.find((item) => item.id === selectedSkillId) ?? null;
  }, [selectedSkillId]);

  const handleChipClick = (skill: SkillItem) => {
    setSelectedSkillId((prev) => (prev === skill.id ? null : skill.id));
  };

  return (
    <section
      id="skills"
      className="relative overflow-x-clip bg-transparent py-16 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <RevealOnScroll>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="glass-badge inline-flex items-center gap-2 rounded-full px-3.5 py-1">
                <span className="text-[11px] font-medium tracking-wide text-[#EFE6FF]">
                  My Skills
                </span>
                <Sparkles
                  className="h-3 w-3 text-[#E2C2FF]"
                  aria-hidden="true"
                />
              </div>

              <h2 className="mt-3.5 font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.12] text-[#F6F2FF]">
                Tech Stack I{' '}
                <span className="text-lavender-gradient">Work With</span>
              </h2>
              <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[#CFC3E6] sm:text-[0.95rem]">
                Turning ideas into intelligent solutions with modern technologies.
              </p>
            </div>

            {/* Minimal Single-Row Category Tabs */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab.value;
                return (
                  <button
                    key={tab.value}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(tab.value);
                      setSelectedSkillId(null);
                    }}
                    className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
                      isActive
                        ? 'btn-lavender-glow border-transparent'
                        : 'border-[#C89BFF]/16 bg-transparent text-[#CFC3E6] hover:border-[#C89BFF]/42 hover:text-[#F6F2FF]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        {/* Simple Hairline-Divided Skill Index (All) or Clean Flat Grid (Filtered) */}
        {activeCategory === 'All' ? (
          <RevealOnScroll delayMs={50}>
            <div
              className="mt-10 divide-y divide-[#C89BFF]/12 border-y border-[#C89BFF]/12"
              data-testid="skills-list"
            >
              {SKILL_CATEGORIES.map((category) => {
                const group = groupedDomains.find(
                  (entry) => entry.category === category,
                );
                const items = group?.items ?? [];
                const activeInRow =
                  selectedSkill && items.some((item) => item.id === selectedSkill.id)
                    ? selectedSkill
                    : null;

                return (
                  <div
                    key={category}
                    className="grid gap-4 py-6 md:grid-cols-12 md:items-start md:gap-8 sm:py-7"
                  >
                    {/* Category Title */}
                    <div className="md:col-span-4">
                      <h3 className="font-display text-xl font-semibold text-[#F6F2FF] sm:text-[1.32rem]">
                        {category}
                      </h3>
                      <p className="mt-1 text-xs text-[#A697C4]">
                        {CATEGORY_NOTES[category]}
                      </p>
                    </div>

                    {/* Clean Skill Pills */}
                    <div className="md:col-span-8">
                      <div className="flex flex-wrap gap-2.5">
                        {items.map((skill) => {
                          const isSelected = selectedSkillId === skill.id;
                          return (
                            <button
                              key={skill.id}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => handleChipClick(skill)}
                              className={`group inline-flex min-h-[42px] items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                                isSelected
                                  ? 'border-[#C89BFF]/65 bg-[#231442] text-[#F6F2FF]'
                                  : 'border-[#C89BFF]/14 bg-[#120A22]/75 text-[#E8E0F6] hover:border-[#C89BFF]/38 hover:bg-[#1B1033] hover:text-[#F6F2FF]'
                              }`}
                            >
                              <SkillLogo
                                logoKey={skill.logoKey}
                                className="h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:scale-110"
                              />
                              <span className="whitespace-nowrap">
                                {skill.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {activeInRow && (
                        <div
                          key={activeInRow.id}
                          aria-live="polite"
                          className="animate-role-in mt-3.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-l-2 border-[#C89BFF]/50 pl-3.5 text-xs leading-relaxed text-[#D4C9E8] sm:text-[0.83rem]"
                        >
                          <span className="font-medium text-[#F6F2FF]">
                            {activeInRow.name}
                          </span>
                          <span className="whitespace-nowrap rounded-full border border-[#C89BFF]/28 bg-[#C89BFF]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#E8D5FF]">
                            {activeInRow.proficiency}
                          </span>
                          <span>{activeInRow.description}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>
        ) : (
          <div
            className="animate-role-in mt-10 border-t border-[#C89BFF]/12 pt-8"
            data-testid="skills-grid"
          >
            <div className="mb-6">
              <h3 className="font-display text-2xl font-semibold text-[#F6F2FF]">
                {activeCategory}
              </h3>
              <p className="mt-1 text-sm text-[#A697C4]">
                {CATEGORY_NOTES[activeCategory]}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((skill) => (
                <div
                  key={skill.id}
                  className="flex flex-col rounded-2xl border border-[#C89BFF]/14 bg-[#120A22]/70 p-5 transition-colors duration-200 hover:border-[#C89BFF]/32"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C89BFF]/16 bg-[#0B0617]/90">
                        <SkillLogo
                          logoKey={skill.logoKey}
                          className="h-5 w-5"
                        />
                      </span>
                      <h4 className="font-display text-lg font-semibold leading-tight text-[#F6F2FF]">
                        {skill.name}
                      </h4>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-full border border-[#C89BFF]/24 bg-[#C89BFF]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#E8D5FF]">
                      {skill.proficiency}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#CFC3E6] sm:text-[0.83rem]">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Subtle curved divider separating Skills and Projects */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full opacity-22"
        viewBox="0 0 1440 80"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="skills-divider-wave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9F6BFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#C89BFF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#9F6BFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 40 C 380 80, 980 0, 1440 48"
          stroke="url(#skills-divider-wave)"
          strokeWidth="1.2"
        />
      </svg>
    </section>
  );
};
