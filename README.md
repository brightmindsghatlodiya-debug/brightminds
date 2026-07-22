# Bright Minds AI Coding Classes Ahmedabad — Website Package

**Business:** Bright Minds AI Coding Classes Ahmedabad  
**Phone:** +91 8488057286  
**Address:** Manorath Complex, EL-04, Sattadhar Cross Rd, Shenbhai Nagar, Ahmedabad, Gujarat 380061  

## What’s included

| Deliverable | Location |
|-------------|----------|
| Live static website (premium UI) | Root HTML, `css/styles.css`, `js/main.js` |
| Full strategy & SEO blueprint (Steps 1–21) | `docs/MASTER-BLUEPRINT.md` |
| 100 blog ideas + calendar | `docs/BLOG-STRATEGY.md` |
| Per-page SEO meta & schema reference | `docs/SEO-META-SCHEMA.md` |
| Developer section specs | `docs/DEVELOPER-INSTRUCTIONS.md` |
| Sitemap / robots | `sitemap.xml`, `robots.txt` |

## Tech stack

- **HTML5** — semantic pages across the site  
- **CSS3** — custom theme in `css/styles.css` (Bootstrap variables aligned)  
- **Bootstrap 5.3** — grid, navbar, dropdown mega menu, carousel, accordion, forms  
- **jQuery 3.7** — layout partials, counters, scroll effects, form handling (`js/main.js`)

## Important: run a local server

Header/footer load via jQuery from `partials/`. Browsers block this on `file://`. From this folder:

```bash
npx serve .
```

Then open `http://localhost:3000` (or the URL shown).

## Quick start

1. Open `index.html` in a browser, or serve locally: `npx serve .` from this folder.  
2. Replace emoji hero placeholders and gallery cards with real photos (prompts in blueprint).  
3. Point domain `brightmindai.in` (or your domain) to hosting; upload all files.  
4. Connect forms to backend (Formspree, Google Sheets, or CRM) — forms currently redirect to `thank-you.html` for demo.  
5. Submit `sitemap.xml` in Google Search Console; optimize Google Business Profile using `docs/MASTER-BLUEPRINT.md` §15.

## Sitemap (pages)

- **Core:** index, about, courses, pricing, blog, faq, contact, enquiry, admission, callback, thank-you  
- **Trust:** testimonials, gallery, portfolio, case-studies, careers  
- **Legal:** privacy-policy, terms  
- **Courses:** 8 course detail pages under `courses/`  
- **Local SEO:** 8 location pages under `locations/`  
- **Landing:** `landing/ai-course-ahmedabad.html` (template for more PPC landers)

## Brand note

Google Maps listing uses **Bright Minds AI**; some legacy copy says **Bright Mind AI** — align all customer-facing text to **Bright Minds AI Coding Classes** during final QA.

## Recommended domain

`https://brightmindai.in/` (already referenced in canonicals — update if your live domain differs).

## Deploy on Vercel (via GitHub)

Repository: [brightmindsghatlodiya-debug/brightminds](https://github.com/brightmindsghatlodiya-debug/brightminds.git)

### 1. Install Git (one time)

Download and install [Git for Windows](https://git-scm.com/download/win), then open **Git Bash** or **PowerShell** in this folder.

### 2. Push the full website to GitHub

Do **not** commit only `README.md` — add the whole site:

```bash
cd "c:/Users/KICT/Downloads/Bright mind AI"
git init
git add .
git commit -m "first commit: Bright Minds website"
git branch -M main
git remote add origin https://github.com/brightmindsghatlodiya-debug/brightminds.git
git push -u origin main
```

If `remote origin already exists`, use:

```bash
git remote set-url origin https://github.com/brightmindsghatlodiya-debug/brightminds.git
git push -u origin main
```

Sign in to GitHub when prompted (browser or personal access token).

### 3. Connect Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. **Add New… → Project** → import **brightminds**.
3. Settings:
   - **Framework Preset:** Other
   - **Build Command:** leave empty
   - **Output Directory:** `.` (root)
   - **Install Command:** leave empty (optional)
4. Click **Deploy**.

`vercel.json` in the repo configures static hosting and caching. After deploy you get a URL like `https://brightminds-xxx.vercel.app`.

### 4. Custom domain (optional)

In Vercel: **Project → Settings → Domains** → add `brightmindai.in` (or your domain) and set DNS as Vercel instructs.

### Deploy without Git (CLI)

From this folder, with [Vercel CLI](https://vercel.com/docs/cli):

```bash
npx vercel login
npx vercel --prod
```

Or: `npm run deploy`
