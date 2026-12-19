# Epistaron

A Portuguese-language math learning interface, from fundamentals through high school. Built with React, TypeScript, Vite, Tailwind CSS, and Lucide React.

## Getting started

Requires **Node.js 24+** and npm.

```bash
npm ci
npm run dev
```

Open the URL shown by Vite, usually `http://localhost:5173`.

For production, run `npm run build`. Output is generated in `dist/`; use `npm run preview` to preview it locally.

## Checks

```bash
npm run check
npx playwright install chromium
npm test
```

`check` runs lint, formatting checks, type checking, and the production build. Install Chromium on first use or after updating Playwright. Tests use port `4173` and cover navigation, keyboard access, scrolling, responsive layouts, and accessibility.

To use an installed Chrome browser on Linux or macOS: `PLAYWRIGHT_CHANNEL=chrome npm test`.

GitHub Actions runs checks and tests on pushes and pull requests.

## Current scope

- Nine math modules with learning-stage filters.
- Expandable categories for explanations, formulas, exercises, and supporting materials.
- Responsive layout, keyboard navigation, and direct module URLs.

Learning content is still in preparation. This version provides the navigation structure, without a backend, authentication, or progress tracking.
