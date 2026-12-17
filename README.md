# The Li Dynasty — Modular Website

## Run
Serve this folder with VS Code Live Server (right-click `index.html` → Open with Live Server). Opening the file directly also works, but some browsers block local video and scripts that way.

## Before launch
All settings live at the top of `js/siteData.js` in `window.siteSettings`. Anything left blank is hidden rather than shown as a placeholder.

1. **`formEndpoint`** — create a free form at formspree.io (or similar) and paste its URL. Booking enquiries and reviews are then sent there. Until it's set, both forms open the visitor's email app with everything filled in, addressed to `email`.
2. **`performerName`** — shown under the quote in The House.
3. **`social`** — full Instagram, TikTok and WhatsApp (`https://wa.me/27…`) links. Blank ones are hidden.
4. **`schedule`** — the seven events are demo events from the first draft. Replace them with confirmed dates; past dates drop off the list automatically.
5. **`testimonials`** — add approved reviews here. Submitted reviews arrive by form/email and are never published automatically.
6. **Font licence** — the script font `Safira March Personal Use Only.ttf` is licensed for personal use only. Buy a commercial licence or swap it before the site goes public.
7. **Link previews** — once the domain is live, change `og:image` in `index.html` to a full `https://` address.

## Media
Ballroom videos are served from `assets/performance/web/` (re-encoded to 720p, about 64 MB in total instead of 621 MB). The originals stay in `assets/performance/` and are no longer referenced by the site. Gallery videos load only when scrolled into view and use the poster frames in `assets/performance/posters/`.

## Structure
- `components/header/` — header markup renderer, component styles, and HTML component note
- `components/nav/` — mobile navigation
- `components/hero/` — hero and ticker
- `components/section-1-the-house/` — The House introduction and brand band
- `components/section-2-the-offering/` — services
- `components/section-3-highlights/` — highlights
- `components/section-4-portfolio/` — portfolio
- `components/section-5-schedule/` — events and calendar
- `components/reviews/` — review/comment form, inserted directly above footer
- `components/footer/` — footer
- `components/modals/` — booking modal and lightbox
- `components/app/` — page composition, shared tokens, and global typography
- `components/*/component.css` — styles organized alongside the component they belong to; app CSS contains shared tokens, resets, and layout
- `js/main.js` — page rendering and interaction-module bootstrap
- `js/siteData.js` — content and portfolio data
- `components/*/interactions.js` — section-specific behavior alongside each component
- `assets/` — original images and videos
- `assets/fonts/` — font assets retained from earlier design iterations

## Editing
Each component folder contains its renderer and styles, with `interactions.js` for section-specific behavior where needed. Component scripts are loaded from `index.html`; `js/main.js` renders the page and initializes the modules. Shared design tokens, resets, and cross-component layout rules live in `components/app/component.css`.

Entertainment and Ballroom portfolio videos are listed in `js/siteData.js` and stored locally under `assets/performance/`. Ballroom has its own portfolio tab, separate from Entertainment.

The site uses Bodoni Moda (Google Fonts) for all headlines, with its italic for emphasis, and Inter for body text and labels. Base roles are in `components/app/typography.css`; the final editorial layer (type, buttons, captions, reveal styles) is `components/app/editorial.css`, loaded last.

## Motion
Lenis drives smooth scrolling (tuned in `components/app/interactions.js`). `components/app/motion.js` adds masked word-by-word heading reveals, image unveils, scroll-scrubbed hero and image parallax, smooth anchor links and a hairline progress bar, all via GSAP ScrollTrigger. Everything switches off for visitors who prefer reduced motion. The Offering pins for 6.5 screens of scroll (`end` in `section-2-the-offering/interactions.js`).

## Reviews
Approved reviews come from `testimonials` in `js/siteData.js`. The form sends new reviews to the house via `formEndpoint` (or email) for approval; nothing is published automatically.


## Final visual polish
- Removed the decorative gold frame from the hero.
- Refined the fixed navigation with a transparent top state and a very subtle, theme-aware frosted blur only while scrolling.
- Removed hard panel edges and heavy shadows for a quieter, more editorial finish.
- Preserved the existing automatic light/dark logo and icon contrast.

### Phone footage highlights

`assets/ballroom/` (2 clips), `assets/modelling/runway/` (5 runway-show clips, shown in Modelling → Runway) and `assets/performance/live/` (27 clips) are 15-second, 720p cuts from the phone videos in `D:\Kendall`. Each has a poster in its `posters/` folder. The full sorting of that folder (ballroom, performances, clips to check) is in `D:\Kendall\_video-sorting.md`. To add another clip, trim it the same way and add an entry to `portfolio.ballroom`, `portfolio.modelling` (with `shoot: 'Runway'`) or `portfolio.performance` in `js/siteData.js`.

### Showreel
`assets/reel/showreel.mp4` (31s, with sound) is cut from 12 clips: live-02, live-03, runway-02, live-19, live-07, the DAF reel, live-18, live-06, runway-04, live-22, ball-01 and live-04. It opens from the hero's "Watch the reel" button.
