# RemoteRecruit - Features Page

A pixel-faithful recreation of the RemoteRecruit Features page based on the provided Figma design, built with modern frontend best practices.

## Live Demo

Deploy to Vercel with one click: [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## Project Setup

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd remote-recruit

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel --prod
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir dist
```

## Framework & Libraries

| Technology | Version | Purpose |
|---|---|---|
| **React** | 18 | UI framework (component-based architecture) |
| **Vite** | 8 | Build tool & dev server |
| **Tailwind CSS** | 4 | Utility-first CSS (via `@tailwindcss/vite` plugin) |
| **AOS** | 2.3 | Animate on Scroll — fade-in, slide-up reveals |
| **Lucide React** | latest | Icon library |

## Architecture

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky nav with mobile menu
│   ├── Hero.jsx            # Full-height hero with gradient + stats
│   ├── GlobalReach.jsx     # Split layout — text + app mockup UI
│   ├── Features.jsx        # 6-card feature grid
│   ├── HowItWorks.jsx      # 4-step process with wave dividers
│   ├── Testimonials.jsx    # 3 testimonial cards + company trust bar
│   ├── CommonQuestions.jsx # Accordion FAQ (8 questions)
│   ├── CTA.jsx             # Dual call-to-action (Candidate / Employer)
│   ├── Footer.jsx          # 5-column footer with social links
│   └── ScrollToTop.jsx     # Floating scroll-to-top button
├── App.jsx                 # Root component — AOS init + page assembly
├── main.jsx                # React DOM entry point
└── index.css               # Tailwind import + custom theme tokens
```

## Features Implemented

- **Fully responsive** — mobile, tablet, and desktop breakpoints
- **Smooth scroll animations** — AOS fade-in / slide-up on every section
- **Hover transitions** — buttons, cards, nav links all have smooth states
- **Sticky navbar** — transitions from transparent to solid on scroll
- **Mobile hamburger menu** — animated open/close with overlay
- **Accordion FAQ** — 8 questions, smooth max-height animation
- **Scroll-to-top button** — appears after 400px of scroll
- **App mockup UI** — custom SVG-free mock job board rendered in JSX
- **Wave dividers** — inline SVG waves between sections for visual continuity

## Design Decisions

- **Color palette** matched from Figma: `#0f2060` (dark navy), `#1a3a8f` (brand blue), `#06b6d4` (cyan accent)
- **Typography** uses Inter (Google Fonts) — same as Figma design
- **Tailwind CSS v4** configured with `@tailwindcss/vite` plugin (no `tailwind.config.js` needed)
- **AOS** initialized once in `App.jsx` with `once: true` for performance

## Known Issues / Limitations

- Figma design requires view-only access; the job board mockup UI is a JSX re-implementation, not image-based (better for performance and accessibility)
- AOS animations fire once (`once: true`) — revisiting sections won't replay animations (intentional for performance)
- The "Global Reach" floating badge positions may shift slightly on very small screens (<320px)
- No backend/API — all data is static mock content as per requirements
