import React from 'react';
import {
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { RevealOnScroll } from '../garden/RevealOnScroll';

interface ContactSectionProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenContact,
  onOpenResume,
}) => {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-x-clip bg-transparent pb-20 pt-12 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      <div className="relative z-10 mx-auto max-w-2xl px-5 text-center sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="glass-badge inline-flex items-center gap-2 rounded-full px-3.5 py-1">
            <span className="text-[11px] font-medium tracking-wide text-[#EFE6FF]">
              Get in Touch
            </span>
            <Sparkles className="h-3 w-3 text-[#E2C2FF]" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-display text-[clamp(2.15rem,4.4vw,3.15rem)] font-semibold leading-[1.12] text-[#F6F2FF]">
            Let&apos;s{' '}
            <span className="text-lavender-gradient">Connect</span>{' '}
            <span aria-hidden="true" className="text-[0.82em] text-[#E2C2FF]">
              ✦
            </span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-md text-sm leading-relaxed text-[#CFC3E6] sm:text-[0.98rem]">
            Have an opportunity or project in mind, or just want to say hi?
            I&apos;d love to hear from you!
          </p>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={onOpenContact}
              className="btn-lavender-glow group inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Contact Me</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-[#B9A8D6]">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Yamuna's GitHub profile"
              className="inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-[#F6F2FF]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            {PROFILE.linkedinUrl.trim() ? (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Yamuna's LinkedIn profile"
                className="inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-[#F6F2FF]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenResume}
                aria-label="View resume summary"
                className="inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-[#F6F2FF]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenContact}
              aria-label="Open message composer"
              className="inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-[#F6F2FF]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Message</span>
            </button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
