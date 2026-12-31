import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Cpu,
  FileText,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import {
  ABOUT_CARDS,
  PROFILE,
  type AboutHighlightCard,
} from '../../data/portfolio';
import { GardenAtmosphere } from '../garden/GardenAtmosphere';

interface AboutSectionProps {
  onOpenResume?: () => void;
}

interface PrincipleTab {
  id: 'curiosity' | 'craft' | 'growth';
  label: string;
  heading: string;
  copy: string;
}

interface DeckMetaItem {
  id: string;
  index: number;
  numberLabel: string;
  shortLabel: string;
  badge: string;
  headerHint: string;
}

const TOTAL_CARDS = 4;

const PRINCIPLE_TABS: PrincipleTab[] = [
  {
    id: 'curiosity',
    label: 'Curiosity',
    heading: 'Understanding how intelligent systems think',
    copy: 'I love peeling back abstractions — asking why a model behaves the way it does, how clean data shapes predictions, and where math translates into practical solutions.',
  },
  {
    id: 'craft',
    label: 'Craft',
    heading: 'Balancing engineering logic with thoughtful design',
    copy: 'Software becomes truly useful when it is both reliable under the hood and calm to use on the surface. I care about readable structure, clarity, and refined visual polish.',
  },
  {
    id: 'growth',
    label: 'Growth',
    heading: 'Learning consistently, one project at a time',
    copy: 'As a B.Tech CSE (AI/ML) student graduating in 2027, every coursework lab, notebook experiment, and interface build is an intentional step toward becoming a strong AI/ML Engineer.',
  },
];

const METRIC_ITEMS = [
  {
    value: '9.0',
    label: 'CGPA',
    sublabel: 'out of 10',
    icon: GraduationCap,
  },
  {
    value: '2027',
    label: 'Graduation',
    sublabel: 'Expected',
    icon: Calendar,
  },
  {
    value: 'AI/ML',
    label: 'Track',
    sublabel: 'B.Tech CSE',
    icon: Cpu,
  },
];

const CARD_TITLE_ACCENTS: Record<string, { lead: string; accent: string }> = {
  'ai-ml-focus': {
    lead: 'Exploring How ',
    accent: 'Intelligent Systems Learn',
  },
  'engineering-craft': {
    lead: 'Blending Logic with ',
    accent: 'Thoughtful Design',
  },
  'academic-vision': {
    lead: 'Growing Toward an ',
    accent: 'AI/ML Career',
  },
};

const CARD_IMAGE_POSITION: Record<string, string> = {
  'ai-ml-focus': 'object-[center_28%] md:object-center',
  'engineering-craft': 'object-center',
  'academic-vision': 'object-[center_62%] md:object-center',
};

const CARD_HEADER_HINTS: Record<string, string> = {
  'ai-ml-focus': 'Python · ML · DL · Data Science',
  'engineering-craft': 'Java · React · SQL · Tailwind CSS',
  'academic-vision': 'Rayalaseema Univ. · Class of 2027',
};

const SHORT_TAB_LABELS: Record<string, string> = {
  'about-me': 'About Me',
  'ai-ml-focus': 'AI & ML',
  'engineering-craft': 'How I Build',
  'academic-vision': 'Looking Ahead',
};

function getStackMetrics() {
  if (typeof window === 'undefined') {
    return { base: 86, step: 42 };
  }
  if (window.innerWidth >= 1024) {
    return { base: 86, step: 42 };
  }
  if (window.innerWidth >= 640) {
    return { base: 82, step: 38 };
  }
  return { base: 80, step: 34 };
}

