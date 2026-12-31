# Portfolio

**Yamuna Reddy Thangasani — Enchanted Digital Garden**

A personal AI/ML engineering portfolio for **Yamuna Reddy Thangasani**, a B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at **Rayalaseema University** (Class of 2027, CGPA 9.0 / 10).

Built with a twilight lavender editorial aesthetic, the site brings together bespoke illustrations, calm motion effects, responsive layouts, and a single typed configuration module so profile details, skills, projects, and milestones can be updated easily.

## Features

- **Hero Section** — Role highlights, rotating focus headlines, core stack pills, education summary, and quick actions to open the resume preview or contact modal.
- **About Section** — Narrative overview, academic highlights, and expandable focus cards covering AI & ML focus, engineering craft, and career vision.
- **Skills Showcase** — Organized across 5 categories:
  - *Programming:* Java, Python, C, JavaScript, SQL
  - *AI & Machine Learning:* Machine Learning, Deep Learning, Data Science, Data Analysis, Artificial Intelligence
  - *Web Development:* HTML, CSS, JavaScript, React, Next.js, Tailwind CSS
  - *Databases & Tools:* MySQL, Git, GitHub, VS Code, Jupyter Notebook
  - *Cloud & Development:* Cloud Computing, API Integration, Software Development, Deployment Fundamentals
- **Projects Showcase** — Filterable showcase across *AI & ML*, *Data & Analysis*, and *Web & Design*, featuring configurable slots ready to link to upcoming GitHub repositories alongside the portfolio itself.
- **Journey Timeline** — Education, ongoing learning focus, and 2027 entry-level AI/ML Engineer career goals.
- **Contact & Printable Resume Modals** — Client-side validated contact dialog and a printable resume summary generated from verified profile details.
- **Ambient Digital Garden Details** — Scroll progress bar, cursor glow, subtle butterfly cursor trail, scroll-reveal transitions, and reduced-motion support.

## Tech Stack

- **Framework:** React 19 & TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Fonts:** Playfair Display, Cormorant Garamond, DM Sans, Caveat, Dancing Script (Google Fonts)

## Project Structure

```text
.
├── index.html                  # Document metadata, Open Graph tags, and Google Fonts
├── src/
│   ├── App.tsx                 # Root layout and modal state
│   ├── main.tsx                # Application entry point
│   ├── index.css               # Theme tokens, typography, and global styles
│   ├── assets/images/          # Portfolio illustrations and visual assets
│   ├── components/
│   │   ├── garden/             # Atmosphere, cursor effects, logos, and reveal helpers
│   │   ├── layout/             # Navbar and Footer
│   │   ├── modals/             # ContactModal and ResumeModal
│   │   └── sections/           # Hero, About, Skills, Projects, Journey, Contact
│   ├── data/
│   │   └── portfolio.ts        # Central typed configuration for all portfolio content
│   └── utils/
│       ├── portfolio.ts        # Shared portfolio helpers and validation logic
│       └── portfolio.test.ts   # Unit tests
├── package.json
├── tsconfig.json
└── vite.config.ts              # Vite config (copies src/assets into dist/ on build)
```

## Getting Started

**Prerequisites:** Node.js (with `npm`)

1. **Clone the repository**
   ```bash
   git clone https://github.com/yamunareddythangasani7-ops/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app runs on `http://localhost:3000`.

> **Note:** No API keys are required to run this portfolio locally — it is a static client-side application. `.env.example` is only kept from the initial template in case future API integrations are added.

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

All editable portfolio content is centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts), including:

- Personal details, bio, and academic stats (`PROFILE`)
- Optional links such as `linkedinUrl` and `contactEmail`
- About highlight cards (`ABOUT_CARDS`)
- Technical skills and proficiency labels (`SKILLS`)
- Project entries and repository/live URLs (`PROJECTS`)
- Education and career milestones (`JOURNEY_MILESTONES`)

## Repository

- GitHub: [yamunareddythangasani7-ops/Portfolio](https://github.com/yamunareddythangasani7-ops/Portfolio)
- Profile: [github.com/yamunareddythangasani7-ops](https://github.com/yamunareddythangasani7-ops)
