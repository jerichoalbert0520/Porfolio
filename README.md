# Student Web Portfolio

A clean, zero-dependency personal portfolio built for university students applying to internships, research positions, and entry-level roles.

## Features
- **Single-file customization**: Update your name, university, GPA, coursework, projects, experience, and links in `portfolio-data.js` — no build step needed.
- **Interactive Project Case Studies**: Filter projects by category and inspect problem/approach summaries, metrics, and links in a modal.
- **Education & Coursework Explorer**: Clickable course chips showing key takeaways and lab highlights alongside honors and campus activities.
- **Built-in Printable 1-Page Resume**: Auto-generated directly from `portfolio-data.js` with dedicated print styles (`Print / Save PDF`).
- **Light & Dark Themes**: Saved automatically in `localStorage` with system preference support.
- **Works anywhere**: Open `index.html` directly or deploy to GitHub Pages, Cloudflare Pages, Vercel, or Netlify.

## Quick Customization
1. Open `portfolio-data.js` and replace the sample details (`profile`, `projects`, `education`, `experience`, `skills`, `awards`) with your own.
2. Replace images inside `assets/` if you'd like to showcase your own project screenshots.
3. Open `index.html` in any browser to preview your updates.

## File Structure
- `index.html` — Semantic page layout and modal containers
- `styles.css` — Modern editorial styling, dark theme, responsive breakpoints, and `@media print` resume styles
- `portfolio-data.js` — All student profile, academic, project, and experience data
- `app.js` — Rendering, filtering, modals, coursework selector, theme toggle, and clipboard helpers
- `assets/` — Project cover illustrations
