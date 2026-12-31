# Portfolio

**Yamuna Reddy Thangasani — Enchanted Digital Garden**

A personal AI/ML engineering portfolio for **Yamuna Reddy Thangasani**, a B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at **Rayalaseema University** (Class of 2027, CGPA 9.0 / 10).

Built with a midnight lavender twilight aesthetic, the application pairs bespoke illustrations, calm pointer/scroll animations, responsive layouts, accessible dialogs, and a single typed configuration module.

## Page Composition

`src/App.tsx` renders the site in three layers:

1. **Global Chrome & Ambient Layer** — `ScrollProgress`, `CursorGlow`, `ButterflyCursorTrail`, `Navbar`, and `Footer`.
2. **Main Sections (`<main>`)** — `Hero` → `AboutSection` → `SkillsSection` → `ProjectsSection` → `JourneySection` → `ContactSection`.
3. **Overlay Modals** — `ResumeModal` and `ContactModal`, toggled from navigation, hero, about, and contact triggers.

## Elements & Design System

Defined in [`src/index.css`](src/index.css) with Tailwind CSS 4 (`@theme`) and Google Fonts loaded in [`index.html`](index.html):

### Color Palette Tokens

| Token | Hex | Role |
| --- | --- | --- |
| `--color-void` | `#090512` | Primary page canvas background |
| `--color-twilight` | `#0e081b` | Elevated deep background |
| `--color-plum` | `#140b26` | Card and panel base |
| `--color-plum-elevated` | `#1c1034` | Hover and elevated surfaces |
| `--color-lavender` | `#c89bff` | Primary accent, highlights, borders |
| `--color-lavender-bright` | `#dcbfff` | Bright accent hover state |
| `--color-orchid` | `#9f6bff` | Secondary gradient accent |
| `--color-blush` | `#e8b8ff` | Soft highlight and shimmer accent |
| `--color-moonlight` | `#f6f2ff` | Primary high-contrast text |
| `--color-lilac-mist` | `#d4c9e8` | Secondary body copy |
| `--color-dusty-lilac` | `#a697c4` | Muted labels and metadata |

### Typography

| Utility / Token | Font Family | Usage |
| --- | --- | --- |
| `.font-display` | Playfair Display, Cormorant Garamond, Georgia | Headings (`h1`–`h4`) and titles |
| `.font-editorial` | Cormorant Garamond, Georgia | Editorial display accents |
| `.font-sans` | DM Sans, system-ui | Body text, buttons, navigation |
| `.font-script` | Dancing Script, Caveat | Navbar brand wordmark (`Yamuna`) |
| `.font-hand` | Caveat | Handwritten quotes/annotations |
| `.tabular-nums` | Numeric variant | Aligned years, CGPA, and card counters |

### Reusable UI Surface & Effect Classes

| Class | Purpose |
| --- | --- |
| `.glass-panel` | Frosted dark-plum surface for modals and the mobile drawer |
| `.glass-card` | Translucent card container for project cards |
| `.glass-badge` | Pill badge with subtle lavender tint and border |
| `.btn-lavender-glow` | Gradient lavender primary pill button with soft glow |
| `.text-lavender-gradient` | Clipped lilac-to-orchid text gradient for headline accents |
| `.border-lavender-glow` | Luminous ring and deep drop shadow for focal panels |
| `.stack-glass-card` | Solid opaque twilight card fill for sticky stacked deck layers |
| `.mask-blend-hero` / `.mask-blend-accent` / `.mask-blend-flora` | Radial feather masks that blend artwork seamlessly into `#090512` |
| `.about-stack-section`, `.about-stack-slot`, `.about-stack-card-inner`, `.about-stack-dim` | Sticky offset, scale, and depth-dimming rules for the About card deck |

### Motion & Accessibility

