# Firehawk — Demo Website

A one-page, fully animated demo site for Firehawk rugged computing. Plain HTML, CSS and JavaScript with no framework. The only build step is for the 3D globe (see below), and the built file is already included.

## Run it

Double-click `index.html`, or serve the folder with any static server:

```
npx serve .        # or
python -m http.server 8080
```

## Upload / host it

Upload the whole folder to any static host (cPanel `public_html`, Netlify, Vercel, GitHub Pages, AWS S3, etc). `index.html` is the entry point.

## Landing film (hero)

The landing plays three 6-second clips one after another (Army, Navy, Drones),
with a caption and a tab for each. They were generated with Higgsfield AI from
the FT-101 tablet photo, so they are illustrations, not real deployments.

- Clips, captions and tab names: `FIREHAWK_HERO` in `js/media.js`
- Player logic: `js/hero.js` (starts when the preloader lifts, pauses off screen)
- Styling: the "Hero: field film" block in `css/style.css`

## 3D globe (Deployments section)

The globe under the landing is real-time WebGL built with three.js. It starts a
few seconds after the page loads (or as soon as you scroll to it), so the
landing film starts smoothly.
`js/main.js` loads the bundle a couple of seconds after the page loads (or when you scroll near the globe), so it never slows the first screen.
Source is in `src/`, bundled into `js/firehawk3d.js` (textures are embedded so the
site still works by double-clicking `index.html`).

After editing anything in `src/`, rebuild:

```
npm install
npm run build
```

- Add or change globe deployments: `MISSIONS` in `src/globe.js`
- Earth textures: NASA Blue Marble / Black Marble (public domain) in `assets/tex/`
- Look: brightness, atmosphere and bloom are in `createGlobe()`; the grid, radar sweep, satellites and arc tracers are in the "overlay" part of `src/globe.js`

## About section

- Stats, text and the four "built for" cards: `#about` in `index.html`
- The "From drawing board to front line" journey (Design, Build, Test, Deploy,
  Support) with its animated line drawings: `STEPS` in `js/about.js`. It
  advances on its own every few seconds until a visitor clicks a step.

## Leadership section

- The three director cards are in `#leadership` in `index.html` (name, role,
  LinkedIn link).
- Photos are in `assets/img/team/` (square JPG, about 720 x 720 px). To change
  one, replace the file with the same name. The current ones were cropped from
  the directors' LinkedIn profile pictures; swap in official headshots before
  going live.
- If a photo is missing, the card shows the person's initials instead.
- Photos show in black and white and turn to colour on hover (always colour on
  phones and tablets).

## Product series explorer

The Products section shows one series at a time (Phones, Tablets, Laptops,
Servers, Switches). Visitors switch series with the tabs, step through models
with the arrows, the model cards or a swipe, and open the full spec sheet.

- Products, specs and images: `js/products.js` (tabs and counts update automatically)
- Explorer logic: `js/series.js`; spec sheet popup: `js/main.js`
- Styling: the "Products: series explorer" block in `css/style.css`
- Footer links can open a series: `<a href="#products" data-open-series="tablet">`

The large product images (`render` in `js/products.js`) are AI-generated studio
renders made for this demo with Higgsfield, based on the official photos where
they exist. Replace them with official renders (transparent PNG or WebP, about
1200 px wide) before going live. `image` holds the official photo, used if the
render fails to load.

## Mission Test Lab footage

The Test Lab plays six short video clips (drop, heat, submersion, missile launch,
radar, submarine). They were generated with Higgsfield AI from photos of the
FT-101 tablet, so they are illustrations, not real test footage. The page says so
under the monitor.

- Scenario list, text, video and poster paths, and the live readouts: `FIREHAWK_TESTS` in `js/media.js`
- Player logic (crossfade, auto-advance, timecode, readouts): `js/testlab.js`
- Styling: the "Test Lab: field monitor" block in `css/style.css`

### Hosting the footage yourself

All clips (landing and Test Lab) currently stream from the Higgsfield CDN, so
those parts need an internet connection. To host them yourself, download each
`video` and `poster` URL listed in `js/media.js` into `assets/media/` and change
the paths, for example `video: "assets/media/lab-drop.mp4"`.

The posters are large PNGs (1.5 to 5 MB). Convert them to JPG or WebP at about
1600 px wide before going live, so the page loads faster.

## Folder structure

