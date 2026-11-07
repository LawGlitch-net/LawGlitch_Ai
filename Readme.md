# LawGlitch — Alfie Browser Extension Official Website & Legal Hub

Official website and comprehensive legal compliance hub for **Alfie**—the flagship local-first browser automation assistant developed by **LawGlitch** (under the sole proprietorship of **Sandipan Dutta**).

Built according to the [`website_brief_product_legal.md`](website_brief_product_legal.md) specification and verified against the [`Alfie`](../Alfie/README.MD) extension codebase.

---

## 1. Quick Start: How to Preview the Website Locally

You can run and preview the site using any of the following methods:

### Method A: Using `npm start` (Recommended)

Run directly from the `GlitchLabs-website` folder:

```powershell
npm start
```
This runs `npx -y serve -l 3000` via `package.json` and opens your site on:
👉 **`http://localhost:3000`**

### Method B: Using VS Code "Live Server" Extension

> **Why was CSS missing previously in Live Server?**  
> If VS Code is opened on the parent folder (`d:\backup\projects\Alfie Ai\`), Live Server serves from the parent root (`http://127.0.0.1:5500/GlitchLabs-website/index.html`). Absolute paths like `/assets/css/styles.css` looked for assets in the parent folder and returned 404.  
> **Fixed:** All asset links (`styles.css`, images, Three.js, scripts) have been converted to **relative paths (`./assets/...` and `../assets/...`)**. Now, Live Server will load all CSS, images, and 3D scenes properly regardless of which folder is opened in VS Code!

To use Live Server:
1. Right-click [`index.html`](index.html) in VS Code.
2. Select **Open with Live Server**.

### Method C: Using Python 3

```powershell
python -m http.server 8000
```
Then visit **`http://localhost:8000`**.

---

## 2. Browser Store Install Links (Chrome &middot; Firefox &middot; Edge)

Per user request, manual ZIP file downloads have been replaced with dedicated, official **Browser Store Install Badges** for:

- **Google Chrome:** Links to `[CHROME WEB STORE URL]`
- **Mozilla Firefox:** Links to `[FIREFOX ADDONS URL]`
- **Microsoft Edge:** Links to `[EDGE ADDONS URL]`

You can edit these link placeholders directly in [`index.html`](index.html#browsers) whenever your extension listings go live.

---

## 3. Brand & Legal Structure

- **Trade Name:** **LawGlitch**
- **Sole Proprietor / Legal Name:** **Sandipan Dutta**
- **Company Logo:** LawGlitch Balance Scale Logo (`assets/images/lawglitch-logo.svg`)
- **Product:** **Alfie** (First Product by LawGlitch)
- **Legal Entity:** Governed and operated by **Sandipan Dutta** (trading as LawGlitch), documented across [`legal/index.html`](legal/index.html) and [`CONTENT_TO_CONFIRM.md`](CONTENT_TO_CONFIRM.md).

---

## 4. Cloudflare Pages Deployment Instructions

When ready to publish to Cloudflare Pages:

1. Push this repository to GitHub:
   ```powershell
   git init
   git add .
   git commit -m "feat: complete LawGlitch Alfie website with store badges"
   git branch -M main
   git remote add origin https://github.com/YOUR_ORG/YOUR_REPO.git
   git push -u origin main
   ```
2. In Cloudflare Dashboard &rarr; **Workers & Pages** &rarr; **Create application** &rarr; **Pages** &rarr; **Connect to Git**.
3. Select repository, keep build command blank (or `exit 0`), and set build output directory to `.`.
4. Add your production domain in **Custom domains**.
