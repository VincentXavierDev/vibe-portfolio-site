# Pete McPherson — Portfolio (Astro)

Minimal static portfolio: Home, About, Projects. **All visible copy is placeholder** — search for `PLACEHOLDER` in `src/` to replace content.

## Stack

- [Astro](https://astro.build/) (static output, minimal JS)
- [Tailwind CSS](https://tailwindcss.com/)
- [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Build

```bash
npm run build
```

Output is in `dist/`. Preview locally:

```bash
npm run preview
```

## Deploy to Cloudflare Pages

1. Push this repo to GitHub (or GitLab).
2. In [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repo and branch.
4. **Build settings:**
   - **Framework preset:** Astro (or None)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. **Environment variables:** none required for this static build.
6. Deploy. Cloudflare will assign a `*.pages.dev` URL.

### Site URL for sitemap and robots

In `astro.config.mjs`, set `site` to your real URL (custom domain or `https://<project>.pages.dev`). The sitemap and canonical URLs use this value.

Update `public/robots.txt` **Sitemap:** line to match the same base URL (replace `https://your-domain.pages.dev`).

### Optional: `wrangler.toml`

Cloudflare Pages usually does not require a `wrangler.toml` for a static Astro site when you connect Git in the dashboard. If you use Wrangler CLI, follow [Cloudflare’s Astro guide](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/).

## Newsletter form

`NewsletterForm.astro` is a styled `<form>` with no `action` yet. When you’re ready, add your provider’s endpoint or a form backend (e.g. Basin, FormSubmit) and set `method` / `action` as required.

## License

Private / personal use — adjust as needed.
