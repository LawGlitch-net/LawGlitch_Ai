# update.md — Replace the LawGlitch website with the new Brass Aurora build at 

> **For the Antigravity agent.** You are working in the repo of the old site (currently deployed at `lawglitch.pages.dev`). Follow these phases in order. Commit at the end of every phase with the message given, and don't skip a phase's **Verify** step. If anything here conflicts with `docs/MASTER_PROMPT.md`, the master prompt wins on design and SEO, and this file wins on process.

## ⚠️ Owner feedback on the current build (read first; these override anything that conflicts)
The owner reviewed the new site and is **not happy** with these parts. Every item must be fixed, and each one is verified in Phase 7.

1. **The hero chat box has no animated prompt example.** The ChatGPT-style composer shows only a blinking caret. It must **visibly type out legal demo prompts, pause, delete and rotate to the next one**, starting the moment the page loads. → Phase 4.2
2. **The hero is too big.** The headline is oversized and crowds the nav, the composer and CTAs get pushed below the fold, and everything feels heavy. The headline, subline, composer, chips and CTAs **should all fit in the first viewport on a 1280×720 laptop**, with breathing room. → Phase 4.1a
3. **The background animation looks like "AI-generated slop", not premium design.** Generic glowing blobs, muddy brown gradients, random light streaks and diagonal lines read as cheap. The owner wants something **restrained, intentional and crafted**, like a high-end product site (think Linear, Vercel, Stripe-level restraint), but in brass on ink. → Phase 5 (Hero background, rewritten)
4. **The mobile version hasn't been verified at all.** Treat mobile as untested and broken until proven otherwise. → Phase 4.7 and Phase 7.3

---

**Paths**
- `NEW_SITE` = `D:\backup\projects\GlitchLabs-website\screenshot-made-exact-main` (the new design, exported from Lovable)
- `REPO` = this repository's root
- `LEGACY` = `REPO\legacy`

---

