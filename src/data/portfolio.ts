/**
 * Central Portfolio Configuration
 * --------------------------------------------------------------------
 * Edit any personal details, links, skill levels, project entries, or
 * journey milestones right here without touching UI components.
 */

export type SkillCategory =
  | 'Programming'
  | 'AI & Machine Learning'
  | 'Web Development'
  | 'Databases & Tools'
  | 'Cloud & Development';

export type ProficiencyLabel = 'Exploring' | 'Growing' | 'Comfortable' | 'Academic Core';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  /** Editable proficiency label — intentionally honest rather than claiming mastery of all tools. */
  proficiency: ProficiencyLabel;
  /** Numeric bar value (0–100) for gentle visual framing; editable to match real comfort level. */
  levelPercent: number;
  logoKey:
    | 'java'
    | 'python'
    | 'c'
    | 'javascript'
    | 'sql'
    | 'ml'
    | 'dl'
    | 'datascience'
    | 'dataanalysis'
    | 'ai'
    | 'html'
    | 'css'
    | 'react'
    | 'nextjs'
    | 'tailwind'
    | 'mysql'
    | 'git'
    | 'github'
    | 'vscode'
    | 'jupyter'
    | 'cloud'
    | 'api'
    | 'softwaredev'
    | 'deployment';
  description: string;
}

export type ProjectCategory = 'AI & ML' | 'Data & Analysis' | 'Web & Design';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  stageLabel: string;
  yearLabel: string;
  summary: string;
  details: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  /** Optional live URL — leave empty until deployed. */
  liveUrl?: string;
  /** Optional repository URL — defaults to profile GitHub if configured or left empty. */
  repoUrl?: string;
  isTemplateSlot?: boolean;
}

export interface JourneyItem {
  id: string;
  period: string;
  kind: string;
  title: string;
  organization: string;
  summary: string;
  highlights: string[];
}

export interface AboutHighlightCard {
  id: string;
  badge: string;
  title: string;
  summary: string;
  extendedParagraphs: string[];
  keyPoints: string[];
  tags: string[];
  image: string;
  imageAlt: string;
  actionLabel?: string;
}

export interface ProfileConfig {
  fullName: string;
  firstName: string;
  lastName: string;
  brandWordmark: string;
  themeName: string;
  eyebrow: string;
  availabilityLabel: string;
  primaryRole: string;
  rotatingHeadlines: string[];
  heroSupport: string;
  heroAnnotation: string;
  educationLine: string;
  coreStack: string[];
  objective: string;
  degree: string;
  specialization: string;
  university: string;
  expectedGraduation: string;
  cgpa: string;
  githubUrl: string;
  /** Leave empty until you add your real LinkedIn profile URL. Never invent one. */
  linkedinUrl: string;
  /** Optional public contact email — leave blank or replace with your preferred email address. */
  contactEmail: string;
  aboutHeadingLead: string;
  aboutHeadingAccent: string;
  aboutParagraphs: string[];
  aboutAnnotation: string;
  stats: Array<{
    label: string;
    value: string;
    sublabel: string;
  }>;
  assets: {
    heroCharacter: string;
    aboutPortrait: string;
    aboutAiFocus: string;
    aboutCraft: string;
    aboutVision: string;
    skillsLaptop: string;
    journeyCube: string;
    lavenderCorner: string;
    projectMlGarden: string;
    projectDataObservatory: string;
    projectWebSanctuary: string;
  };
}

const BASE_URL = import.meta.env?.BASE_URL ?? '/';
const assetUrl = (filename: string) => `${BASE_URL}src/assets/images/${filename}`;

export const PORTFOLIO_ASSETS = {
  heroCharacter: assetUrl('twilight_hero_yamuna.jpg'),
  aboutPortrait: assetUrl('twilight_about_yamuna.jpg'),
  aboutAiFocus: assetUrl('twilight_about_ai.jpg'),
  aboutCraft: assetUrl('twilight_about_craft.jpg'),
  aboutVision: assetUrl('twilight_about_vision.jpg'),
  skillsLaptop: assetUrl('twilight_skills_laptop.jpg'),
  journeyCube: assetUrl('twilight_journey_cube.jpg'),
  lavenderCorner: assetUrl('twilight_lavender_corner.jpg'),
  projectMlGarden: assetUrl('twilight_project_ml.jpg'),
  projectDataObservatory: assetUrl('twilight_project_data.jpg'),
  projectWebSanctuary: assetUrl('twilight_project_web.jpg'),
} as const;