```
index.html          All page sections and text
css/style.css       All styling. Brand colours and fonts are at the top (:root)
js/products.js      Product catalogue: edit this to add/change products
js/main.js          Animations, interactions and the product spec popup
js/series.js        Product series explorer
js/about.js         About section journey (Design to Support)
js/media.js         Landing film + Test Lab clips, captions and video links
js/hero.js          Landing film player
js/testlab.js       Test Lab video player
js/firehawk3d.js    Built 3D globe (do not edit, rebuild from src/)
src/                3D globe source
assets/logo.svg     Full logo (mark + wordmark)
assets/logo-mark.svg  Hawk-shield mark alone
assets/favicon.svg  Browser tab icon
assets/img/         Put product photos and renders here
assets/img/team/    Director portraits for the Leadership section
assets/tex/         Earth textures for the globe
assets/media/       Put downloaded Test Lab clips here
```

## Common edits

| Change | Where |
|---|---|
| Colours | `css/style.css`, `--fire`, `--fire-2`, `--bg` etc. at the top |
| Fonts | Google Fonts link in `index.html` + `--font-display` / `--font-body` in CSS |
| Add a product | Copy a block in `js/products.js`. `category` must be `phone`, `tablet`, `laptop`, `server` or `switch` |
| Product image | Save to `assets/img/` and set `render: "assets/img/your-file.webp"` (large cut-out) and/or `image:` (photo). If neither loads, a built-in illustration is shown |
| Director photos | Replace the file in `assets/img/team/` (same name, square JPG) |
| Browser cache | After changing CSS, JS or a photo, change the `?v=` number on its link in `index.html` (e.g. `?v=20261215b` to `?v=20261216a`) so visitors get the new file instead of a cached one |
| Clients | `#clients` section in `index.html` (the list is repeated twice for the seamless scroll loop) |
| Social links | `.socials` in the contact section. Instagram and YouTube are `#` placeholders |

## Before going live (client to confirm)

- **Landing and Test Lab clips** are AI-generated illustrations streamed from the Higgsfield CDN. Download them into `assets/media/` (see above). Confirm the client is happy to show AI footage, or replace it with real test videos.
- **Product images**: the large renders are AI-generated and stream from the Higgsfield CDN; the official photos load from firehawkrugged.com. Replace the renders with official ones and save all images into `assets/img/`, then update the paths in `js/products.js`.
- **Placeholder products**: FL-140, FL-12X (laptops), FS-2U, FS-E1 (servers), FW-16, FW-8P (switches) are demo models with typical specs. Replace with real models and specs.
- **Client names** (Indian Army, Indian Navy, BEL, etc.): confirm permission to display them publicly.
- **Testimonials** are samples and are labelled as such.
- **Leadership**: names and roles came from the client. Photos are cropped from LinkedIn profile pictures; replace with official headshots and confirm each person is happy to be listed with a LinkedIn link.
- **Spec claims** such as the 1.2 m drop height in the Test Lab readouts and "sunlight readable": confirm against real product specs.
- **Contact form** is demo-only: it validates and shows a success animation but does not send. To make it send email, either:
  - Use a form service like Formspree: set `<form action="https://formspree.io/f/XXXX" method="POST">` and remove the `e.preventDefault()` block in `js/main.js`, or
  - Point it at your own backend (PHP mail script, etc).

## Features

- Animated preloader with logo draw-in
- Cinematic landing film (Army, Navy, Drones) with captions and clickable tabs
- Deployments section with a real-time 3D globe (NASA textures), orbiting satellites, radar sweep and moving supply routes; drag to spin, click a marker for the mission
- Mission Test Lab: a field monitor playing realistic clips of the tablet in six scenarios, with live readouts
- Scroll reveal animations, animated counters, timeline fill
- Product series explorer: series tabs, scan-line reveal, mouse tilt, swipe on phones, spec pop-up, and "Request a quote" that pre-fills the contact form
- About section with animated stat icons, an interactive 5-step journey and animated feature icons
- Draggable missions carousel with progress bar
- Infinite client marquee
- Floating-label contact form with validation and success animation
- Fully responsive with animated mobile menu
- Mobile layout tuned for phones from 360 px: full-screen menu with contact details, globe in its own band, single-column form, two-column footer
- Accessibility: skip link, keyboard-friendly tabs, hidden menu removed from tab order, form autofill hints
- Respects the user's "reduce motion" accessibility setting