## Phase 0: Safety & discovery (no changes yet)
1. Make sure the git working tree is clean. Create and switch to a branch: `git checkout -b redesign/brass-aurora`.
2. Record the **current** deployment setup before touching anything: the Cloudflare Pages build command, the output directory, `wrangler.toml`, `_redirects`, `_headers`, `CNAME`, `functions/` (Pages Functions), `.env*` keys (names only, never print values), and any analytics or verification tags in `<head>`. Write these to `docs/MIGRATION_NOTES.md`.
3. Inspect `NEW_SITE`: detect its stack (Lovable exports are usually **Vite + React + TypeScript + Tailwind + shadcn/ui** using React Router, or TanStack Start). Note the package manager (bun/npm/pnpm), the build command and the output dir in `MIGRATION_NOTES.md`.
4. Make a list of assets in the old site that the new site needs (you'll port them in Phase 3): the **LawGlitch logo** (SVG/PNG), favicons/app icons, the **Alfie logo**, the **Alfie install animation component**, the **real Alfie download zip/link and version**, the **contact form component and its submission logic** (endpoint, Pages Function, email service), and analytics.

Commit: none (discovery only).

---

## Phase 1: Move the old site into `/legacy`
1. Create `legacy/`. Use `git mv` to move **everything** in the repo root into `legacy/` (to keep history), **except**:
   `.git/`, `.gitignore`, `.gitattributes`, `.github/` (copy workflows into legacy for reference, but keep the originals at the root for now), `docs/`, `update.md`, `README.md` (copy it to `legacy/README.md`), and `node_modules/` (delete it; don't move it).
2. Make `legacy/` **inert**, so it's kept as reference and never built, served or indexed:
   - Exclude it in the new site's `tsconfig*.json` (`"exclude": ["legacy"]`), the ESLint ignore list, Tailwind `content` globs, the Vite config (`server.fs.deny` / not in `publicDir`) and the Prettier ignore list.
   - Make sure nothing under `legacy/` ends up in the build output folder.
   - Add `legacy/README.md` with: "Archived previous site (lawglitch.pages.dev). Reference only. Not built or deployed."
3. **Verify:** `git status` shows renames (R), not deletions plus additions, wherever possible, and the root contains only the kept files.

Commit: `chore: archive previous site into /legacy`

---

## Phase 2: Install the new site as the base
1. Copy the **contents** of `NEW_SITE` into `REPO` root, **excluding** `node_modules/`, `.git/`, `dist/`, `build/`, `.lovable/` caches and any `.env` files containing secrets.
2. Remove anything tied only to Lovable's preview that isn't needed in production (for example the `lovable-tagger` dev plugin, which is fine in dev only, and any preview-only scripts). Keep the app code intact.
3. Install dependencies with the detected package manager. Run `dev` and `build`. Fix any build or type errors **without changing the design**.
4. Put the master prompt file in `docs/MASTER_PROMPT.md` (the owner will add it). Read it fully; it's the source of truth for design tokens, copy and SEO.
5. **Verify:** `build` passes with zero errors and zero TS errors, and the dev server renders the homepage.

Commit: `feat: new Brass Aurora site as base`

---

## Phase 3: Port what must survive from legacy
Bring these across from `legacy/` **without redesigning their logic**; only restyle them to Brass Aurora.

1. **Logo (currently missing; there's a placeholder scales icon in the header).**
   - Find the real LawGlitch logo in `legacy/` (search for `logo`, `brand`, `favicon`, `*.svg`, `icon`). Copy it to `src/assets/brand/` (SVG preferred) and `public/` for favicons.
   - Create a single `<Logo />` component (mark + "LawGlitch" wordmark) and use it in the header, footer, mobile menu, 404 page and OG images. Remove the placeholder scales icon everywhere.
   - Generate a complete favicon set: `favicon.ico`, `favicon.svg`, `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, plus `site.webmanifest` with `theme_color #0a0907` and `background_color #0a0907`.
   - If no usable logo exists in legacy, **stop and ask the owner** instead of inventing one.
2. **Contact form:** mount the legacy contact form component and its submission logic in `/contact` (in the `ContactFormSlot`). Keep the endpoint, Pages Function and validation behaviour exactly as they were. Restyle the inputs to glass (`--surface`, a `--border` hairline, a brass focus ring and a brass submit pill).
3. **Alfie install animation and download:** mount the legacy 5-step animation (Download → Explorer → Extract → Dev Mode → Load) in `AlfieInstallDemoSlot` on `/products`. Keep the **real** download URL and version (move them to `src/config/site.ts` → `alfie.downloadUrl` / `alfie.version`). **Recolour it to Brass Aurora with no blue anywhere:** primary button → brass pill; active step, progress bar and step badges → `--accent`; cyan badges → `--accent-soft` with brass text; navy panels → ink and glass.
4. **Deployment files:** bring over `_redirects`, `_headers`, `functions/`, `wrangler.toml` and the analytics/verification tags, updating them for the new routes.
5. **Verify:** the logo appears in the header and footer, the contact form submits exactly as it did before (test against the dev endpoint), the Alfie download link returns the zip, and a grep for `#2563eb|#3b82f6|blue-|sky-|cyan-` in the Alfie component returns nothing.

Commit: `feat: port logo, contact form, Alfie demo and deploy config from legacy`

---

## Phase 4: Fix what's visibly unfinished (seen in the current build)
1. **The header overlaps the hero headline.** The fixed nav is transparent, so the headline runs under the nav links.
   - Give the hero `padding-top` of at least nav height + 64px (use a `--nav-h` CSS variable).
   - The nav turns into glass after 8px of scroll: background `rgba(10,9,7,.6)`, `backdrop-filter: blur(16px) saturate(140%)`, a 1px bottom border in `--border`, with a 300ms transition.
   - Nav links: Inter 14px, `--muted`, hover `--text`, active page underlined with a 1px brass line. Make sure links never sit on top of the headline at any width from 360 to 1920px.
1a. **The hero is too big (owner feedback).** Scale everything down so it feels refined, not shouty:
   - Headline: `font-size: clamp(36px, 4.6vw, 64px)`, line-height 1.08, letter-spacing −0.025em, weight 400, and `max-width: 16ch` so it breaks into 2 lines on desktop. Keep the serif *secrets.* highlight the same size as the line.
   - Subline: 17–18px with 16px above it. Composer: max-width 680px, min-height 112px. Chips: 13px text, 34px tall. CTAs: 44px tall.
   - Vertical rhythm: nav → headline at least 96px; headline → subline 16px; subline → composer 40px; composer → chips 16px; chips → CTAs 32px.
   - **At 1280×720 and 1440×900, the entire hero (headline through CTAs) must be visible without scrolling.** Use `min-height: 100svh` with centred content, but never cut anything off.
2. **The prompt box has no animated prompt example (owner feedback).** The typewriter is empty (only a caret shows). Fix the typewriter so it types, pauses about 1.8s, deletes and moves to the next prompt from `src/config/prompts.ts`. The first prompt must start typing within 400ms of load, with no blank state.
   - Timing: type about 38ms per character with slight random jitter (±12ms) so it feels human; hold the full prompt 1.8s; delete at about 18ms per character; wait 350ms before the next prompt. Show a brass caret that blinks only while idle.
   - Rotate through at least 6 prompts and loop forever. Pause while the tab is hidden, and also while the composer is hovered.
   - Test it: record a 15s screen capture and confirm at least 3 prompts type and rotate. Under reduced motion, show the first prompt statically.
3. **A stray vertical hairline runs through the prompt box** (a grid or decoration line showing through the glass). Mask the background grid behind the composer, or raise the composer's z-index and backdrop blur so nothing crosses it.
4. **Placeholder text "Your next question, answered."** sits at the bottom left like a second input. Restyle it as a small muted hint, or remove it, so the box reads as one ChatGPT-style composer: paperclip at the left, typed prompt, round brass send button at the right.
5. **Chips:** use the real prompts (they open `https://saul.lawglitch.com/?q=…`). Keep the icons and give them a glass hover with a brass border.
6. Go through **every route** in the nav and footer. Any page that's empty, says "Coming soon", has lorem ipsum, or has a broken link gets finished in the Brass Aurora look with real copy from the master prompt. Pages to check: `/`, `/products`, `/saul`, `/integrations`, `/insights`, `/insights/:slug`, `/guides/:slug`, `/glossary`, `/trust`, `/contact`, `/about`, `/privacy`, `/terms`, and 404.
7. **Mobile pass (owner feedback: never verified).** Test at **360, 375, 393 and 430px** wide (iPhone SE, 13/14, 15 Pro Max, Android) and at **744/1133px** for tablets, in portrait and landscape:
   - Header: logo plus a hamburger, which opens a full-height glass sheet with large tap targets (≥ 44px) and focus trapped inside. Body scroll is locked while it's open.
   - Hero: headline `clamp(32px, 9vw, 44px)` on 2–3 lines with no orphan word; the composer is full width with 16px side gutters, and the typewriter text truncates with an ellipsis on one line (never wraps and jumps the layout height). Chips scroll horizontally in a single row with scroll-snap and edge fade masks. CTAs stack full width, primary first. Everything through the primary CTA fits in the first screen at 393×760.
   - Background on mobile: lighter version (no parallax, two haze layers at most, smaller blur radius) so it holds 60fps on mid-range Android. Check in Chrome DevTools at CPU 4× slowdown.
   - No horizontal scroll on any route (`document.documentElement.scrollWidth === innerWidth`). Use `100svh`/`100dvh` instead of `100vh` so iOS Safari's toolbar doesn't cut the hero. Account for safe-area insets (`env(safe-area-inset-*)`).
   - Alfie install animation and contact form: readable and usable at 360px (the animation scales down or switches to a stacked step list).
   - Inputs ≥ 16px so iOS doesn't zoom in on focus.
8. **Verify:** take screenshots of each route at 360, 393, 430, 744, 1133, 1280, 1440 and 1920px, with no overlaps, cut-off text or horizontal scroll. Save them to `docs/qa/` so the owner can review them.

Commit: `fix: header overlap, typewriter, composer polish, unfinished pages`

---

## Phase 5: Enhance animation and colour quality
**Goal:** minimal but clearly alive, premium and cinematic. No video, no images, no blue or purple.

### Colour audit
- Replace every hard-coded colour with tokens from `src/styles/tokens.css`. The only allowed values are:
  `--bg #0a0907`, `--text #f3eee6`, `--muted #a8a196`, `--accent #d4a55a`, `--accent-hover #f0b45e`, `--copper #8a4a1c` (background glows only), `--accent-text #0a0907`, `--surface rgba(255,240,215,.05)`, `--surface-strong rgba(255,240,215,.09)`, `--border rgba(255,230,190,.12)`, `--accent-soft rgba(212,165,90,.18)`.
- Map the shadcn variables (`--background`, `--foreground`, `--primary`, `--ring`, `--card`, `--muted`, `--border`, …) in `index.css` to these tokens, so every UI primitive inherits Brass Aurora.
- Grep for and remove pure `#000`, `#fff`, `blue`, `indigo`, `violet`, `purple`, `sky` and `cyan`, plus default shadcn slate/zinc greys.
- Brass is used sparingly: at most one or two brass moments per viewport. Text contrast is AA or better.
- Brass text gradient for serif highlight words: `linear-gradient(180deg, #f0b45e, #d4a55a 60%, #b8863e)` with `background-clip: text`.

### Hero background: rebuild it from scratch as one `<AuroraBackground />` component
**Owner feedback: the current background looks like AI-generated slop.** Delete the current one entirely; don't tweak it. Rules for the replacement:

**Banned (these make it look cheap or AI-made):** muddy brown or orange wash across the whole screen; multiple random glowing blobs; diagonal light streaks and swooshes; lens flares; bokeh and particles; stars; noisy gradients that band; anything that looks like a stock "AI" wallpaper; high-contrast glows behind the headline; motion that's fast, jittery or competes with the text.

**Target feel:** dark, quiet and precise, like light moving across brushed metal in a dark room. About 90% of the screen is clean ink. Motion is slow enough that you notice it after a second or two, but it's clearly alive. It's crafted, geometric and intentional.

Layers, from bottom to top (animate only `transform`/`opacity`):
1. **Ink:** `--bg #0a0907`, with a very subtle vertical vignette (centre about 4% lighter, edges back to `--bg`).
2. **One brass light source**, not several blobs: a single soft elliptical glow (about 900×520px), positioned **behind and slightly below the composer**, `radial-gradient(closest-side, rgba(212,165,90,.20), rgba(138,74,28,.08) 55%, transparent)`. It breathes in scale from 0.96 to 1.04 and in opacity from .7 to 1 over **12s**. Its peak opacity stays low, so it reads as light, not colour.
3. **Precision grid:** a 64px hairline grid at **2.5%** opacity, masked by an ellipse so it's only visible in a band around the hero centre and completely clear behind the composer and headline. Once every ~4s, a **single 1px brass light pulse** (a 120px gradient segment) travels along one grid line, over 3s with an ease-in-out curve, at 35% peak opacity, alternating horizontal and vertical. It's the signature detail: subtle, technical, legal-precise.
4. **Composer edge light:** a thin conic-gradient highlight orbits the composer's 1px border once every **8s**, with the brightest arc at 30% brass. Nothing else glows.
5. **Grain:** a static (not animated) SVG noise overlay at **3%** opacity to prevent banding and add a tactile finish.
6. **Pointer response** (desktop, `pointer:fine` only): the brass light source follows the cursor by at most **16px** with heavy easing (lerp 0.04). The grid stays fixed.

Quality bar:
- Look at it at full screen for 30 seconds. If any element draws your eye away from the headline and composer, tone it down.
- Compare it side by side with linear.app and vercel.com hero backgrounds: it should feel equally restrained.
- No gradient banding on an 8-bit display (grain fixes this). Check on both dark and bright laptop screens.
- Mobile: layers 1, 2, 4 and 5 only (no grid pulses or parallax), and it holds 60fps at CPU 4× slowdown.
- Reduced motion: show a still composition of layers 1, 2, 3 and 5.
- Before committing, record a 10s screen capture at 1440px and 393px and save it to `docs/qa/hero-bg.mp4` so the owner can approve it.

**Entrance sequence on load:** the background fades in (0 → 500ms), then the headline words rise 8px and fade in, staggered 50ms, then the subline, then the composer (fades from 0.98 scale) with the typewriter starting, then the chips and CTAs. Total under 1.2s, eased with `cubic-bezier(.22,1,.36,1)`.

Rules: pause on `document.hidden`, keep a steady 60fps, and use no animation library heavier than ~10 KB (CSS plus a tiny rAF loop is enough).

### Site-wide motion & polish
- Scroll reveals: opacity 0 → 1 with a 12px translate, 500ms, once per element (IntersectionObserver).
- Buttons: primary brass pill gets a 1px lift and the glow `0 8px 30px -8px rgba(240,180,94,.5)` on hover, and settles to 98% scale when pressed. Secondary glass pills get a brass border on hover.
- Cards: border gradient brightens and the surface moves to `--surface-strong` on hover over 250ms.
- Focus rings: 2px `--accent` with a 2px offset on every interactive element.

**Verify:** Lighthouse performance stays at 95+ after the animation work, CLS < 0.05, and the reduced-motion check passes.

Commit: `feat: premium aurora animation and colour token audit`

---

## Phase 6: SEO & domain (lawglitch.com)
1. **Domain:** set `SITE_URL = "https://lawglitch.com"` in config. Grep the whole repo (not `legacy/`) for `pages.dev` and replace every link, canonical, OG URL, sitemap entry and schema URL. The only allowed mention is the redirect rule.
2. **Prerendering (critical for a Vite/React SPA):** every route must ship real HTML with its own `<title>`, meta description, canonical, OG tags, JSON-LD and body content. That way crawlers don't depend on JS. Use `vite-react-ssg` or `vite-plugin-prerender`/`@prerenderer/rollup-plugin` for all static routes and every Insights/Guides/Glossary slug, and check the result in the built `dist/**/index.html` files. If the stack is TanStack Start, use its static prerender. **Don't move on until `curl` of each built page shows its content and meta in the raw HTML.**
3. Use per-route head tags (`react-helmet-async` or the framework's head API) through one `<SEO>` component: title template `%s | LawGlitch`, 140–160 character description, canonical, OG and Twitter tags, and `og:locale en_IN`.
4. **JSON-LD:** Organization plus WebSite with SearchAction on every page; SoftwareApplication for Saul (WebApplication) and Alfie (BrowserApplication, real `downloadUrl` and `softwareVersion`); BlogPosting, BreadcrumbList, FAQPage and DefinedTerm on content pages; ContactPage on `/contact`.
5. **Content engine:** Markdown files in `src/content/{insights,guides,glossary}/` with front-matter validated by Zod (title ≤ 60, description 140–160, primaryKeyword, cluster, date, updated, author, sources, faq). The build fails on invalid front-matter. Generate the routes from these files at build time.
6. Build-time generation of `sitemap.xml` (with `lastmod`), `robots.txt`, RSS at `/insights/rss.xml`, `/llms.txt`, and 1200×630 OG images per post in the brass look.
7. `public/_redirects`:
   ```
   https://lawglitch.pages.dev/*  https://lawglitch.com/:splat  301
   https://www.lawglitch.com/*    https://lawglitch.com/:splat  301
   /*                             /index.html                   200   # only if any route is not prerendered
   ```
   Also map any legacy URLs that change (from Phase 0 notes) to their new paths with 301s, so existing rankings carry over.
8. `public/_headers`: long cache for hashed assets (`/assets/*  Cache-Control: public, max-age=31536000, immutable`), short cache for HTML, and security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and a CSP that allows the fonts and saul.lawglitch.com links).
9. **Verify:** a grep for `pages.dev` outside `legacy/` and `_redirects` returns nothing. The built HTML for `/`, `/products`, `/contact` and one Insights post contains its title, description, canonical and JSON-LD. The Rich Results Test passes on a built article.

Commit: `feat: prerendered SEO, lawglitch.com domain, redirects`

---

## Phase 7: Final QA & handover
1. Run `lint`, `typecheck` and `build`, all clean.
2. Lighthouse (mobile and desktop) on `/`, `/products`, `/insights/<sample>` and `/contact`: **95+** on Performance, Accessibility, Best Practices and SEO.
3. **Mobile sign-off:** test on at least one real iPhone (Safari) and one real Android phone (Chrome), not only DevTools. Check the hero, menu, Insights article, contact form and Alfie page, and add the screenshots to `docs/qa/mobile/`.
4. **Owner-feedback checklist:** each item needs evidence in the PR.
   - [ ] The hero composer types and rotates prompts on load (GIF or video)
   - [ ] The whole hero fits in 1280×720 and 393×760 (screenshots)
   - [ ] The new background follows the rules above, with none of the banned elements (video at 1440 and 393)
   - [ ] Mobile has been checked on real devices at 360–430px (screenshots)
5. Keyboard-only pass through the nav, composer, chips, CTAs, contact form and Alfie download.
6. Check that no blue/purple remains, no placeholder logo remains, no "coming soon" or lorem remains, and that `legacy/` isn't in `dist/`.
7. Update `README.md` with: how to run, how to add a post (with the SEO checklist), where to edit prompts, links and Alfie version, how the contact form and Alfie demo are mounted, and Cloudflare Pages settings (build command, output dir `dist`, Node version, custom domain lawglitch.com, redirects).
8. Open a PR from `redesign/brass-aurora` to `main` with a summary of every phase and before/after screenshots.

Commit: `docs: README and migration notes`

---

## Don'ts
- Don't delete `legacy/`, and don't build or deploy from it.
- Don't change the contact form's submission logic or the Alfie download URL.
- Don't add video, stock photos or images to the hero.
- Don't keep any part of the old background animation. Rebuild it to the new rules.
- Don't mark the work done until the owner-feedback checklist has evidence for every item.
- Don't use blue, purple or any accent other than brass.
- Don't print or commit secrets from `.env` files.
- Don't push to `main` or deploy to production without the owner's go-ahead.
