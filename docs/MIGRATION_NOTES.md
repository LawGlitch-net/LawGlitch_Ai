# Migration Notes — LawGlitch Brass Aurora Redesign

## Legacy Deployment Setup
- **Hosting:** Cloudflare Pages (previously deployed manually)
- **Files present:** `_headers`, `_redirects`, `robots.txt`, `sitemap.xml`, `404.html`, `deploy.ts`
- **No `wrangler.toml`, `CNAME`, `functions/`, or `.env*` files** in the legacy root.
- **GitHub setup:** Moving to automated/scripted deployment where `source` branch holds the full source code and `main` branch holds only the static `dist/` output.

## New Site Stack (`screenshot-made-exact-main`)
- **Framework:** TanStack Start (`@tanstack/react-start` + `@tanstack/react-router`) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + shadcn/ui
- **Build tool:** Vite 8 + Nitro
- **Package manager:** `bun` (or `npm`)
- **Build command:** `bun run build` (`vite build`)
- **Output directory:** `dist` (or `.output/public` depending on Nitro/TanStack Start config — to be verified)

## Legacy Assets to Port (Phase 3)
- **LawGlitch Logo:** `legacy/assets/images/lawglitch-logo.png`
- **Favicons:** `legacy/favicon.ico`, `legacy/favicon.png`, `legacy/assets/images/favicon.png`
- **Alfie Logo:** `legacy/assets/images/alfie-logo.svg`, `legacy/assets/images/alfie-logo.png`
- **Alfie Install Animation & Download:** `legacy/assets/js/instruction-anim.js`, `legacy/assets/js/install-modal.js`, `legacy/latest.json`
- **Contact Form & Submission Logic:** `legacy/contact/contact.js`, `legacy/contact/supabase-config.js`, `legacy/contact/index.html`
- **Deployment Config:** `legacy/_headers`, `legacy/_redirects`
