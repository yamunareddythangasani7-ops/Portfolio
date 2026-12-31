import React, { useEffect, useMemo } from 'react';
import { Download, Github, Printer, X } from 'lucide-react';
import { PROFILE, SKILLS } from '../../data/portfolio';
import { buildPlainTextResume, groupSkillsByCategory } from '../../utils/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const skillGroups = useMemo(() => groupSkillsByCategory(SKILLS), []);
  const plainTextResume = useMemo(
    () => buildPlainTextResume(PROFILE, SKILLS),
    [],
  );

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleDownload = () => {
    const blob = new Blob([plainTextResume], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Yamuna_Reddy_Thangasani_Resume_Summary.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04020A]/84 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-[#C89BFF]/25 bg-[#F8F5FF] text-[#140B26] shadow-[0_32px_90px_rgba(0,0,0,0.68)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#140B26]/10 bg-[#F8F5FF]/95 px-6 py-4 backdrop-blur-sm sm:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#6B3FA0] uppercase">
            Resume Summary
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#140B26]/18 text-[#140B26] transition-colors hover:bg-[#140B26] hover:text-[#F8F5FF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:px-8 sm:py-7">
          <div className="border-b border-[#140B26]/12 pb-4">
            <h2
              id="resume-modal-title"
              className="font-display text-3xl font-semibold leading-tight text-[#140B26] sm:text-[2.15rem]"
            >
              {PROFILE.fullName}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#6B3FA0]">
              {PROFILE.primaryRole}
            </p>
            <p className="mt-1.5 text-sm text-[#140B26]/78">
              {PROFILE.degree} · {PROFILE.specialization}
            </p>
            <p className="mt-0.5 text-sm text-[#140B26]/78 tabular-nums">
              {PROFILE.university} · Expected Graduation: {PROFILE.expectedGraduation} · CGPA:{' '}
              {PROFILE.cgpa} / 10
            </p>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#5A2D91] underline decoration-[#5A2D91]/40 underline-offset-4 hover:text-[#140B26]"
            >
              <Github className="h-4 w-4" />
              <span>{PROFILE.githubUrl}</span>
            </a>
          </div>

          <div className="mt-5">
            <h3 className="font-display text-xl font-semibold text-[#140B26]">
              Objective
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#140B26]/82">
              {PROFILE.objective}
            </p>
          </div>

          <div className="mt-4">
            <h3 className="font-display text-xl font-semibold text-[#140B26]">
              About
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#140B26]/82">
              {PROFILE.aboutParagraphs[0]} {PROFILE.aboutParagraphs[1]}
            </p>
          </div>

          <div className="mt-4">
            <h3 className="font-display text-xl font-semibold text-[#140B26]">
              Technical Focus Areas
            </h3>
            <div className="mt-2 space-y-1.5 text-sm leading-snug text-[#140B26]/84">
              {skillGroups.map((group) => (
                <p key={group.category}>
                  <span className="font-semibold text-[#140B26]">{group.category}:</span>{' '}
                  {group.items.map((item) => item.name).join(', ')}
                </p>
              ))}
            </div>
          </div>

          <p className="mt-5 border-t border-[#140B26]/12 pt-3 text-xs text-[#140B26]/65">
            Generated strictly from verified profile details configured in this portfolio — no internships, awards, or certifications invented.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#1C1034] px-6 py-2 text-sm font-medium text-[#F6F2FF] transition-colors hover:bg-[#311A59]"
            >
              <Download className="h-4 w-4 text-[#D8B8FF]" />
              <span>Download Summary (.txt)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#140B26]/22 px-5 py-2 text-sm font-medium text-[#140B26] transition-colors hover:bg-[#140B26]/8"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
