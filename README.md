# HaeS Institute — Website Redesign

A multi-page React site for HaeS (Hanna Advanced Education Solutions), built with
Vite + React Router. Each page has its own URL, with animated page transitions
and scroll-reveal effects throughout.

## Structure

```
haes-institute-website/
├── index.html              # HTML entry point (loads fonts)
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx             # App bootstrap + router
│   ├── App.jsx               # Route table, header/footer shell, page transitions
│   ├── styles.css            # All design tokens + component styles
│   ├── components/
│   │   ├── Header.jsx        # Sticky nav + full-screen overlay menu
│   │   ├── Footer.jsx        # Contact details + quick links
│   │   ├── Meridian.jsx      # Recurring globe/meridian line motif
│   │   ├── Reveal.jsx        # Scroll-triggered reveal animation
│   │   └── Bits.jsx          # Shared small UI pieces (PageHead, Badge, QuoteBlock)
│   ├── data/
│   │   └── content.js        # All site copy in one place — edit this first
│   └── pages/
│       ├── Home.jsx
│       ├── About.jsx
│       ├── Positioning.jsx
│       ├── Vision.jsx
│       ├── Mission.jsx
│       ├── Value.jsx
│       ├── Services.jsx
│       ├── Methodology.jsx
│       ├── Team.jsx
│       ├── Board.jsx
│       ├── Careers.jsx
│       └── NotFound.jsx
└── public/                   # Static assets (add images here)
```

## Getting started

```bash
npm install
npm run dev       # local dev server, usually http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

## Content

Most page copy lives in `src/data/content.js` — nav labels, core service
descriptions, values, methodology steps, team roles, board focus areas, and
contact details. Longer page-specific paragraphs live directly inside each
file in `src/pages/`.

**Some content on the newer pages (Vision, Value, Team, Board, Careers) is
placeholder copy** written to match the site's tone, since it wasn't part of
the original homepage content. Replace it with the real text before
publishing — those are the first things worth swapping out.

## Routes

| Page                      | Path                        |
|---------------------------|------------------------------|
| Home                       | `/`                          |
| About Us                   | `/about-us`                  |
| Our Positioning             | `/our-positioning`           |
| Our Vision                  | `/our-vision`                |
| Our Mission                 | `/our-mission`                |
| Our Value                   | `/our-value`                  |
| Our Premium Services        | `/our-premium-services`      |
| Our Methodology             | `/our-methodology`            |
| Our Team Management         | `/our-team-management`        |
| Executive Advisory Board    | `/executive-advisory-board`  |
| Karriere bei HaeS           | `/karriere-bei-haes`          |

## Deploying

This is a static single-page app after build (`npm run build` → `dist/`).
It can be deployed to Netlify, Vercel, GitHub Pages, or any static host —
just make sure the host redirects unknown paths back to `index.html` so
client-side routing keeps working on refresh/direct links.