export const PROFILE: ProfileConfig = {
  fullName: 'Yamuna Reddy Thangasani',
  firstName: 'Yamuna Reddy',
  lastName: 'Thangasani',
  brandWordmark: 'Yamuna Reddy',
  themeName: 'Enchanted Digital Garden',
  eyebrow: 'AI/ML Engineer in the making',
  availabilityLabel: 'Open to Entry-Level AI/ML Roles · 2027',
  primaryRole: 'AI/ML Engineer in the Making',
  rotatingHeadlines: [
    'AI/ML Specialization · Python, ML & Deep Learning',
    'Full-Stack Foundations · React, Java & SQL',
    'Turning Structured Data into Clear Insights',
    'Engineering Rigor Meets Calm, Accessible UI',
    'Ready for Entry-Level AI/ML Engineer Teams',
  ],
  heroSupport:
    'Specializing in Artificial Intelligence & Machine Learning with a 9.0 / 10 CGPA — combining Python, data modeling, and modern web engineering to build practical, thoughtful software.',
  heroAnnotation: 'Dream • Build • Innovate',
  educationLine: 'B.Tech CSE (AI/ML) · Rayalaseema University · 2023–2027',
  coreStack: ['Python', 'Machine Learning', 'Data Science', 'Java', 'SQL', 'React'],
  objective: 'Entry-level AI/ML Engineer opportunities.',
  degree: 'B.Tech — Computer Science and Engineering',
  specialization: 'AI/ML Specialization',
  university: 'Rayalaseema University',
  expectedGraduation: '2027',
  cgpa: '9.0',
  githubUrl: 'https://github.com/yamunareddythangasani7-ops',
  linkedinUrl: '', // Configurable: add your real LinkedIn URL here
  contactEmail: '', // Configurable: add your preferred public contact email here
  aboutHeadingLead: 'Turning Ideas Into',
  aboutHeadingAccent: 'Intelligent Solutions.',
  aboutParagraphs: [
    "I'm Yamuna Reddy Thangasani, a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Rayalaseema University.",
    "I'm passionate about understanding how intelligent systems work, building practical software solutions, and exploring the intersection of technology and creativity.",
    'I enjoy learning new technologies, solving problems, experimenting with ideas, and creating digital experiences that are both useful and visually engaging.',
    'My goal is to grow into an AI/ML Engineer and contribute to meaningful technology-driven solutions.',
  ],
  aboutAnnotation: 'Always learning, always growing.',
  stats: [
    {
      label: 'Program',
      value: 'B.Tech CSE',
      sublabel: 'Rayalaseema University',
    },
    {
      label: 'Graduation',
      value: '2027',
      sublabel: 'Expected Completion',
    },
    {
      label: 'Academic Standing',
      value: '9.0 / 10',
      sublabel: 'Current CGPA',
    },
    {
      label: 'Focus Area',
      value: 'AI & ML',
      sublabel: 'Artificial Intelligence & Machine Learning',
    },
  ],
  assets: PORTFOLIO_ASSETS,
};