- Keyframe utilities: `.animate-float-slow`, `.animate-twinkle`, `.animate-firefly`, `.animate-wing`, `.animate-orbit-pulse`, `.animate-role-in`, `.animate-scroll-cue`.
- Global `prefers-reduced-motion: reduce` rule disables decorative animations, sticky scale transitions, depth dimming, and smooth scroll.
- Custom slim lavender scrollbar styling and visible `#c89bff` keyboard `:focus-visible` outlines.

## Components Reference

### Layout Components (`src/components/layout/`)

| Component | Props | Key Elements & Behavior |
| --- | --- | --- |
| `Navbar` | `onOpenContact?` | Fixed 3-zone header: left `BotanicalLogo` + `Yamuna` script wordmark, center scroll-spy nav links (`Home`, `About`, `Skills`, `Projects`, `Journey`, `Contact` via `IntersectionObserver`), right `Let's Talk` CTA pill and responsive mobile drawer toggle (`Menu`/`X`). Transitions to blurred dark bar on scroll. |
| `Footer` | — | Brand link (`Y.` monogram + full name), `Dream • Build • Innovate` tagline, and copyright notice. |

### Page Section Components (`src/components/sections/`)

| Component | Props | Key Elements & Behavior |
| --- | --- | --- |
| `Hero` | `onOpenResume`, `onOpenContact?` | Editorial 2-column intro: eyebrow label, `Playfair Display` name (`firstName` + italic `lastName`), summary text, `Explore My Work` & `View Resume` buttons, academic metadata line, direct links (GitHub, conditional LinkedIn, Contact), and radial-masked portrait with fallback card. |
| `AboutSection` | `onOpenResume?` | Interactive 4-card sticky stacking deck with `GardenAtmosphere` background and orbital SVG wave. Includes internal `CardHeaderBar` and `HorizontalStoryCard` subcomponents, top pill navigator + prev/next buttons, and `ResizeObserver`/scroll-driven scale & dimming. **Card 01** features a 3-column bento (portrait, bio, `METRIC_ITEMS` strip: `9.0` CGPA, `2027` Graduation, `AI/ML` Track) and expands to reveal the full story + `PRINCIPLE_TABS` (`Curiosity`, `Craft`, `Growth`). **Cards 02–04** cover `AI & ML Focus`, `How I Build`, and `Looking Ahead` with expandable 2-column detail panels and a resume summary trigger. |
| `SkillsSection` | — | Editorial header with category filter `tablist` (`All`, `Programming`, `AI & ML`, `Web Dev`, `Databases & Tools`, `Cloud & Dev`). `All` view renders a hairline-divided index of clickable skill pills using `SkillLogo`, revealing an inline proficiency badge + description (`aria-live="polite"`) when selected. Filtered views switch to a responsive card grid. Closes with a curved SVG divider. |
| `ProjectsSection` | — | Discipline filter `tablist` (`All`, `AI & ML`, `Data & Analysis`, `Web & Design`) and 3-column showcase of internal `ProjectCard` elements featuring pointer-tracking radial spotlight hover, widescreen artwork with fallback, stage badge, and circular inspect button. Clicking opens an accessible detail modal (`role="dialog"`, `Escape` to close) with `Overview`, `Focus Notes`, and `Tech Stack` tabs, `Copy Link` button, GitHub link, and conditional `Live Preview` link. |
| `JourneySection` | — | Semantic `<ol>` 3-stage timeline (`B.Tech — Computer Science & Engineering`, `Deepening AI, Data & Web Fundamentals`, `Entry-Level AI/ML Engineer Opportunities`) with a desktop horizontal stage rail, mobile period rows, stage icons (`GraduationCap`, `BookOpen`, `Compass`), summaries, and highlight bullets. |
| `ContactSection` | `onOpenContact`, `onOpenResume` | Centered call-to-action block with `Get in Touch` badge, `Let's Connect` heading, `Contact Me` primary button, and quick links (GitHub, LinkedIn or Resume fallback, and Message). |

### Modal Components (`src/components/modals/`)