function CardHeaderBar({
  meta,
  isActive,
  onSelect,
}: {
  meta: DeckMetaItem;
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Jump to card ${meta.numberLabel}: ${meta.badge}`}
      className="group/bar relative z-30 flex h-[34px] w-full items-center justify-between gap-3 border-b border-[#C89BFF]/14 bg-[#170D2E] px-4 text-left transition-colors hover:bg-[#211340] sm:h-[38px] sm:px-6 lg:h-[42px] lg:px-8"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="text-[11px] font-semibold tracking-[0.14em] text-[#C89BFF] tabular-nums">
          {meta.numberLabel}
        </span>
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
            isActive
              ? 'bg-[#E8C5FF] shadow-[0_0_8px_rgba(232,197,255,0.85)]'
              : 'bg-[#C89BFF]/45 group-hover/bar:bg-[#DEC2FF]'
          }`}
        />
        <span className="truncate text-[11px] font-medium tracking-wide text-[#EFE6FF] sm:text-xs">
          {meta.badge}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <span className="hidden text-[11px] text-[#A697C4] md:inline">
          {meta.headerHint}
        </span>
        <span className="text-[10px] font-medium tracking-[0.12em] text-[#C89BFF]/85 tabular-nums sm:text-[11px]">
          {meta.numberLabel} / {String(TOTAL_CARDS).padStart(2, '0')}
        </span>
      </div>
    </button>
  );
}