export const ABOUT_CARDS: AboutHighlightCard[] = [
  {
    id: 'ai-ml-focus',
    badge: 'AI & ML Focus',
    title: 'Exploring How Intelligent Systems Learn',
    summary:
      'Through my B.Tech AI/ML specialization, I focus on understanding the intuition behind models — from cleaning tabular datasets and writing SQL queries to experimenting with classification, evaluation, and neural network basics in Python.',
    extendedParagraphs: [
      'I enjoy breaking complex AI topics into approachable experiments inside Jupyter Notebook, documenting what each preprocessing choice and evaluation metric reveals rather than treating models as black boxes.',
      'My current focus pairs academic foundations in Artificial Intelligence and Machine Learning with hands-on exploration of Data Science, Data Analysis, and introductory Deep Learning architectures.',
    ],
    keyPoints: [
      'Core coursework across Artificial Intelligence & Machine Learning',
      'Data exploration, feature preparation, and structured SQL/MySQL querying',
      'Hands-on learning inside Python scripts and Jupyter Notebook workflows',
    ],
    tags: ['Python', 'Machine Learning', 'Deep Learning', 'Data Science'],
    image: PORTFOLIO_ASSETS.aboutAiFocus,
    imageAlt:
      'Illustrated twilight study scene of Yamuna in a lavender sweater at a wooden desk with a laptop, neural sketch notebook, and warm tea beside a dusk window',
  },
  {
    id: 'engineering-craft',
    badge: 'How I Build',
    title: 'Blending Logic with Thoughtful Design',
    summary:
      'Great software feels reliable under the hood and calm on the surface. I pair structured programming foundations in Java, C, SQL, and JavaScript with responsive web interfaces built using HTML, CSS, React, and Tailwind CSS.',
    extendedParagraphs: [
      'Whether organizing coursework exercises or crafting a personal portfolio, I care about readable code structure, clear visual hierarchy, and interfaces that stay accessible across desktop and mobile screens.',
      'Alongside front-end development, I actively practice Git and GitHub workflows in VS Code while exploring Next.js, REST API integration, and modern deployment fundamentals.',
    ],
    keyPoints: [
      'Algorithmic and OOP foundations from Java, C, and core CSE coursework',
      'Accessible, responsive UI development with React, Tailwind CSS, HTML & CSS',
      'Clean iteration habits using Git, GitHub, and VS Code',
    ],
    tags: ['Java', 'React', 'SQL', 'Tailwind CSS'],
    image: PORTFOLIO_ASSETS.aboutCraft,
    imageAlt:
      'Calm overhead dusk illustration of a silver laptop showing pastel wireframe blocks beside a sketchbook, fountain pen, ceramic mug, and lavender sprig',
  },
  {
    id: 'academic-vision',
    badge: 'Looking Ahead',
    title: 'Growing Toward an AI/ML Career',
    summary:
      'Currently maintaining a 9.0 / 10 CGPA at Rayalaseema University in the Class of 2027, I am building steady momentum toward entry-level AI/ML Engineer roles where curiosity, engineering rigor, and teamwork meet.',
    extendedParagraphs: [
      'Every semester lab, self-directed study project, and design iteration is aimed at strengthening both technical depth and the ability to explain ideas clearly to peers and collaborators.',
      'I am excited to keep learning in collaborative, mentorship-friendly environments and contribute thoughtfully to practical, human-centered technology products.',
    ],
    keyPoints: [
      'B.Tech Computer Science & Engineering (AI/ML) · Class of 2027',
      'Rayalaseema University · Current CGPA: 9.0 / 10',
      'Career goal: Entry-level AI/ML Engineer opportunities',
    ],
    tags: ['Rayalaseema Univ.', '9.0 / 10 CGPA', 'Class of 2027'],
    image: PORTFOLIO_ASSETS.aboutVision,
    imageAlt:
      'Serene twilight balcony ledge holding stacked hardcover books with a brass bookmark and lavender sprig overlooking softly layered dusk hills',
    actionLabel: 'View Resume Summary',
  },
];

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  'Programming',
  'AI & Machine Learning',
  'Web Development',
  'Databases & Tools',
  'Cloud & Development',
];