| Component | Props | Key Elements & Behavior |
| --- | --- | --- |
| `ContactModal` | `open`, `onClose` | Accessible composer dialog (`Escape` or backdrop click to close) with client-side validation for `name` (min 2 chars), `email`, optional `subject`, and `message` (live `min 12` char counter). Shows inline errors with `aria-invalid`/`aria-describedby`. On submit, prepares a local draft confirmation view with `Copy Message`, conditional `Open Email Draft` (`mailto:`), and `Write Another` (no server required). |
| `ResumeModal` | `open`, `onClose` | Light-surface printable resume preview built strictly from verified `PROFILE` and `SKILLS` entries. Displays header details, Objective, About, and grouped Technical Focus Areas, with `Download Summary (.txt)` (via `Blob` download) and `Print / Save PDF` (`window.print()`). |

### Garden & Atmospheric Components (`src/components/garden/`)

| Component | Props | Key Elements & Behavior |
| --- | --- | --- |
| `BotanicalLogo` | `className?` | Four-point gradient lavender sparkle SVG mark (`#yr-sparkle-grad`) used in the navbar brand. |
| `ButterflyCursorTrail` | — | Pointer-following SVG ambience layer (`z-[5]`, non-interactive) with 4 companion butterflies (`FOLLOWERS`), 6 fading trail butterflies, and 10 spark particles. Auto-disables on touch devices, hidden tabs, and `prefers-reduced-motion`. |
| `CursorGlow` | — | Soft amethyst radial glow that eases toward fine-pointer movement via `requestAnimationFrame` and compositor-only `translate3d` transforms. |
| `GardenAtmosphere` | `density?: 'hero' \| 'section'`, `showOrbits?: boolean` | Decorative background layer with twinkling four-point star SVGs, drifting dust/firefly motes, and optional orbital ellipse arcs. |
| `RevealOnScroll` | `children`, `className?`, `delayMs?` | `IntersectionObserver` reveal wrapper (fade + upward settle) that renders immediately under `prefers-reduced-motion`. |
| `ScrollProgress` | — | Fixed `2px` top scroll-progress bar scaled smoothly across page height via `transform: scaleX(...)`. |
| `SkillLogo` | `logoKey`, `className?` | Renders 24 skill icons: custom inline SVGs for `python`, `java`, `c`, `javascript`, `html`, `css`, `react`, `nextjs`, `tailwind`, and `github`; colored Lucide icons for `sql`, `mysql`, `ml`, `dl`, `datascience`, `dataanalysis`, `ai`, `git`, `vscode`, `jupyter`, `cloud`, `api`, `softwaredev`, and `deployment`. |

## Data, Utilities & Visual Assets

### Central Data (`src/data/portfolio.ts`)

| Export | Purpose |
| --- | --- |
| `PORTFOLIO_ASSETS` | Root-relative paths for active `twilight_*.jpg` artwork |
| `PROFILE` | Name, role, eyebrow, bio paragraphs, education details, academic stats, social/contact URLs, and asset map (also holds `rotatingHeadlines` and `coreStack` config fields for future use) |
| `ABOUT_CARDS` | Data for About deck cards 02–04 (`ai-ml-focus`, `engineering-craft`, `academic-vision`) |
| `SKILL_CATEGORIES` | Ordered list of the 5 skill domains |
| `SKILLS` | 25 typed skill entries across Programming, AI & ML, Web Dev, Databases & Tools, and Cloud & Dev |
| `PROJECT_CATEGORIES` | Ordered list of the 3 project disciplines |
| `PROJECTS` | Project showcase items (`ml-concept-notebook`, `data-exploration-lab`, `enchanted-digital-garden`) |
| `JOURNEY_MILESTONES` | 3 education/growth/career timeline entries |

### Utility Functions (`src/utils/portfolio.ts`)

Unit-tested in [`src/utils/portfolio.test.ts`](src/utils/portfolio.test.ts):

