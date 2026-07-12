# elevatenextgen.org

A professional, warm, and youthful website for **elevatenextgen.org** — a student-led
nonprofit founded by Saanya that helps young people find their voice through
public speaking, career readiness mentorship, and a girls' empowerment program
reaching students from the local community to India.

> **Every Young Voice Deserves to Be Heard.**

## Tech stack

This is a **static HTML website** — no build step required.

- Plain HTML pages, one per route
- [Tailwind CSS](https://tailwindcss.com/) via the Play CDN (configured in `assets/tailwind-config.js`)
- A small vanilla-JS file (`assets/site.js`) for shared navbar/footer and interactivity
- Google Fonts: **Playfair Display** (headlines) + **DM Sans** (body)

## Design system

| Token | Color | Use |
| --- | --- | --- |
| Periwinkle | soft blue | Primary brand color |
| Coral | muted coral | Accent / calls to action |
| Sage | muted green | Supporting sections |
| Gold | warm gold | Highlights |
| Cream | soft off-white | Page background |

The signature visual motif is a **soundwave / waveform** (a nod to elevating every voice),
used as an animated equalizer, section dividers, and faint background texture.
Colors, fonts, and shadows live in `assets/tailwind-config.js`; component styles
and animations live in `assets/styles.css`.

## Pages

- **Home** (`index.html`) — intro splash, hero, animated stats, program cards, founder quote, upcoming events, partner logos
- **About** (`about.html`) — Saanya's story, mission & vision, executive board, advisors, milestone timeline
- **Programs** (`programs.html`) — detailed section per program + a **locked curriculum preview** (gated by a short form)
- **Get Involved** (`get-involved.html`) — four ways to participate + executive board application form
- **Impact** (`impact.html`) — animated counters, student story cards, YouTube video gallery, photo gallery
- **Contact** (`contact.html`) — inquiry form (with type dropdown) + social links
- **404** (`404.html`) — friendly not-found page

The three programs are **Impactful Speakers** (public speaking, ages 9–12),
**The Professional Bridge** (career readiness for high schoolers), and
**Elevate India** (monthly Zoom sessions for girls in India).

## Getting started

No installation or build step is needed. Either:

- Open `index.html` directly in a browser, or
- Serve the folder locally for clean relative URLs:

```bash
python -m http.server 8000   # then visit http://localhost:8000
```

> An internet connection is required for the Tailwind CDN and Google Fonts.

## Continuing development on another machine

The project is hosted at <https://github.com/ankushc09/elevatenextgen> and deployed
via GitHub Pages at <https://ankushc09.github.io/elevatenextgen/>.

On a new computer (with git installed):

```bash
git clone https://github.com/ankushc09/elevatenextgen.git
cd elevatenextgen
```

Open `index.html` or run `python -m http.server 8000`. There is nothing to install.

Save and publish your changes (this also auto-updates the live site):

```bash
git add .
git commit -m "describe your change"
git push
```

You can also simply copy the whole project folder to the other machine and open
`index.html` — it runs as-is. Include the hidden `.git` folder if you want to keep
git history and be able to `git push`.

## Editing content

Page copy is written directly into each `.html` file. The shared navbar, footer,
social links, and organization details (name, email, location) live near the top
of `assets/site.js` and are injected into every page.

- **YouTube videos:** in `impact.html`, replace the placeholder `data-video` IDs
  (and the matching thumbnail `src`) with real student-speech video IDs.
- **Forms:** the curriculum-unlock, board-application, and contact forms are
  client-side only. Point them at an email service or backend
  (e.g. Formspree, a serverless function) when you're ready to collect real
  submissions — see the handlers in `assets/site.js`.

## Project structure

```
index.html, about.html, programs.html,
get-involved.html, impact.html, contact.html, 404.html
favicon.svg
assets/
  tailwind-config.js   # Tailwind theme: colors, fonts, shadows
  styles.css           # base styles, components, soundwave + reveal animations
  site.js              # navbar/footer injection + all interactivity
```