export const SKILLS: SkillItem[] = [
  // 01 — Programming
  {
    id: 'java',
    name: 'Java',
    category: 'Programming',
    proficiency: 'Academic Core',
    levelPercent: 76,
    logoKey: 'java',
    description: 'Object-oriented programming fundamentals, problem solving, and coursework practice.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    proficiency: 'Comfortable',
    levelPercent: 80,
    logoKey: 'python',
    description: 'Primary language for AI/ML learning, scripting, data exploration, and notebook workflows.',
  },
  {
    id: 'c',
    name: 'C',
    category: 'Programming',
    proficiency: 'Academic Core',
    levelPercent: 72,
    logoKey: 'c',
    description: 'Structured programming, memory fundamentals, and algorithmic foundations from B.Tech CSE.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming',
    proficiency: 'Growing',
    levelPercent: 68,
    logoKey: 'javascript',
    description: 'Interactive front-end behavior, modern ES syntax, and DOM state management.',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Programming',
    proficiency: 'Growing',
    levelPercent: 70,
    logoKey: 'sql',
    description: 'Relational queries, filtering, joins, and structured data retrieval for coursework projects.',
  },

  // 02 — AI & Machine Learning
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    category: 'AI & Machine Learning',
    proficiency: 'Growing',
    levelPercent: 70,
    logoKey: 'ml',
    description: 'Supervised and unsupervised learning concepts, model evaluation, and feature preparation.',
  },
  {
    id: 'deep-learning',
    name: 'Deep Learning',
    category: 'AI & Machine Learning',
    proficiency: 'Exploring',
    levelPercent: 56,
    logoKey: 'dl',
    description: 'Neural network fundamentals, backpropagation intuition, and introductory architectures.',
  },
  {
    id: 'data-science',
    name: 'Data Science',
    category: 'AI & Machine Learning',
    proficiency: 'Growing',
    levelPercent: 66,
    logoKey: 'datascience',
    description: 'Framing analytical questions, cleaning tabular datasets, and communicating clear takeaways.',
  },
  {
    id: 'data-analysis',
    name: 'Data Analysis',
    category: 'AI & Machine Learning',
    proficiency: 'Growing',
    levelPercent: 68,
    logoKey: 'dataanalysis',
    description: 'Exploratory statistics, trend inspection, and visual storytelling with structured data.',
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    category: 'AI & Machine Learning',
    proficiency: 'Academic Core',
    levelPercent: 72,
    logoKey: 'ai',
    description: 'Core B.Tech specialization covering intelligent agents, search, and applied AI concepts.',
  },

  // 03 — Web Development
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Development',
    proficiency: 'Comfortable',
    levelPercent: 80,
    logoKey: 'html',
    description: 'Semantic page structure, accessible landmarks, and clean document markup.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web Development',
    proficiency: 'Comfortable',
    levelPercent: 76,
    logoKey: 'css',
    description: 'Responsive layouts with Grid and Flexbox, editorial typography, and smooth transitions.',
  },
  {
    id: 'javascript-web',
    name: 'JavaScript',
    category: 'Web Development',
    proficiency: 'Growing',
    levelPercent: 68,
    logoKey: 'javascript',
    description: 'Client-side interactivity, form validation, and asynchronous API integration.',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Web Development',
    proficiency: 'Growing',
    levelPercent: 64,
    logoKey: 'react',
    description: 'Reusable functional components, hooks, and modular single-page application structure.',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Web Development',
    proficiency: 'Exploring',
    levelPercent: 52,
    logoKey: 'nextjs',
    description: 'Exploring routing, structured React apps, and modern full-stack web conventions.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Web Development',
    proficiency: 'Growing',
    levelPercent: 68,
    logoKey: 'tailwind',
    description: 'Utility-first responsive styling, design tokens, and consistent spacing systems.',
  },

  // 04 — Databases & Tools
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Databases & Tools',
    proficiency: 'Growing',
    levelPercent: 66,
    logoKey: 'mysql',
    description: 'Schema basics, relational queries, and database fundamentals for academic builds.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Databases & Tools',
    proficiency: 'Growing',
    levelPercent: 66,
    logoKey: 'git',
    description: 'Version control workflows, commits, branches, and tracking project progress cleanly.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Databases & Tools',
    proficiency: 'Growing',
    levelPercent: 70,
    logoKey: 'github',
    description: 'Hosting repositories, organizing codebases, and sharing personal learning work.',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Databases & Tools',
    proficiency: 'Comfortable',
    levelPercent: 80,
    logoKey: 'vscode',
    description: 'Daily coding workspace with debugging, formatting, and integrated Git tooling.',
  },
  {
    id: 'jupyter',
    name: 'Jupyter Notebook',
    category: 'Databases & Tools',
    proficiency: 'Growing',
    levelPercent: 68,
    logoKey: 'jupyter',
    description: 'Interactive Python environment for experimenting with datasets and ML concepts.',
  },

  // 05 — Cloud & Development
  {
    id: 'cloud-computing',
    name: 'Cloud Computing',
    category: 'Cloud & Development',
    proficiency: 'Exploring',
    levelPercent: 52,
    logoKey: 'cloud',
    description: 'Learning foundational cloud concepts, hosting models, and scalable infrastructure basics.',
  },
  {
    id: 'api-integration',
    name: 'API Integration',
    category: 'Cloud & Development',
    proficiency: 'Exploring',
    levelPercent: 58,
    logoKey: 'api',
    description: 'Understanding REST request/response flows and connecting front-end views to services.',
  },
  {
    id: 'software-development',
    name: 'Software Development',
    category: 'Cloud & Development',
    proficiency: 'Growing',
    levelPercent: 68,
    logoKey: 'softwaredev',
    description: 'Breaking ideas into clean modules, testing edge cases, and iterating thoughtfully.',
  },
  {
    id: 'deployment-fundamentals',
    name: 'Deployment Fundamentals',
    category: 'Cloud & Development',
    proficiency: 'Exploring',
    levelPercent: 54,
    logoKey: 'deployment',
    description: 'Build pipelines, static hosting basics, and preparing projects for the web.',
  },
];

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  'AI & ML',
  'Data & Analysis',
  'Web & Design',
];

