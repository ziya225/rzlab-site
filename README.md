# RZ Lab – Agency Website

Modern React + Vite build of the **RZ Lab** agency site inspired by the original `agency-template`. It ships a production-ready marketing stack: Tailwind UI system, structured content, Netlify-ready forms, CI/CD, accessibility + SEO defaults, and documentation for future updates.

## Tech Highlights

- React 19 + Vite + TypeScript + TailwindCSS (custom tokens in `src/styles/tokens.ts`)
- Light/dark theme toggle w/ persistence & `prefers-reduced-motion` handling
- Structured content (`content/site-content.md` + `src/data/**`) driving all sections
- Filterable portfolio grid, testimonial slider, blog list + article template, and Netlify form with honeypot + serverless example
- SEO + social tags via `<SEO />`, JSON-LD (Organization + Breadcrumbs), sitemap & robots
- Tooling: ESLint + Prettier + Husky, Jest + React Testing Library, Lighthouse CI, GitHub Actions deploys to Netlify + Vercel

---

## Quick Start

```bash
npm install --legacy-peer-deps
npm run dev           # http://localhost:5173
npm run lint          # ESLint
npm run test          # Jest + RTL
npm run build         # Production build in /dist
npm run lighthouse    # Builds + runs LHCI, outputs docs/lighthouse-report.json
npm run format        # Prettier
npm run optimize:images # SVGO + imagemin over public/assets
```

Husky runs `npm run lint-staged` on every commit. Use the provided `.env.example` to define local secrets (`cp .env.example .env`).

---

## Project Structure

```
src/
  components/       # UI primitives + modules
  context/          # Theme provider
  data/             # Structured JSON/TS content
  hooks/            # Custom hooks (motion, etc.)
  layouts/          # Site shell
  pages/            # Router views
  styles/           # Tokens + Tailwind layers
content/site-content.md   # Single-source marketing copy
docs/lighthouse/          # Latest LHCI outputs
netlify/functions/        # Serverless form handler example
```

Key scripts live inside `package.json`. Tailwind configuration + fonts are centralized so swapping brand tokens is simple.

---

## Environment Variables (`.env.example`)

| Variable                                             | Purpose                                                                      |
| ---------------------------------------------------- | ---------------------------------------------------------------------------- |
| `VITE_ANALYTICS_ID`                                  | Optional GA4/Plausible id used by the analytics placeholder in `index.html`. |
| `NETLIFY_SITE_ID`, `NETLIFY_AUTH_TOKEN`              | Required for Netlify CLI deploys (CI + local).                               |
| `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` | Required for the Vercel preview action.                                      |

---

## Content & Data Editing

1. **Copy** – Update `content/site-content.md`. Each heading maps to a section; editors can update the markdown and keep it in version control.
2. **Structured data** – Services, case studies, blog posts, team members, etc. live in `src/data/*.ts`. Update these files (and images) to change the UI.
3. **Images** – Stored in `public/assets/`. Replace `logo-rzlab.svg` and `og-rzlab.png` with final assets (keep file names or update `siteConfig`).
4. **Design Tokens** – Colors, typography, spacing in `src/styles/tokens.ts` and `tailwind.config.js`.

`homeCopy`, `aboutCopy`, etc. in `src/data/pageCopy.ts` provide string literals used by components so everything stays centralized.

---

## Design Tokens & Theming

- **Colors**: defined under `colors.brand` in Tailwind config & `tokens.ts`. Update once, reused everywhere (`text-brand-dark`, `bg-brand-accent`, etc.).
- **Typography**: Inter + Playfair Display imported globally in `src/index.css`. Swap fonts in that file and `tailwind.config.js`.
- **Spacing/Radii**: `layout` tokens provide shared values for sections and components.
- **Dark mode**: Toggle stored in `localStorage`, uses `ThemeContext`. Extend the classnames if adding new components.

---

## Contact Form + Serverless Email

- `<ContactForm />` posts to Netlify Forms **and** calls `/.netlify/functions/contact-email`.
- Honeypot + "submit once every 5 minutes" messaging reduces spam.
- Customize the serverless example in `netlify/functions/contact-email.ts` to hit Resend/Mailgun/etc. Remember to add rate limiting if deploying at scale.

---

## Deployment

### Netlify

1. `netlify init` or set `NETLIFY_SITE_ID`/`NETLIFY_AUTH_TOKEN`.
2. Build command: `npm run build`; Publish directory: `dist`; Functions directory: `netlify/functions`.
3. Netlify Forms will automatically pick up the `contact` form.

### Vercel

1. Set `VERCEL_*` secrets in GitHub.
2. The workflow uses `amondnet/vercel-action` to create preview deployments after CI passes.

### GitHub Actions (`.github/workflows/ci.yml`)

- `quality` job → install, lint, test, build, lighthouse.
- `deploy` job → Netlify preview + Vercel preview. Secrets drive the actual deploys.

---

## Testing & Quality

- `npm run lint` – ESLint (flat config) with React hooks & refresh rules.
- `npm run test` – Jest + React Testing Library (sample test: `ServiceCard`).
- `npm run lighthouse` – Builds the site and runs LHCI via `lighthouserc.json`. Reports saved in `docs/lighthouse/` and summarized at `docs/lighthouse-report.json`.
- Husky pre-commit ensures staged files pass ESLint/Prettier before landing in git.

---

## CMS / Headless Integration

A starter integration guide lives in [`docs/cms.md`](docs/cms.md). It covers mapping Contentful/Sanity/Netlify CMS schemas to the existing `src/data` layer and offers tips on swapping to runtime fetching without rewriting components.

---

## Handoff Checklist

| Task                     | Where                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------ |
| Update colors/typography | `src/styles/tokens.ts`, `tailwind.config.js`, `src/index.css`                        |
| Replace logo + OG assets | `public/assets/logo-rzlab.svg`, `public/assets/og-rzlab.png`                         |
| Edit copy                | `content/site-content.md`                                                            |
| Edit structured data     | `src/data/*.ts`                                                                      |
| Add/remove sections      | `src/pages/**/*` + `src/components/modules`                                          |
| Configure analytics      | Set `VITE_ANALYTICS_ID` and drop provider snippet in `index.html`.                   |
| Deploy                   | `npm run build` locally or rely on GitHub Actions (requires Netlify/Vercel secrets). |

---

## Changelog (RZ Lab Redesign)

- **Feat:** scaffolded React + Vite + Tailwind project with multi-page router, sticky header, theme toggle, and fully responsive layout.
- **Content:** centralized copy in `content/site-content.md` and structured data files for services, case studies, blog posts, team, testimonials.
- **Pages:** Implemented hero, services, case studies (with filters), testimonials slider, team grid, blog list + article template, about, contact, case study detail.
- **SEO/A11y:** `<SEO />` component, sitemap, robots, JSON-LD schemas, accessible focus states, `prefers-reduced-motion` safe animations.
- **Forms:** Netlify-ready contact form, honeypot, rate-limit messaging, serverless email stub.
- **Tooling:** ESLint + Prettier, Husky + lint-staged, Jest + RTL test, Lighthouse CI config/output, GitHub Actions pipeline deploying to Netlify/Vercel, `.env.example`.

You're ready to continue iterating on `rzlab-redesign`. Refer to the CMS doc + comments in the codebase for deeper integrations. Happy shipping!