- `filterSkills` / `countSkillsByCategory` / `groupSkillsByCategory` — Deduplicating, filtering (category, proficiency, query), counting, and grouping skills.
- `filterProjects` — Category filtering for the project showcase.
- `getNextHeadlineIndex` / `getAdjacentIndex` — Circular index helpers.
- `validateContactForm` / `buildMailtoHref` — Form validation rules and encoded `mailto:` draft generation.
- `buildPlainTextResume` — Formats verified profile and skill data into a downloadable `.txt` summary.

### Visual Assets (`src/assets/images/`)

Vite's custom `copy-unbundled-src-assets` plugin in [`vite.config.ts`](vite.config.ts) copies `src/assets/` into `dist/src/assets/` during builds so root-relative URLs resolve in production.

- **Active artwork (`twilight_*.jpg`, 11 files):** `twilight_hero_yamuna.jpg`, `twilight_about_yamuna.jpg`, `twilight_about_ai.jpg`, `twilight_about_craft.jpg`, `twilight_about_vision.jpg`, `twilight_skills_laptop.jpg`, `twilight_journey_cube.jpg`, `twilight_lavender_corner.jpg`, `twilight_project_ml.jpg`, `twilight_project_data.jpg`, `twilight_project_web.jpg`.
- **Archived earlier variants (6 files):** `about_yamuna_portrait_*.jpg`, `hero_enchanted_forest_*.jpg`, `hero_yamuna_character_*.jpg`, `project_data_observatory_*.jpg`, `project_ml_garden_*.jpg`, `project_web_sanctuary_*.jpg`.

## Tech Stack

- **Framework:** React 19 & TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`)
- **Icons:** Lucide React & custom inline SVGs
- **Typography:** Playfair Display, Cormorant Garamond, DM Sans, Caveat, Dancing Script (Google Fonts)

## Project Structure

```text
.
├── index.html                    # Metadata, Open Graph tags, and Google Fonts
├── metadata.json                 # App metadata
├── vite.config.ts                # Vite build config + asset copy plugin
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies and npm scripts
└── src/
    ├── main.tsx                  # React entry point
    ├── App.tsx                   # Root composition and modal state
    ├── index.css                 # Theme tokens, glass surfaces, masks, animations
    ├── assets/images/            # Twilight illustrations and archived image assets
    ├── components/
    │   ├── garden/               # BotanicalLogo, ButterflyCursorTrail, CursorGlow,
    │   │                         # GardenAtmosphere, RevealOnScroll, ScrollProgress, SkillLogo
    │   ├── layout/               # Navbar, Footer
    │   ├── modals/               # ContactModal, ResumeModal
    │   └── sections/             # Hero, AboutSection, SkillsSection,
    │                             # ProjectsSection, JourneySection, ContactSection
    ├── data/
    │   └── portfolio.ts          # Central typed portfolio configuration
    └── utils/
        ├── portfolio.ts          # Filtering, validation, resume & link helpers
        └── portfolio.test.ts     # Node test runner unit tests
```

## Getting Started

**Prerequisites:** Node.js (with `npm`)

```bash
git clone https://github.com/yamunareddythangasani7-ops/Portfolio.git
cd Portfolio
npm install
npm run dev
```

The app runs on `http://localhost:3000`.

> **Note:** No API keys are required to run this portfolio locally — it is a static client-side application. `.env.example` is only kept from the initial template for potential future integrations.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server on port `3000` |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |
| `npm test` | Run unit tests (`node --test src/utils/portfolio.test.ts`) |
| `npm run clean` | Remove build output (`dist/` and `server.js`) |

## Customization

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update your identity, bio, `linkedinUrl`, `contactEmail`, skills, project entries/URLs, and journey milestones without modifying UI components.

## Repository

- GitHub: [yamunareddythangasani7-ops/Portfolio](https://github.com/yamunareddythangasani7-ops/Portfolio)
- Profile: [github.com/yamunareddythangasani7-ops](https://github.com/yamunareddythangasani7-ops)
