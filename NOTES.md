# Project notes — elevatenextgen.org

A running summary of what this project is, how it's built, and how it's deployed.
Keep this updated so anyone (or any future AI session, on any machine) can pick up
where we left off.

## What this is

A **static HTML website** for elevatenextgen.org, a student-led nonprofit. It was
originally a React + Vite + Tailwind v4 + Framer Motion single-page app and was
**converted to plain static HTML** so it runs with no build step.

- Live site: <https://ankushc09.github.io/elevatenextgen/>
- Repo: <https://github.com/ankushc09/elevatenextgen>
- Hosting: **GitHub Pages**, served from the `main` branch root (`/`).

## How it's structured

```
index.html          Home (intro splash, hero, stats, programs, quote, events, partners)
about.html          Story, mission/vision, board, advisors, milestone timeline
programs.html       3 program sections + locked-curriculum gates
get-involved.html   4 ways to help + executive board application form
impact.html         Counters, student stories, YouTube video gallery, photo gallery
contact.html        Contact form + side info / socials
404.html            Friendly not-found page (auto-used by GitHub Pages)
favicon.svg
assets/
  tailwind-config.js  Tailwind Play CDN theme (colors, fonts, shadows)
  styles.css          Base styles, component classes, soundwave + reveal + intro animations
  site.js             Injects shared navbar/footer; all interactivity
```

## Key implementation decisions

- **Tailwind via Play CDN** (`<script src="https://cdn.tailwindcss.com">` +
  `assets/tailwind-config.js`) so the original utility classes render identically
  with no build. Requires internet (also for Google Fonts).
- **Navbar + footer are injected by `assets/site.js`** into `<div id="site-header">`
  and `<div id="site-footer">` on every page (avoids duplicating markup). Org info,
  nav items, and social links are defined near the top of `site.js`.
- **Component classes** (`.btn`, `.btn-primary`, `.card`, `.field-input`, `.eyebrow`,
  `.container-page`) are plain CSS in `styles.css` (the original used Tailwind v4
  `@apply`, which the CDN doesn't support the same way).
- **Soundwave motif**: `<span class="wave" data-bars="N">` is filled with animated
  bars by `site.js`; height/color come from utility classes on the span.
- **Interactivity in `site.js`**: scroll reveal (`.reveal` + IntersectionObserver),
  count-up stats (`[data-counter]`), one-time intro splash (`#eng-intro`, sessionStorage),
  click-to-play videos (`[data-video]`), locked curriculum (`[data-locked]`),
  success-state forms (`[data-success-form]`), mobile menu, sticky-navbar scroll state.
- All links are **relative** so the site works under the `/elevatenextgen/` subpath.

## Common tasks

- **Edit copy**: directly in the relevant `.html` file.
- **Edit nav/footer/org info/socials**: top of `assets/site.js`.
- **Real YouTube videos**: in `impact.html`, swap `data-video` IDs and the matching
  thumbnail `src`.
- **Make forms real**: forms are client-side only; wire them to Formspree / a
  serverless function in `assets/site.js` (`setupForms`, `setupLockedCurriculum`).

## Deploy / update workflow

Push to `main` and GitHub Pages rebuilds automatically:

```bash
git add .
git commit -m "describe your change"
git push
```

## Continuing on another machine

`git clone https://github.com/ankushc09/elevatenextgen.git`, then open `index.html`
or run `python -m http.server 8000`. Nothing to install. NOTE: the Cursor chat
history does **not** transfer between machines — this file and `AGENTS.md` are how
context is carried forward.

## Possible next steps / TODO

- Replace placeholder YouTube video IDs with real student speeches.
- Connect the contact, board-application, and curriculum-unlock forms to a backend.
- (Optional) custom domain (e.g. elevatenextgen.org) via GitHub Pages settings.
- (Optional) self-host Tailwind/fonts if offline support is needed.
