# Project Rules: Silent Ledger OSINT

## Tech Stack Constraints
- Framework: Astro (Static Site Generation only). Do NOT use React, Next.js, or heavy client-side frameworks unless explicitly requested for an isolated chart component.
- Styling: Tailwind CSS only. Use `@tailwindcss/typography` for markdown rendering.
- Content: Use Astro Content Collections (`src/content/posts/*.md`).
- Backend/Data: Serverless. Read static JSON files from `/public/data/`. Data updates are handled externally by `/scripts/fetch_data.py` via GitHub Actions.

## UI/UX & Aesthetic Rules
- Theme: Strict Dark Mode ("Editorial Intelligence Dossier").
- Colors:
  - Background: `#0F1115` (Matte Charcoal)
  - Card/Surface: `#161920` with subtle border `#262A34`
  - Primary Text: `#E2E8F0` (Off-White)
  - Muted Text: `#94A3B8`
  - Accent/Data Highlight: `#D97706` (Muted Amber)
- Typography:
  - Body/Articles: Serif (`Merriweather` or `Lora`), max reading width `680px`, single-column centered.
  - UI/Data/Timestamps: Monospace (`JetBrains Mono`).
- Prohibited Elements: NO pop-ups, NO newsletter modals, NO comment sections, NO social media share buttons, NO personal author photos/names.

## Coding Standards
- Keep components modular, minimal, and clean.
- Always maintain strict TypeScript/frontmatter schemas for Markdown posts.
