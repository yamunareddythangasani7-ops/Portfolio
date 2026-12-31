import type {
  ProficiencyLabel,
  ProfileConfig,
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SkillItem,
} from '../data/portfolio';

export type SkillFilterValue = 'All' | SkillCategory;
export type ProficiencyFilterValue = 'All Levels' | ProficiencyLabel;
export type ProjectFilterValue = 'All' | ProjectCategory;

export interface SkillFilterOptions {
  category: SkillFilterValue;
  proficiency?: ProficiencyFilterValue;
  query?: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function filterSkills(
  skills: SkillItem[],
  categoryOrOptions: SkillFilterValue | SkillFilterOptions,
): SkillItem[] {
  const options: SkillFilterOptions =
    typeof categoryOrOptions === 'string'
      ? { category: categoryOrOptions }
      : categoryOrOptions;

  let result: SkillItem[];
  if (options.category === 'All') {
    const seen = new Set<string>();
    result = skills.filter((skill) => {
      if (seen.has(skill.name)) {
        return false;
      }
      seen.add(skill.name);
      return true;
    });
  } else {
    result = skills.filter((skill) => skill.category === options.category);
  }

  if (options.proficiency && options.proficiency !== 'All Levels') {
    result = result.filter((skill) => skill.proficiency === options.proficiency);
  }

  const normalizedQuery = options.query?.trim().toLowerCase() ?? '';
  if (normalizedQuery.length > 0) {
    result = result.filter(
      (skill) =>
        skill.name.toLowerCase().includes(normalizedQuery) ||
        skill.category.toLowerCase().includes(normalizedQuery) ||
        skill.description.toLowerCase().includes(normalizedQuery),
    );
  }

  return result;
}

export function filterProjects(projects: ProjectItem[], category: ProjectFilterValue): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function countSkillsByCategory(
  skills: SkillItem[],
  category: SkillFilterValue,
): number {
  return filterSkills(skills, category).length;
}

export function getNextHeadlineIndex(currentIndex: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return (Math.max(0, currentIndex) + 1) % total;
}

export function getAdjacentIndex(
  currentIndex: number,
  delta: number,
  total: number,
): number {
  if (total <= 0) {
    return 0;
  }
  return (((currentIndex + delta) % total) + total) % total;
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 12) {
    errors.message = 'Please share a brief message (at least 12 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(
  recipientEmail: string,
  input: ContactFormInput,
): string | null {
  const trimmedRecipient = recipientEmail.trim();
  if (!trimmedRecipient) {
    return null;
  }
  const subject = input.subject.trim() || `Portfolio Inquiry from ${input.name.trim()}`;
  const bodyLines = [
    `Hello Yamuna,`,
    ``,
    input.message.trim(),
    ``,
    `From: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
  ];
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });
  return `mailto:${trimmedRecipient}?${params.toString().replace(/\+/g, '%20')}`;
}

export function groupSkillsByCategory(
  skills: SkillItem[],
): Array<{ category: SkillCategory; items: SkillItem[] }> {
  const map = new Map<SkillCategory, SkillItem[]>();
  for (const skill of skills) {
    const existing = map.get(skill.category);
    if (existing) {
      existing.push(skill);
    } else {
      map.set(skill.category, [skill]);
    }
  }
  return Array.from(map.entries()).map(([category, items]) => ({ category, items }));
}

export function buildPlainTextResume(
  profile: ProfileConfig,
  skills: SkillItem[],
): string {
  const grouped = groupSkillsByCategory(skills);
  const lines: string[] = [
    profile.fullName.toUpperCase(),
    `${profile.primaryRole}`,
    `${profile.degree} (${profile.specialization})`,
    `${profile.university} | Expected Graduation: ${profile.expectedGraduation} | CGPA: ${profile.cgpa} / 10`,
    `GitHub: ${profile.githubUrl}`,
  ];

  if (profile.linkedinUrl.trim()) {
    lines.push(`LinkedIn: ${profile.linkedinUrl.trim()}`);
  }
  if (profile.contactEmail.trim()) {
    lines.push(`Email: ${profile.contactEmail.trim()}`);
  }

  lines.push('', 'OBJECTIVE', profile.objective, '', 'ABOUT');
  for (const paragraph of profile.aboutParagraphs) {
    lines.push(paragraph);
  }

  lines.push('', 'EDUCATION');
  lines.push(`${profile.degree} — ${profile.specialization}`);
  lines.push(`${profile.university} (Expected ${profile.expectedGraduation}) | CGPA: ${profile.cgpa} / 10`);

  lines.push('', 'TECHNICAL SKILLS (Self-Assessed Focus Areas)');
  for (const group of grouped) {
    const names = group.items.map((item) => item.name).join(', ');
    lines.push(`${group.category}: ${names}`);
  }

  lines.push('', 'Note: This resume summary reflects only verified profile details configured in the portfolio.');
  return lines.join('\n');
}
