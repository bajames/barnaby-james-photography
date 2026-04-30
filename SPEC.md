# Photography Portfolio Website — Build Prompt

Build a static photography portfolio website for **Barnaby James**, a landscape, animal, and Motorsport photographer. No frameworks, no build step — pure HTML, CSS, and vanilla JS. Three files: `index.html`, `prints.html`, `style.css`, `script.js`.

---

## Design

Dark, editorial aesthetic. Black background (`#0a0a0a`), cream text (`#f5f3ee`), warm gold accent (`#c9a96e`).

Typography:
- Display/headings: **Cormorant Garamond** (weights 300, 400, 600; also italic variants) via Google Fonts
- Body: **Inter** (weights 300, 400, 500) via Google Fonts

Use CSS custom properties for all colours, fonts, and transitions. Smooth scroll. Anti-aliased text.

---

## Pages

### `index.html` — Main portfolio

Sections in order:

**1. Fixed nav**
- Transparent by default; gets `background: rgba(10,10,10,0.88)` + `backdrop-filter: blur(12px)` + bottom border on scroll (JS adds `.scrolled` class at 40px)
- Left: logo "Barnaby James" in Cormorant Garamond
- Right: links — Work, Prints, About, Contact, Instagram (opens in new tab)
- Hamburger menu on mobile (toggles `.open` on nav links list)

**2. Full-viewport hero**
- Background: `photos/hero.jpg` with `object-fit: cover`; if image missing, show dark placeholder
- Overlay gradient (bottom-up, black to transparent)
- Eyebrow text, large stacked headline ("Light. / Moment. / Story.") in Cormorant Garamond, CTA button "View Work" linking to `#work`
- Animated scroll-down arrow at bottom centre

**3. Gallery section (`#work`)**
- Section title "Selected Work", subtitle "63 photographs from around the world."
- Masonry-style CSS grid (auto-fill columns, min 280px; every 4th item spans 2 rows for visual rhythm)
- Images loaded dynamically by `script.js` from a `PHOTOS` array (63 entries: `photos/photo-01.jpg` through `photos/photo-063.jpg`, with zero-padded naming from `photo-010` onward)
- Gallery images load from `photos/thumbs/` (600px thumbnails); lightbox opens full-size from `photos/`
- On page load, shuffle the `PHOTOS` array using Fisher-Yates so order is random each visit
- Each item has a dark hover overlay
- Clicking opens a **lightbox**: full-screen dark overlay, centred image, prev/next buttons, keyboard arrows + Escape, caption showing "N / 63", click-outside-to-close

**4. Pull-quote divider**
- Full-width dark band with centred italic blockquote in Cormorant Garamond

**5. Prints CTA section**
- Three stacked/offset preview images (photos 10, 30, 50) on the left
- Right: eyebrow "Fine Art Prints", heading "Own a piece of the journey.", body copy about archival pigment prints on Hahnemühle paper, signed and numbered, from $45, "Shop Prints" button linking to `prints.html`

**6. About section (`#about`)**
- Two-column grid: portrait photo (`photos/about.jpg`, fallback to picsum) on left; text on right
- Eyebrow "About", name heading, bio paragraph, LinkedIn link (https://www.linkedin.com/in/barnabyjames)
- Stats row: "30+" Countries, "∞" Frames exposed
- "Get in touch" outline button linking to `#contact`

**7. Contact section (`#contact`)**
- Centred heading + subtitle
- Form: Name + Email side by side, Message textarea, Submit button
- On submit: prevent default, show inline success message "Thanks! I'll be in touch soon.", reset form, hide message after 5 seconds

**8. Footer**
- Logo left, Instagram icon link centre, copyright right

---

### `prints.html` — Fine art prints shop

**Nav** — same as index but starts in `.scrolled` state (no hero behind it); "Prints" link gets `.nav-active` style.

**Page header** — eyebrow, H1 "Fine Art Prints", subtitle about archival pigment / Hahnemühle / signed and numbered.

**Prints grid** — populated by `script.js` from a `FEATURED_PRINTS` array (6 entries: photos 1, 10, 20, 30, 40, 50 with labels "No. 1" etc.). Each card: image + hover overlay with label, price "From $45", and "Order Print" button.

**Sizes table** — H3 "Available sizes", table with columns Size / Edition / Price:
- 5×7 in / Open / $45
- 8×10 in / Open / $85
- 12×16 in / 50 / $150
- 16×20 in / 25 / $220
- 20×30 in / 10 / $320

**Order modal** — triggered by clicking any print card or its button:
- Full-screen overlay, centred white card, close button
- Left: preview of selected photo + label
- Right: order form (Name, Email, Size dropdown, optional Notes, Place Order button)
- Form posts to Formspree (`action="https://formspree.io/f/mjgjqeej"`, `method="POST"`)
- Hidden inputs for `_subject` (= "Print Order") and `photo` (= selected print label)
- On submit: show "Order received — I'll be in touch within 24 hours." inline
- Click-outside-to-close, Escape key closes

**Footer** — same as index.

---

## `script.js`

- Define `PHOTOS` array (63 paths) and `FEATURED_PRINTS` array (6 objects with `file` and `label`)
- Fisher-Yates shuffle `PHOTOS` before building the gallery
- Build gallery DOM from `PHOTOS` (thumbnail src = `src.replace('photos/', 'photos/thumbs/')`; first 12 images load eagerly, rest lazy)
- Build prints grid DOM from `FEATURED_PRINTS`
- Nav scroll handler (`.scrolled` at 40px)
- Mobile menu toggle/close
- Lightbox: `openLightbox(index)`, `closeLightbox()`, `lbNext()`, `lbPrev()`, keyboard handler
- Order modal: `openOrderModal(photoSrc, photoLabel)`, `closeOrderModal()`, keyboard handler
- Scroll fade-in via `IntersectionObserver` on `.stat` elements
- Contact form `handleSubmit(e)` with success message + auto-hide

---

## Deployment

- Host on **GitHub Pages** from `main` branch root
- Custom domain: `barnabyjames.xyz` — add a `CNAME` file containing `barnabyjames.xyz`
- DNS: A records for apex domain pointing to GitHub Pages IPs (185.199.108–111.153); CNAME for `www` → `bajames.github.io`
- Enable "Enforce HTTPS" in repo Settings → Pages once GitHub has provisioned the Let's Encrypt certificate