/**
 * Editable Project Showcase Slots
 * --------------------------------------------------------------------
 * No fabricated metrics, awards, or deployed outcomes are claimed here.
 * Replace each slot with your completed GitHub repositories as you publish them.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'ml-concept-notebook',
    number: '01',
    title: 'Machine Learning Concept Studies',
    subtitle: 'Configurable AI/ML Project Slot',
    category: 'AI & ML',
    stageLabel: 'Academic Study',
    yearLabel: '2026',
    summary:
      'A curated space reserved for Python and Jupyter experiments exploring classification, preprocessing, and core model evaluation workflows.',
    details: [
      'Structured as a central showcase slot to document datasets, approach notes, and lessons learned without overclaiming results.',
      'Designed to highlight future supervised learning, neural network, and applied AI coursework repositories.',
      'Ready to link directly to a live notebook, demo, or GitHub repository from the portfolio configuration file.',
    ],
    technologies: ['Python', 'Machine Learning', 'Jupyter Notebook', 'Data Analysis'],
    image: PORTFOLIO_ASSETS.projectMlGarden,
    imageAlt: 'Translucent lavender crystalline neural network brain hovering beside glowing frosted-glass analytics bars',
    repoUrl: 'https://github.com/yamunareddythangasani7-ops',
    isTemplateSlot: true,
  },
  {
    id: 'data-exploration-lab',
    number: '02',
    title: 'Data Analysis & Insights Journal',
    subtitle: 'Configurable Data Science Slot',
    category: 'Data & Analysis',
    stageLabel: 'Learning Build',
    yearLabel: '2026',
    summary:
      'An editorial case-study template dedicated to exploratory data analysis, SQL querying, and turning raw tables into clear visual narratives.',
    details: [
      'Built to showcase problem framing, data cleaning steps, SQL queries, and visual findings in an approachable format.',
      'Pairs Python data exploration with structured relational thinking in MySQL.',
      'Update this entry with real screenshots and repository links as each coursework analysis wraps up.',
    ],
    technologies: ['SQL', 'MySQL', 'Data Science', 'Python'],
    image: PORTFOLIO_ASSETS.projectDataObservatory,
    imageAlt: 'Stacked frosted-glass lavender and rose-gold data layers beside a luminous crystal astrolabe prism against a twilight horizon',
    repoUrl: 'https://github.com/yamunareddythangasani7-ops',
    isTemplateSlot: true,
  },
  {
    id: 'enchanted-digital-garden',
    number: '03',
    title: 'Enchanted Digital Garden Portfolio',
    subtitle: 'Interactive Personal Web Experience',
    category: 'Web & Design',
    stageLabel: 'Active Portfolio',
    yearLabel: '2026–2027',
    summary:
      'This twilight lavender portfolio itself — blending editorial serif typography, bespoke 3D illustrations, modular React architecture, and accessible UI craft.',
    details: [
      'Centralizes profile identity, skills, projects, and journey milestones in one typed configuration module for effortless updates.',
      'Crafted with responsive layouts, reduced-motion support, keyboard-accessible dialogs, and client-side contact validation.',
      'Includes a built-in printable resume preview generated solely from verified personal details.',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    image: PORTFOLIO_ASSETS.projectWebSanctuary,
    imageAlt: 'Floating arched frosted-glass window showing layered lavender UI wireframes encircled by glowing lilac butterflies',
    repoUrl: 'https://github.com/yamunareddythangasani7-ops',
    isTemplateSlot: false,
  },
];

export const JOURNEY_MILESTONES: JourneyItem[] = [
  {
    id: 'btech-start',
    period: '2023 — 2027',
    kind: 'Education',
    title: 'B.Tech — Computer Science & Engineering',
    organization: 'Rayalaseema University',
    summary:
      'Specializing in Artificial Intelligence and Machine Learning while building a strong foundation across programming, databases, and software engineering.',
    highlights: [
      'AI/ML Specialization',
      'Current CGPA: 9.0 / 10',
      'Expected Graduation: 2027',
    ],
  },
  {
    id: 'core-growth',
    period: 'Ongoing Focus',
    kind: 'Learning Path',
    title: 'Deepening AI, Data & Web Fundamentals',
    organization: 'Self-Directed Study & Coursework',
    summary:
      'Exploring how machine learning models, clean data pipelines, and thoughtful front-end interfaces come together to create useful digital experiences.',
    highlights: [
      'Python, Java, C, SQL & JavaScript',
      'Machine Learning & Data Analysis foundations',
      'Modern responsive interfaces with React & Tailwind CSS',
    ],
  },
  {
    id: 'next-chapter',
    period: 'Looking Ahead — 2027',
    kind: 'Career Goal',
    title: 'Entry-Level AI/ML Engineer Opportunities',
    organization: 'Open to Future Teams & Mentorship',
    summary:
      'Working toward contributing as an entry-level AI/ML Engineer on thoughtful, practical products where curiosity, engineering discipline, and creativity meet.',
    highlights: [
      'Entry-level AI/ML Engineering roles',
      'Collaborative learning environments',
      'Meaningful, human-centered technology',
    ],
  },
];
