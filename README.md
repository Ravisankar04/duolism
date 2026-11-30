<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/bc69434e-312b-4aaa-a481-4cca0f68cb29

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

---

## Architecture & Custom Pages

### Files Added & Modified
- [provide/index.html](file:///d:/duolism/provide/index.html) and [provide.html](file:///d:/duolism/provide.html): "What We Provide" page with animated category filters, 20-system card grid with corner brackets, hover wine borders, sliding numerals, and background low-poly floating diamonds.
- [src/data/systems.js](file:///d:/duolism/src/data/systems.js): Single data source containing all 20 systems across the 4 categories (*Leads & Sales*, *Customers*, *Operations*, *Marketing*).
- [contact/index.html](file:///d:/duolism/contact/index.html) and [contact.html](file:///d:/duolism/contact.html): Minimal luxury split contact page with floating underline inputs, animated corner-bracket submit button, wine spotlight cursor tracking, click-to-copy email, WhatsApp/calendar links, hairline social icons, and live local business clock.
- [index.html](file:///d:/duolism/index.html): Primary homepage updated to feature exactly two nav links ("What We Provide" and "Contact"), MENU overlay, and unified footer.
- [vite.config.ts](file:///d:/duolism/vite.config.ts): Multi-page dev middleware and Rollup inputs for `/provide` and `/contact`.
- [public/sitemap.xml](file:///d:/duolism/public/sitemap.xml): Updated sitemap with `/provide` and `/contact`.
- [dist.zip](file:///d:/duolism/dist.zip): Updated distribution package.

### Content Editing Quick Reference
1. **The 20 Systems**: Edit titles, descriptions, and categories in [src/data/systems.js](file:///d:/duolism/src/data/systems.js).
2. **Contact Details & Business Hours**: Edit `CONTACT_CONFIG` near the bottom of [contact/index.html](file:///d:/duolism/contact/index.html) (email, WhatsApp, calendar booking URL, social URLs, and timezone). If any value is left as a placeholder (e.g. `[EMAIL]`), that row is automatically hidden.
3. **Navigation Links**: Located in `<nav class="nav-menu">` in [index.html](file:///d:/duolism/index.html), [provide/index.html](file:///d:/duolism/provide/index.html), and [contact/index.html](file:///d:/duolism/contact/index.html).

### External Libraries Added (Pinned CDNs)
- **Three.js** `v0.160.0`: `https://unpkg.com/three@0.160.0/build/three.module.js`
- **GSAP** `v3.12.5`: `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js`
- **GSAP ScrollTrigger** `v3.12.5`: `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js`
- **Google Fonts**: Cormorant Garamond, Inter, IBM Plex Mono

### How to Edit Walkthrough Chapter Text
All chapter text in [how-it-works/index.html](file:///d:/duolism/how-it-works/index.html) is standard semantic HTML outside the canvas:
1. Locate `.chapter-stage` inside `how-it-works/index.html`.
2. Each chapter is an `<article id="card-chN" class="chapter-card">`:
   - **Chapter Chip / Category**: edit `<span class="card-chip">CATEGORY</span>`
   - **Headline**: edit `<h1 class="card-title">...</h1>` or `<h2 class="card-title">...</h2>`
   - **Body Copy**: edit `<p class="card-body">...</p>`
3. For the static non-WebGL / reduced-motion fallback, update the corresponding `<article class="fallback-card">` in the `.fallback-content` section.

### Responsiveness & Fallbacks
- **375px (Mobile)**: Fluid stacked typography, bottom horizontal touch rail, and touch-optimized buttons.
- **768px (Tablet)**: Adaptive card container, compact navigation, and responsive multi-column form collapse.
- **1440px (Desktop)**: Full-bleed viewport with smooth pointer parallax, 60fps glass transmission materials, and magnetic hover transitions.
- **Reduced Motion / No-WebGL**: Automatically detected via `prefers-reduced-motion: reduce` and WebGL context test, falling back to an elegant editorial stacked guide.
