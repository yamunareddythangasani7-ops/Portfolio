import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BotanicalLogo } from '../garden/BotanicalLogo';

interface NavLinkItem {
  id: string;
  label: string;
}

interface NavbarProps {
  onOpenContact?: () => void;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.4],
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    setActiveSection(sectionId);
  };

  const handleTalkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    setActiveSection('contact');
    if (onOpenContact) {
      event.preventDefault();
      onOpenContact();
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#C89BFF]/14 bg-[#090512]/80 py-3 shadow-[0_14px_38px_rgba(0,0,0,0.42)] backdrop-blur-xl'
          : 'bg-gradient-to-b from-[#090512]/85 via-[#090512]/40 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Sparkle mark + calligraphic Yamuna wordmark */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#F6F2FF] transition-opacity hover:opacity-95"
        >
          <BotanicalLogo className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-script text-[1.75rem] font-semibold leading-none tracking-wide text-[#F6F2FF]">
            Yamuna
          </span>
          <span
            aria-hidden="true"
            className="text-sm text-[#D8B8FF] transition-transform duration-200 group-hover:scale-110"
          >
            ♡
          </span>
        </a>

        {/* Zone 2: Centered navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => handleNavClick(link.id)}
                className={`relative shrink-0 whitespace-nowrap py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#F6F2FF]'
                    : 'text-[#D4C9E8]/72 hover:text-[#F6F2FF]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#9F6BFF]/80 via-[#D8B8FF] to-[#9F6BFF]/80 transition-all duration-250 ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Glowing pill CTA + mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href="#contact"
            onClick={handleTalkClick}
            className="btn-lavender-glow hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C89BFF]/24 bg-[#140B26]/80 text-[#F6F2FF] transition-colors hover:border-[#C89BFF]/60 hover:text-[#D8B8FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="glass-panel mx-4 mt-3 rounded-3xl p-4 backdrop-blur-xl sm:mx-6 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#C89BFF]/16 text-[#F6F2FF]'
                      : 'text-[#D4C9E8]/80 hover:bg-[#C89BFF]/10 hover:text-[#F6F2FF]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#C89BFF]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={handleTalkClick}
              className="btn-lavender-glow mt-2 inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold transition-all"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
