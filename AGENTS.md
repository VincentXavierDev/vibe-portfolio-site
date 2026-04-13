# AGENTS.md — Portfolio site context

This file orients human contributors and AI coding agents to this repository: what it is, how it is structured, and how to change it safely.

## Project purpose

- **Audience education:** Present **Pete McPherson** — background, work, and projects — with clear, scannable content.
- **Primary conversion:** Encourage **weekly newsletter** signups via a visible, on-brand email capture (currently frontend-only; no backend).

All user-facing copy shipped in-repo is intentionally **placeholder** until the owner replaces it.

## Tech stack

| Layer | Choice | Notes |
|--------|--------|--------|
| Framework | **Astro** (~5.x) | Static site generation; minimal client JavaScript by default. |
| Styling | **Tailwind CSS** (~3.x) via `@astrojs/tailwind` | Utilities; design tokens extended in `tailwind.config.mjs`. |
| Language | **TypeScript** (strict Astro tsconfig) | `.astro` frontmatter and `env.d.ts` for Astro types. |
| Sitemap | `@astrojs/sitemap` | Emits `sitemap-index.xml` into `dist/` on build. Requires correct `site` in config. |

**Scripts** (see `package.json`):

- `npm run dev` — local dev server (default [http://localhost:4321](http://localhost:4321)).
- `npm run build` — production build to `dist/`.
- `npm run preview` — serve `dist/` locally.

**Hosting target:** [Cloudflare Pages](https://pages.cloudflare.com/) (free tier). Build command: `npm run build`. Output directory: `dist`. Human-oriented steps also live in `README.md`.

## Repository layout

```text
portfolio-site/
├── AGENTS.md                 ← This file
├── README.md                 ← Setup, build, deploy quick reference
├── astro.config.mjs          ← `site` URL, integrations (Tailwind, sitemap)
├── tailwind.config.mjs       ← `accent` color, fonts, `max-w-content`
├── tsconfig.json
├── package.json
├── public/
│   ├── favicon.svg           ← Placeholder favicon
│   ├── placeholder-image.svg ← Home page placeholder asset
│   └── robots.txt            ← Must keep `Sitemap:` in sync with production URL
└── src/
    ├── env.d.ts    ├── styles/
    │   └── globals.css       ← `@tailwind` layers + base `body` styles
    ├── layouts/
    │   └── Layout.astro      ← HTML shell, Fontshare link, meta, canonical, OG tags
    ├── components/
    │   ├── Header.astro      ← Brand + nav; highlights current route
    │   ├── Footer.astro      ← Copyright with dynamic year
    │   ├── NewsletterForm.astro
    │   └── ProjectCard.astro
    └── pages/
        ├── index.astro       ← /
        ├── about.astro       ← /about
        └── projects.astro    ← /projects
```

**Ignored / generated:** `node_modules/`, `dist/`, `.astro/` (local Astro cache). Do not commit build output.

## Routes and pages

| URL | File | Role |
|-----|------|------|
| `/` | `src/pages/index.astro` | Hero, primary newsletter CTA, intro, link to projects, placeholder image. |
| `/about` | `src/pages/about.astro` | Long-form placeholder story; newsletter near bottom. |
| `/projects` | `src/pages/projects.astro` | Grid of `ProjectCard`; newsletter at bottom. Project data is inline array in this file. |

Add new top-level routes by adding new files under `src/pages/` (Astro file-based routing).

## Design system

**Aesthetic:** Clean, minimal, **bold**, generous whitespace. No decorative clutter.

**Colors (strict palette):**

- Background / surfaces: **white** `#ffffff`
- Text and borders: **black** `#000000`
- Accent (“violent red”) for CTAs, key links, active nav: **`#E10600`** — exposed in Tailwind as `accent` (e.g. `text-accent`, `bg-accent`, `border-accent`, `outline-accent`). Use sparingly so it stays impactful.

**Typography:**

- Loaded in `Layout.astro` from Fontshare:

  `https://api.fontshare.com/v2/css?f[]=switzer@400&f[]=khand@700&display=swap`

- **Body:** `font-sans` → Switzer
- **Headings / loud UI:** `font-display` → Khand (700), typically **uppercase** for headings

**Layout:**

- Main content width: `max-w-content` (960px), centered with horizontal padding (`px-6` / `md:px-8`).
- Mobile-first responsive utilities throughout.

## Components (contracts)

### `Layout.astro`

- **Props:** `title: string`, `description: string`
- Imports `globals.css`, sets `<html lang="en">`, favicon, canonical URL (from `Astro.site` + path), basic Open Graph tags, Fontshare stylesheet.
- Wrap page with `<slot />` for body content.

### `Header.astro`

- No props; uses `Astro.url.pathname` for active link state.
- Nav links: `/`, `/about`, `/projects`. Active link: accent underline + `aria-current="page"`.

### `Footer.astro`

- No props. Renders `© {new Date().getFullYear()} Pete McPherson`.

### `NewsletterForm.astro`

- **Optional props:** `id` (default `"newsletter"`), `heading`, `description`
- Renders a **placeholder** `<form>`: **no `action` or `method`** yet — submit does not post anywhere until the owner wires an ESP or form backend.
- Accessible: visible heading, `aria-labelledby`, `sr-only` label on email input, `required` + `type="email"`.

### `ProjectCard.astro`

- **Props:** `title`, `description`, optional `href` (default `"#"`)
- Bordered card + accent-styled outbound link text.

When extending components, match existing naming, Tailwind patterns, and accessibility (focus rings using `focus-visible:outline-*`).

## SEO and crawling

- Each page passes unique `title` and `description` to `Layout.astro`.
- **Sitemap:** `@astrojs/sitemap` writes to `dist/` on `npm run build`. **`astro.config.mjs` → `site` must be the production origin** (e.g. `https://project.pages.dev` or custom domain) or URLs will be wrong.
- **`public/robots.txt`:** Contains a `Sitemap:` line; **update it** to the same origin as `site` + `/sitemap-index.xml` before or after first deploy.

## Placeholder content convention

- Search the codebase for **`PLACEHOLDER`** (and obvious placeholder strings in `projects.astro` data) to find text and assets to replace.
- Do **not** invent biographical facts; replace with owner-provided copy only.
- Home hero image: replace `/placeholder-image.svg` (and `alt` text) when a real asset exists in `public/` or a CDN.

## Newsletter integration (future)

- Edit `NewsletterForm.astro`: set `action`, `method`, hidden fields, or swap to an iframe/embed per the email provider’s docs.
- No server-side code in this repo; keep static unless the owner explicitly adds serverless/edge handlers.

## Performance and JS expectations

- Prefer **no client-side frameworks** unless a feature truly needs hydration (Astro islands). This site should remain mostly static HTML + CSS.
- Use lazy loading for non-critical images where appropriate (`loading="lazy"` on the home placeholder image).

## Deployment checklist (agents & humans)

1. Set `site` in `astro.config.mjs` to the live HTTPS origin.
2. Align `public/robots.txt` `Sitemap:` URL with that origin.
3. Cloudflare Pages: build `npm run build`, output `dist`.
4. Replace placeholder copy and favicon/asset paths as needed.

## Related documentation

- End-user / deploy steps: **`README.md`**
- Astro: [https://docs.astro.build/](https://docs.astro.build/)
- Cloudflare Pages + Astro: [https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)

When in doubt, **preserve the black / white / single red accent system**, **keep layouts spacious**, and **avoid unrelated refactors** beyond the task at hand.