function HorizontalStoryCard({
  card,
  meta,
  isActive,
  expanded,
  onToggle,
  onSelectHeader,
  failed,
  onImageError,
  onOpenResume,
}: {
  card: AboutHighlightCard;
  meta: DeckMetaItem;
  isActive: boolean;
  expanded: boolean;
  onToggle: () => void;
  onSelectHeader: () => void;
  failed: boolean;
  onImageError: () => void;
  onOpenResume?: () => void;
}) {
  const accentParts = CARD_TITLE_ACCENTS[card.id];
  const imgPosition = CARD_IMAGE_POSITION[card.id] ?? 'object-center';

  return (
    <article
      className="stack-glass-card relative overflow-hidden rounded-[1.5rem] transition-colors duration-200 sm:rounded-[1.9rem] lg:rounded-[2rem]"
    >
      {/* Ambient corner highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -bottom-16 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.08),transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.07),transparent_70%)] blur-2xl"
      />

      {/* Opaque-friendly depth veil when tucked behind newer cards */}
      <div
        aria-hidden="true"
        className="about-stack-dim pointer-events-none absolute inset-0 z-20 rounded-[inherit] bg-[#06030D]"
      />

      <CardHeaderBar
        meta={meta}
        isActive={isActive}
        onSelect={onSelectHeader}
      />

      <div className="relative z-10 p-4 sm:p-6 lg:p-8">
        <div className="grid items-center gap-5 md:grid-cols-12 md:gap-7 lg:gap-9">
          {/* Left: Landscape Dusk Illustration */}
          <div className="md:col-span-5">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.15rem] border border-[#C89BFF]/20 bg-[#120922] shadow-[0_14px_34px_rgba(4,2,10,0.52)] sm:aspect-[16/10] sm:rounded-[1.45rem] md:aspect-[4/3] lg:rounded-[1.6rem]">
              {!failed ? (
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  onError={onImageError}
                  className={`h-full w-full object-cover ${imgPosition} transition-transform duration-700 hover:scale-[1.04]`}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                  <BookOpen className="h-8 w-8 text-[#C89BFF]" />
                  <p className="font-display text-xl text-[#F6F2FF]">
                    {card.badge}
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#120A22]/75 via-[#120A22]/25 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10"
              />
            </div>
          </div>

          {/* Right: Horizontal Editorial Content */}
          <div className="flex flex-col md:col-span-7">
            <div className="glass-badge inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1">
              <span className="text-[11px] font-medium tracking-wide text-[#EFE6FF]">
                {card.badge}
              </span>
              <Sparkles
                className="h-3 w-3 text-[#DEC2FF]"
                aria-hidden="true"
              />
            </div>

            <h3 className="mt-3 font-display text-[clamp(1.4rem,2.6vw,2.15rem)] font-semibold leading-[1.16] text-[#F6F2FF] sm:mt-3.5">
              {accentParts ? (
                <>
                  {accentParts.lead}
                  <span className="text-lavender-gradient">
                    {accentParts.accent}
                  </span>
                </>
              ) : (
                card.title
              )}
            </h3>

            <p className="mt-2.5 text-[0.83rem] leading-[1.68] text-[#D4C9E8] sm:mt-3.5 sm:text-[0.94rem] sm:leading-[1.74]">
              {card.summary}
            </p>

            {/* Verified Topic Tags */}
            <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
              {card.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#C89BFF]/18 bg-[#0C0618]/80 px-2.5 py-0.5 text-[11px] font-medium text-[#D6C9EC] sm:px-3 sm:py-1"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Footer Action */}
            <div className="mt-4 flex flex-wrap items-center gap-4 sm:mt-5">
              <button
                type="button"
                onClick={onToggle}
                aria-expanded={expanded}
                aria-controls={`about-card-panel-${card.id}`}
                className="group inline-flex min-h-[34px] items-center gap-2 text-sm font-medium text-[#D8B8FF] transition-colors hover:text-[#F6F2FF]"
              >
                <span className="border-b border-[#C89BFF]/45 pb-0.5 transition-colors group-hover:border-[#F6F2FF]">
                  {expanded ? 'Show Less' : 'Know More'}
                </span>
                {expanded ? (
                  <ChevronUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                ) : (
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Extended Details in Horizontal 2-Column Split */}
        {expanded && (
          <div
            id={`about-card-panel-${card.id}`}
            className="animate-role-in mt-6 border-t border-[#C89BFF]/14 pt-6"
          >
            <div className="grid gap-6 md:grid-cols-12 md:gap-8">
              <div className="space-y-3 md:col-span-6">
                {card.extendedParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-xs leading-[1.75] text-[#D4C9E8] sm:text-sm"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="flex flex-col justify-between gap-4 md:col-span-6">
                <ul className="space-y-2.5">
                  {card.keyPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#E6DCF8] sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C89BFF]/85"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {card.actionLabel && onOpenResume && (
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex min-h-[40px] w-fit items-center gap-2 rounded-full border border-[#C89BFF]/28 bg-[#1A0F32]/80 px-4 py-2 text-xs font-medium text-[#F6F2FF] transition-colors hover:border-[#C89BFF]/60 hover:bg-[#241545]"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#D8B8FF]" />
                    <span>{card.actionLabel}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenResume }) => {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [failedCards, setFailedCards] = useState<Record<string, boolean>>({});
  const [expanded, setExpanded] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [activeTabId, setActiveTabId] = useState<PrincipleTab['id']>('curiosity');
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const anchorRefs = useRef<Array<HTMLDivElement | null>>([]);
  const slotRefs = useRef<Array<HTMLDivElement | null>>([]);
  const innerRefs = useRef<Array<HTMLDivElement | null>>([]);

  const deckMeta = useMemo<DeckMetaItem[]>(
    () => [
      {
        id: 'about-me',
        index: 0,
        numberLabel: '01',
        shortLabel: SHORT_TAB_LABELS['about-me'],
        badge: 'About Me',
        headerHint: 'B.Tech CSE (AI/ML) · Rayalaseema University',
      },
      ...ABOUT_CARDS.map((card, i) => ({
        id: card.id,
        index: i + 1,
        numberLabel: String(i + 2).padStart(2, '0'),
        shortLabel: SHORT_TAB_LABELS[card.id] ?? card.badge,
        badge: card.badge,
        headerHint: CARD_HEADER_HINTS[card.id] ?? card.tags.slice(0, 3).join(' · '),
      })),
    ],
    [],
  );

  const activeTab =
    PRINCIPLE_TABS.find((tab) => tab.id === activeTabId) ?? PRINCIPLE_TABS[0];

  const scrollToCard = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_CARDS - 1, index));
    const anchor = anchorRefs.current[clamped];
    if (!anchor) {
      return;
    }
    const { base, step } = getStackMetrics();
    const stackTop = window.innerHeight >= 620 ? base + clamped * step : 80;
    const targetY = Math.max(
      0,
      anchor.getBoundingClientRect().top + window.scrollY - stackTop,
    );
    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: targetY,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, []);

  const alignIfScrolledPast = useCallback(
    (index: number) => {
      const anchor = anchorRefs.current[index];
      if (!anchor) {
        return;
      }
      const { base, step } = getStackMetrics();
      const stackTop = window.innerHeight >= 620 ? base + index * step : 80;
      if (anchor.getBoundingClientRect().top < stackTop - 16) {
        window.requestAnimationFrame(() => scrollToCard(index));
      }
    },
    [scrollToCard],
  );

  const handleTogglePrimary = () => {
    const next = !expanded;
    setExpanded(next);
    if (next) {
      alignIfScrolledPast(0);
    }
  };

  const handleToggleCard = (id: string, index: number) => {
    const next = !expandedCards[id];
    setExpandedCards((prev) => ({ ...prev, [id]: next }));
    if (next) {
      alignIfScrolledPast(index);
    }
  };

  useEffect(() => {
    let rafId = 0;

    const expandedFlags = [
      expanded,
      ...ABOUT_CARDS.map((card) => Boolean(expandedCards[card.id])),
    ];

    const syncSlotPadding = () => {
      const isStickyEnabled = window.innerHeight >= 620;
      const anyExpanded = expandedFlags.some(Boolean);
      const { base, step } = getStackMetrics();

      if (!isStickyEnabled || anyExpanded) {
        for (let i = 0; i < TOTAL_CARDS; i += 1) {
          const slot = slotRefs.current[i];
          if (slot) {
            slot.style.paddingBottom = '0px';
          }
        }
        return;
      }

      const heights = innerRefs.current.map((el) =>
        el ? Math.ceil(el.offsetHeight) : 0,
      );
      const maxBottom = Math.max(
        ...heights.map((h, i) => base + i * step + h),
      );

      for (let i = 0; i < TOTAL_CARDS; i += 1) {
        const slot = slotRefs.current[i];
        if (!slot) {
          continue;
        }
        const padBottom = Math.max(
          0,
          Math.ceil(maxBottom - (base + i * step + heights[i])),
        );
        slot.style.paddingBottom = `${padBottom + 24}px`;
      }
    };

    const updateStackDepth = () => {
      rafId = 0;
      const prefersReduced =
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const isStickyEnabled = window.innerHeight >= 620;
      const { base, step } = getStackMetrics();

      const anchorTops = anchorRefs.current.map((el) =>
        el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY,
      );

      let nextActive = 0;
      for (let i = 0; i < TOTAL_CARDS; i += 1) {
        const stackTop = base + i * step;
        if (anchorTops[i] <= stackTop + 140) {
          nextActive = i;
        }
      }
      setActiveCardIndex((prev) => (prev === nextActive ? prev : nextActive));

      for (let i = 0; i < TOTAL_CARDS; i += 1) {
        const inner = innerRefs.current[i];
        if (!inner) {
          continue;
        }

        if (prefersReduced || !isStickyEnabled || expandedFlags[i]) {
          inner.style.setProperty('--stack-scale', '1');
          inner.style.setProperty('--stack-dim', '0');
          continue;
        }

        const cardHeight = Math.max(inner.offsetHeight, 260);
        let depth = 0;

        for (let j = i + 1; j < TOTAL_CARDS; j += 1) {
          const jStackTop = base + j * step;
          const dist = anchorTops[j] - jStackTop;
          if (dist < cardHeight) {
            const progress = Math.max(0, Math.min(1, 1 - dist / cardHeight));
            depth += progress;
          }
        }

        const scale = Math.max(0.915, 1 - depth * 0.028);
        const dim = Math.min(0.4, depth * 0.13);

        inner.style.setProperty('--stack-scale', scale.toFixed(4));
        inner.style.setProperty('--stack-dim', dim.toFixed(3));
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateStackDepth);
      }
    };

    const handleResize = () => {
      syncSlotPadding();
      schedule();
    };

    syncSlotPadding();
    updateStackDepth();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        syncSlotPadding();
        schedule();
      });
      for (const el of innerRefs.current) {
        if (el) {
          resizeObserver.observe(el);
        }
      }
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', handleResize);
    };
  }, [expanded, expandedCards]);

  return (
    <section
      id="about"
      className="about-stack-section relative overflow-x-clip bg-transparent py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle sweeping orbital curve behind the About glass deck */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-[24%] h-[360px] w-[140%] -translate-y-1/2 opacity-18"
        viewBox="0 0 1440 360"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="about-wave" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#9F6BFF" stopOpacity="0" />
            <stop offset="30%" stopColor="#C89BFF" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#E8B8FF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#9F6BFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 190 C 320 40, 740 340, 1440 165"
          stroke="url(#about-wave)"
          strokeWidth="1.1"
        />
      </svg>

      <GardenAtmosphere density="section" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Deck Navigator Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 lg:flex-row lg:items-center">
          <nav
            aria-label="About story cards"
            className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {deckMeta.map((item) => {
              const isActive = activeCardIndex === item.index;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => scrollToCard(item.index)}
                  className={`inline-flex min-h-[36px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'btn-lavender-glow border-transparent'
                      : 'border-[#C89BFF]/18 bg-[#140B26]/70 text-[#D4C9E8] hover:border-[#C89BFF]/45 hover:text-[#F6F2FF]'
                  }`}
                >
                  <span
                    className={`tabular-nums ${
                      isActive ? 'text-[#2B1248]' : 'text-[#C89BFF]'
                    }`}
                  >
                    {item.numberLabel}
                  </span>
                  <span>{item.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-[11px] font-medium tracking-[0.14em] text-[#A697C4] uppercase tabular-nums">
              Card {String(activeCardIndex + 1).padStart(2, '0')} /{' '}
              {String(TOTAL_CARDS).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollToCard(activeCardIndex - 1)}
                disabled={activeCardIndex === 0}
                aria-label="Previous about card"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C89BFF]/22 bg-[#140B26]/75 text-[#EFE6FF] transition-colors hover:border-[#C89BFF]/55 hover:bg-[#221340] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToCard(activeCardIndex + 1)}
                disabled={activeCardIndex === TOTAL_CARDS - 1}
                aria-label="Next about card"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C89BFF]/22 bg-[#140B26]/75 text-[#EFE6FF] transition-colors hover:border-[#C89BFF]/55 hover:bg-[#221340] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Sticky Stacking Card Deck */}
        <div className="relative flow-root" data-testid="about-cards-stack">
          {/* Card 01: Primary Featured About Me Horizontal Bento */}
          <div
            ref={(el) => {
              anchorRefs.current[0] = el;
            }}
            aria-hidden="true"
            className="h-0 w-full"
          />
          <div
            ref={(el) => {
              slotRefs.current[0] = el;
            }}
            className="about-stack-slot"
            data-expanded={expanded ? 'true' : 'false'}
            style={
              {
                '--stack-index': 0,
                zIndex: 10,
              } as React.CSSProperties
            }
          >
            <div
              ref={(el) => {
                innerRefs.current[0] = el;
              }}
              className="about-stack-card-inner"
            >
              <article className="stack-glass-card relative overflow-hidden rounded-[1.5rem] transition-colors duration-200 sm:rounded-[1.9rem] lg:rounded-[2rem]">
                {/* Subtle corner inner tone */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-16 -bottom-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.08),transparent_70%)] blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.07),transparent_70%)] blur-2xl"
                />

                {/* Subtle depth veil when tucked behind newer cards */}
                <div
                  aria-hidden="true"
                  className="about-stack-dim pointer-events-none absolute inset-0 z-20 rounded-[inherit] bg-[#06030D]"
                />

                <CardHeaderBar
                  meta={deckMeta[0]}
                  isActive={activeCardIndex === 0}
                  onSelect={() => scrollToCard(0)}
                />

                <div className="relative z-10 p-4 sm:p-6 lg:p-8">
                  {/* Primary Horizontal 3-Column Bento Row (collapses gracefully on tablet/mobile) */}
                  <div className="grid items-center gap-5 md:grid-cols-12 md:gap-7 lg:gap-8">
                    {/* Left: Twilight Horizon Portrait */}
                    <div className="md:col-span-5 lg:col-span-4">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.15rem] border border-[#C89BFF]/22 bg-[#120922] shadow-[0_14px_34px_rgba(4,2,10,0.52)] sm:rounded-[1.45rem] md:aspect-[4/3] lg:aspect-square lg:rounded-[1.65rem]">
                        {!portraitFailed ? (
                          <img
                            src={PROFILE.assets.aboutPortrait}
                            alt="Illustrated twilight portrait of Yamuna in a lavender sweater gazing out over a softly glowing dusk skyline"
                            onError={() => setPortraitFailed(true)}
                            className="h-full w-full object-cover object-[center_30%] transition-transform duration-700 hover:scale-105 lg:object-center"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                            <BookOpen className="h-9 w-9 text-[#C89BFF]" />
                            <p className="font-display text-xl text-[#F6F2FF]">
                              {PROFILE.fullName}
                            </p>
                          </div>
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10"
                        />
                      </div>
                    </div>

                    {/* Middle: Badge + Headline + Bio + Expand Toggle */}
                    <div className="md:col-span-7 lg:col-span-5">
                      <div className="glass-badge inline-flex items-center gap-2 rounded-full px-3 py-1">
                        <span className="text-[11px] font-medium tracking-wide text-[#EFE6FF]">
                          About Me
                        </span>
                        <Sparkles
                          className="h-3 w-3 text-[#E2C2FF]"
                          aria-hidden="true"
                        />
                      </div>

                      <h2 className="mt-3 font-display text-[clamp(1.45rem,2.9vw,2.35rem)] font-semibold leading-[1.15] text-[#F6F2FF] sm:mt-3.5">
                        Turning Ideas into{' '}
                        <span className="text-lavender-gradient">
                          Intelligent Solutions
                        </span>
                      </h2>

                      <div className="mt-2.5 space-y-2.5 text-[0.83rem] leading-[1.68] text-[#D4C9E8] sm:mt-3.5 sm:space-y-3 sm:text-[0.93rem] sm:leading-[1.74]">
                        <p>{PROFILE.aboutParagraphs[0]}</p>
                        <p>{PROFILE.aboutParagraphs[1]}</p>
                      </div>

                      <button
                        type="button"
                        onClick={handleTogglePrimary}
                        aria-expanded={expanded}
                        aria-controls="about-expanded-story"
                        className="group mt-4 inline-flex min-h-[34px] items-center gap-2 text-sm font-medium text-[#D8B8FF] transition-colors hover:text-[#F6F2FF] sm:mt-5"
                      >
                        <span className="border-b border-[#C89BFF]/45 pb-0.5 transition-colors group-hover:border-[#F6F2FF]">
                          {expanded ? 'Show Less' : 'Know More'}
                        </span>
                        {expanded ? (
                          <ChevronUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                        ) : (
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        )}
                      </button>
                    </div>

                    {/* Right / Bottom Strip: Nested Glass Metrics */}
                    <div className="md:col-span-12 lg:col-span-3">
                      <div className="rounded-[1.25rem] border border-[#C89BFF]/16 bg-[#0C0618]/78 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:rounded-[1.45rem] sm:p-2">
                        <div className="grid grid-cols-3 divide-x divide-[#C89BFF]/12 lg:grid-cols-1 lg:divide-x-0 lg:divide-y">
                          {METRIC_ITEMS.map(({ value, label, sublabel, icon: Icon }) => (
                            <div
                              key={label}
                              className="group flex flex-col items-center gap-1.5 px-2 py-2.5 text-center sm:flex-row sm:gap-3 sm:px-3.5 sm:py-3 sm:text-left lg:gap-4 lg:py-3.5"
                            >
                              <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C89BFF]/18 bg-gradient-to-br from-[#251545] to-[#140B26] text-[#DEC2FF] transition-transform duration-200 group-hover:scale-105 sm:flex lg:h-11 lg:w-11">
                                <Icon
                                  className="h-4 w-4 lg:h-5 lg:w-5"
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                              </span>
                              <div className="min-w-0">
                                <p className="font-display text-lg font-semibold leading-none text-[#F6F2FF] tabular-nums sm:text-xl lg:text-2xl">
                                  {value}
                                </p>
                                <p className="mt-1 whitespace-nowrap text-[11px] font-medium text-[#E2D8F5] sm:text-xs">
                                  {label}
                                </p>
                                <p className="whitespace-nowrap text-[10px] leading-tight text-[#A697C4] sm:text-[11px]">
                                  {sublabel}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expandable Full Story + Interactive Principles Tabs */}
                  {expanded && (
                    <div
                      id="about-expanded-story"
                      className="animate-role-in relative z-10 mt-6 border-t border-[#C89BFF]/14 pt-6 sm:mt-7 sm:pt-7"
                    >
                      <div className="grid gap-7 lg:grid-cols-12">
                        <div className="space-y-3 text-sm leading-[1.75] text-[#D4C9E8] lg:col-span-6">
                          {PROFILE.aboutParagraphs.slice(2).map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                          ))}
                          <p className="pt-1 font-hand text-2xl text-[#E8C5FF]">
                            &ldquo;{PROFILE.aboutAnnotation}&rdquo;
                          </p>
                        </div>

                        <div className="lg:col-span-6">
                          <div
                            role="tablist"
                            aria-label="Explore Yamuna's learning principles"
                            className="flex flex-wrap items-center gap-2"
                          >
                            {PRINCIPLE_TABS.map((tab) => {
                              const isActive = tab.id === activeTabId;
                              return (
                                <button
                                  key={tab.id}
                                  role="tab"
                                  type="button"
                                  aria-selected={isActive}
                                  onClick={() => setActiveTabId(tab.id)}
                                  className={`min-h-[36px] rounded-full border px-4 py-1 text-xs font-medium tracking-wide transition-all duration-200 ${
                                    isActive
                                      ? 'border-[#C89BFF] bg-[#C89BFF]/18 text-[#F6F2FF]'
                                      : 'border-[#C89BFF]/16 text-[#A697C4] hover:border-[#C89BFF]/40 hover:text-[#F6F2FF]'
                                  }`}
                                >
                                  {tab.label}
                                </button>
                              );
                            })}
                          </div>

                          <div
                            key={activeTab.id}
                            role="tabpanel"
                            className="animate-role-in mt-4 rounded-2xl border border-[#C89BFF]/14 bg-[#0B0617]/80 p-5"
                          >
                            <p className="font-display text-xl font-semibold text-[#F6F2FF]">
                              {activeTab.heading}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-[#D4C9E8]">
                              {activeTab.copy}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            </div>
          </div>

          {/* Cards 02–04: Horizontal Split Stacking Cards */}
          {ABOUT_CARDS.map((card, idx) => {
            const deckIndex = idx + 1;
            const isCardExpanded = Boolean(expandedCards[card.id]);

            return (
              <React.Fragment key={card.id}>
                <div
                  ref={(el) => {
                    anchorRefs.current[deckIndex] = el;
                  }}
                  aria-hidden="true"
                  className="h-0 w-full"
                />
                <div
                  ref={(el) => {
                    slotRefs.current[deckIndex] = el;
                  }}
                  className="about-stack-slot"
                  data-expanded={isCardExpanded ? 'true' : 'false'}
                  style={
                    {
                      '--stack-index': deckIndex,
                      zIndex: (deckIndex + 1) * 10,
                    } as React.CSSProperties
                  }
                >
                  <div
                    ref={(el) => {
                      innerRefs.current[deckIndex] = el;
                    }}
                    className="about-stack-card-inner"
                  >
                    <HorizontalStoryCard
                      card={card}
                      meta={deckMeta[deckIndex]}
                      isActive={activeCardIndex === deckIndex}
                      expanded={isCardExpanded}
                      onToggle={() => handleToggleCard(card.id, deckIndex)}
                      onSelectHeader={() => scrollToCard(deckIndex)}
                      failed={Boolean(failedCards[card.id])}
                      onImageError={() =>
                        setFailedCards((prev) => ({ ...prev, [card.id]: true }))
                      }
                      onOpenResume={onOpenResume}
                    />
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
};
