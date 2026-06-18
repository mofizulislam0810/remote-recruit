# RemoteRecruit — Features Page

A responsive recreation of the RemoteRecruit features landing page.

## Setup

**Prerequisites:** Node.js 18+ and npm 9+

```bash
npm install      # install dependencies
npm run dev      # start dev server at http://localhost:5173
npm run build    # production build to /dist
npm run preview  # preview the production build
```

## Framework & Libraries

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19 | Component-based UI |
| **Vite** | 8 | Build tool & dev server |
| **Tailwind CSS** | 4 | Styling (via `@tailwindcss/vite`, no config file) |
| **AOS** | 2.3 | Scroll-reveal animations |
| **Lucide React** | 1.x | Icons |

## Known Issues / Limitations

- **Static only** — no backend or API; all content is mock data.
- **Animations play once** — AOS is initialized with `once: true`, so reveals don't replay when scrolling back.
- **Decorative mockups** — the job-board / app previews are rebuilt in JSX rather than images; layout can shift slightly on very small screens (<320px).
- **Build runs `tsc`** — `npm run build` type-checks before bundling; the components are `.jsx`, so a `tsconfig` is required for the build step to pass.
