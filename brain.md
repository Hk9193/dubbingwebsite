# Digikore AI Dubbing Website — Project Brain

> Read-only audit of the GitHub repository `Hk9193/dubbingwebsite`.
>
> Repository: https://github.com/Hk9193/dubbingwebsite
>
> Audited branch: `main`
>
> Audited commit: `7542c66` — `Update site chrome and add About page`
>
> Audit date: 2026-11-30
>
> This document is tracked in the repository as the canonical project brain. It was created from a read-only audit and must be updated alongside future project changes.

## 1. What this project is

This is a React 19 + Vite + Tailwind CSS v4 single-page marketing website for Digikore AI / Digikore Studios. It presents two services:

- AI Content Production
- Lip Sync Dubbing & Localization

The application is a hash-routed SPA rather than a multi-page React router application. The shared header and footer surround one of four page states: Home, About Us, AI Content Production, or Lip Sync Dubbing & Localization.

The visual language is cinematic, editorial, dark, and premium. It uses near-black and blue-black backgrounds, warm ivory text, orange as the primary accent, muted indigo glows, large high-contrast headlines, italic Playfair Display emphasis, and small uppercase DM Mono metadata labels.

## 2. Technology and runtime

### Runtime stack

- React `^19.0.0`
- React DOM `^19.0.0`
- Vite `^8.1.7` in `package.json`; the audited install resolved Vite `8.4.0`
- Tailwind CSS `^4.0.0`
- `@tailwindcss/vite`
- `@vitejs/plugin-react`
- TypeScript types, although the application source is JSX/JS
- `oxfmt` for formatting
- Node.js 22.12 or later is specified in `README.md`

### Commands

```sh
npm install
npm run dev
npm run build
npm run preview
npm run format
```

The Vite development and preview port is `8443` by default. `vite.config.js` also respects `PORT`, `FIGMA_PUBLIC_URL`, and `FIGMA_DEV_SERVER_HOST`.

### Entrypoint

`index.html` contains the root element and imports `/src/main.jsx`.

`src/main.jsx` imports `src/index.css`, then mounts `<App />` inside `React.StrictMode`.

`src/App.jsx` is the application router and owns the complete dubbing-service page. `src/HomePage.jsx`, `src/ProductionPage.jsx`, and `src/AboutPage.jsx` own the other page bodies. `src/SiteChrome.jsx` owns the shared header, wordmark, navigation, footer, and arrow icon.

### Build verification

`npm ci --ignore-scripts && npm run build` completed successfully during the audit. The build emits the expected JavaScript and CSS bundles and an empty `robots.txt` rule that prevents indexing.

Important limitation: the media files in the checkout are Git LFS pointer files rather than the real binary assets. The build still succeeds because Vite bundles their paths, but the browser cannot use those pointer texts as valid images/video. See the Assets section below.

## 3. Route and navigation model

The route constants are defined in `src/siteLinks.js`:

```js
HOME = "#/home"
ABOUT = "#/about-us"
PRODUCTION = "#/ai-content-production"
DUBBING = "#/lip-sync-dubbing-localization"
```

External destinations:

- `OFFICIAL_PRODUCTION`: `https://digikoreai.com/ai-content-production.html`
- `CONSULTATION`: a Zoho public consultation form URL

### Route resolution

`App.jsx` reads `window.location.hash` and derives the first two hash segments. The selected page is:

1. `#/about-us` → About Us
2. `#/ai-content-production` and its section hashes → AI Content Production
3. `#/lip-sync-dubbing-localization` and legacy hashes → Lip Sync Dubbing & Localization
4. Anything else, including an empty hash → Home

Legacy hashes `#examples`, `#contact`, `#about`, and `#services` are intentionally mapped to the dubbing page for compatibility.

Nested section links use the pattern:

```text
#/ai-content-production/scene-study
#/ai-content-production/work
#/ai-content-production/founder
#/ai-content-production/microdramas
#/ai-content-production/adventure
#/ai-content-production/advertising
#/ai-content-production/contact

#/lip-sync-dubbing-localization/examples
#/lip-sync-dubbing-localization/contact
```

`scrollToRoute()` extracts the third hash segment and calls `scrollIntoView()` on the matching element ID. If no fragment exists it scrolls to the top. Clicking the same hash again is intercepted so it scrolls rather than doing nothing.

When navigating to the production page root, `App.jsx` waits 700 ms and then smoothly scrolls to `#scene-study`, unless the user interacts first or prefers reduced motion. This is a deliberate guided-entry effect.

## 4. Shared site chrome

### Header

Files:

- `src/SiteChrome.jsx`
- `src/chrome.css`

The header is absolutely positioned at the top of the page and overlays hero imagery. It has:

- A transparent black vertical gradient
- `backdrop-filter: blur(14px)`
- A subtle bottom border `rgba(255,255,255,.08)`
- A centered max-width container
- A 68 px desktop minimum height and 72 px at tablet widths
- A 150 px desktop wordmark, 146 px on smaller screens

Desktop navigation contains:

- Home
- About Us
- AI Content Production
- Lip Sync Dubbing & Localization
- Book a consultation CTA

The active route is indicated by an orange underline, not a pill or background chip. Navigation labels use Manrope, 14 px, bold, with muted white default color and full white active/hover color.

The CTA is orange, uppercase, 11 px, bold, with a 42 px minimum height and a right arrow. Hover color is `#d93d0a`.

At `max-width: 1020px`, navigation becomes a two-line hamburger button. The open navigation is an absolute full-width panel with a blue-black translucent background, a thin border, vertical scrolling, and a consultation CTA. Escape, outside pointer-down, route changes, and breakpoint changes close it.

### Logo and arrow icon

`Wordmark()` renders the local Digikore Studios logo image at a fixed display width. `Direction()` renders a stroke-only SVG arrow. The arrow has two modes:

- Horizontal arrow: used for primary buttons and inline navigation
- Diagonal arrow: used for cards and consultation links

### Footer

The footer is present on every route. It contains:

- A route-sensitive enquiry headline:
  - Dubbing: “Let’s make it travel.”
  - Production: “Let’s make a film.”
  - Home/About: “Let’s make your next story.”
- Consultation link
- Brand wordmark and `info@digikore.com`
- Service links
- About and external Blog link
- Pune, India address
- Copyright line `© 2026 Digikore Studios Ltd. All rights reserved.`
- Back-to-top link

The footer uses the `--ink` black background and warm ivory text. It changes from four columns to two columns at 820 px and a mobile stacked layout at 600 px.

## 5. Design tokens and color system

Global tokens in `src/index.css`:

```css
--orange: #ff5c24;
--ink: #030303;
--night: #080a10;
--indigo: #687eff;
--ivory: #f5f3ed;
--muted: #969590;
--line: rgba(255, 255, 255, 0.13);
--container: 1320px;
--gutter: 32px;
--page-edge: max(var(--gutter), calc((100% - var(--container)) / 2));
```

Frequently used supporting colors:

- Near black: `#020202`, `#030303`, `#050505`, `#080a10`, `#080b13`, `#0b0d14`
- Warm ivory: `#f5f3ed`, `#f8f4ec`, `#f0ece4`, `#fff7eb`
- Orange accent variants: `#ff5c24`, `#ff6935`, `#ff6c36`, `#ff6c37`, `#ff9168`, `#ff976a`, `#ff9a76`, `#ff7446`, `#d93d0a`
- Warm beige/tan: `#f0ddc4`, `#f2e8da`, `#c6a68d`, `#e3d8c8`, `#eee5d9`
- Muted text: `#aaa9a5`, `#b0aeaa`, `#bcb9b0`, `#969590`, `#8e8d89`, `#7f7e7b`, `#777`, `#666`
- Indigo glow: `rgba(102,126,255,.16)` and `rgba(104,126,255,.16)`
- Structural lines: `rgba(255,255,255,.13)`, `#ffffff26`, `#ffffff22`, `#ffffff40`

The overall palette is intentionally not pure white/pure black everywhere. Warm ivory and beige prevent the site from feeling sterile, while orange is reserved for emphasis, active states, calls to action, progress dots, and interactive feedback.

## 6. Typography system

### Fonts

`src/index.css` defines local `@font-face` rules:

- **Manrope**: variable normal weight 200–800. This is the global sans-serif body font.
- **Playfair Display**: local italic variable font, 400–900. Used by all `<em>` emphasis, editorial words, hero second lines, and script excerpts.
- **DM Mono**: local normal weights 300, 400, and 500. Used for eyebrow labels, route metadata, technical captions, statistics, numbers, and small uppercase UI copy.

Global defaults:

```css
:root {
  font-family: "Manrope", sans-serif;
  font-synthesis: none;
}

em {
  font-family: "Playfair Display", serif;
  font-weight: 500;
}
```

### Type behavior

- Large headlines use low-to-medium Manrope weights, typically 300–460, with negative letter spacing from roughly `-.055em` to `-.07em`.
- Editorial emphasis uses italic Playfair Display and orange or warm cream color.
- Labels are uppercase DM Mono with generous tracking, commonly `.09em`, `.12em`, `.18em`, or `.22em`.
- Body copy is mostly 15–18 px with line-heights from 1.6 to 1.9.
- Buttons and navigation favor compact bold Manrope or DM Mono uppercase text.

Headline examples:

- Home hero: `clamp(78px, 8.9vw, 144px)` desktop, reduced to `clamp(68px, 15vw, 93px)` on mobile.
- Dubbing hero: final effective rule `clamp(46px, 7vw, 112px)`, with mobile `clamp(39px, 10.8vw, 62px)`.
- Production headings: `clamp(52px, 5.6vw, 86px)`, mobile `clamp(44px, 11vw, 62px)`.
- About hero: `clamp(64px, 9vw, 142px)`, mobile `clamp(58px, 16vw, 92px)`.

CSS appears in a few layered/late override blocks, especially at the bottom of `index.css`. When changing a style, check the later “Dubbing section alignment” rules first because they override earlier declarations.

## 7. Home page

Files:

- `src/HomePage.jsx`
- `src/home.css`

### Home opening hero

The home route is a studio landing page titled “Stories in motion.” It contains:

- A selectable backdrop still. Three stills are defined in the `stills` array:
  - `microdrama.webp`
  - `adventure.webp`
  - `advertising.webp`
- Studio label: “Digikore AI Film Studio”
- Main headline “Stories in motion.”
- Description about building screen worlds and giving characters a voice in another language
- Orange “Explore our services” link to `#/home/services`

The backdrop occupies roughly 78% of the desktop width and is right aligned. A dark left-to-right gradient protects text readability. There is also an indigo radial glow. On mobile, the image becomes a top panel occupying roughly 55% height and the gradient changes to a vertical treatment.

Important implementation detail: `selected` state is initialized to `0`, but this component does not render visible selector controls to change it. The backdrop state and three-item array are prepared, but no UI currently calls `setSelected()`.

### Home services section

A warm ivory section (`#f0ece4`) introduces two service cards:

1. AI Content Production
   - Founder concept still
   - Copy about scripts, characters, campaigns, films, animated worlds, and vertical series
   - Link to `#/ai-content-production`

2. Lip Sync Dubbing & Localization
   - AI face visual
   - Copy about aligning dialogue and lip movement
   - Link to `#/lip-sync-dubbing-localization`

The desktop layout is two columns. It collapses to one column below 700 px. Poster images use `object-fit: cover`, with the face poster positioned around 40% vertically.

## 8. About Us page

Files:

- `src/AboutPage.jsx`
- `src/about.css`

### About hero

Dark blue-black/black gradient with a subtle indigo radial glow. Content:

- Label: “The studio”
- Headline: “People behind the voice.”
- Intro about cinematic craft, engineering, and localization

The desktop hero uses a two-column grid with the label spanning both columns. The headline is large and left-oriented; the lead paragraph sits in a narrower right column.

### Leadership section

Pure black section with a top hairline. Content:

- Label: “Leadership”
- Heading: “Building the next language of film.”
- One profile, indexed `01`
- Role: “Head of AI & Localization”
- Person: Vedant Shimpi
- Three descriptive paragraphs
- “Back to the studio” link to Home

Mobile changes the grids to one column and reduces spacing and headline sizes.

## 9. AI Content Production page

Files:

- `src/ProductionPage.jsx`
- `src/production.css`

### Production hero

Uses `threshold.webp` as the full-bleed hero image with blue-black multi-layer overlays. Content:

- “Digikore AI / Film studio” eyebrow
- “AI content production.” title with the second line outlined via `-webkit-text-stroke`
- Intro describing AI, animation, visual effects, feature films, vertical series, and brand stories
- “Explore the work” link to `#/ai-content-production/work`
- Bottom caption: “Concept still / The Threshold”
- “Inside the frame ↓” link to the scene study

Mobile moves the content toward the bottom, reduces the hero image height to approximately 67%, and strengthens the bottom dark overlay.

### Scene study comparison

`SceneStudy()` compares two layers:

- Final frame: `threshold.webp`
- Storyboard: `threshold-storyboard.webp`

The storyboard is clipped with `clip-path` according to the CSS variable `--split`. The divider and circular `‹ ›` handle move with the split position. Initial split is 46%.

On first intersection at 35% visibility, a 1.6 second `requestAnimationFrame` animation moves the split automatically. It uses a cosine easing function and a sine motion curve. Any pointer-down, focus, or change on the range input stops the animation and marks the comparison as user-controlled.

The range input is visually transparent but keyboard accessible. It supports drag/tap and keyboard arrows. Reduced-motion users do not get the automatic reveal.

The section also includes:

- “Scene study” DM Mono label
- “Inside the frame.” headline
- A description about scale, light, and eye direction
- Caption “The Threshold / Concept scene”
- “Drag to compare · Use ← → with keyboard” help text
- Script excerpt: “A lone traveller crosses the salt flats. At the edge of the light, a gate breaks the horizon.”

### Production slate

Four format cards are defined:

1. Founder films — Biographical film — featured projects: Orbital Glory / Book My Trip
2. Microdramas — Vertical series — expandable episode list
3. CG adventures — Animated feature — featured project: Kingdom Games
4. AI advertising — Brand & commercial — “Discuss a campaign” link

Grid behavior:

- Wide desktop: first and last cards span 7 of 12 columns, middle cards span 5.
- Tablet: cards span 6 columns.
- Mobile: cards become one column.

Each card has an image, “Concept still” label, category, large title, description, and optional projects/action.

### Episode list

The microdrama card uses a native `<details>` element. The summary says “Explore four episodes” and rotates the plus sign 45 degrees when open. Four entries appear:

- Horror Microdrama — Episode 01
- Project A — Episode 01
- Project A — Episode 02
- Project A — Episode 03

Each episode link opens the external official production page in a new tab.

## 10. Lip Sync Dubbing & Localization page

The dubbing page body is implemented in `src/App.jsx`; its styling is in `src/index.css`.

### Dubbing hero

Dark full-screen hero with:

- `ai-face-hero.png` on the right as a large background face
- Black/blue-black readability gradients
- Grain overlay generated from an inline SVG turbulence data URL
- Two circular orbit outlines
- A decorative lip-sync SVG graphic
- Eyebrow: “AI POWERED / GLOBAL CONTENT”
- Headline: “Lip sync dubbing & localization.”
- Intro: one story, many languages, with “Many languages.” in italic emphasis
- Orange primary CTA: “Explore what we’re building” → dubbing examples
- “30+ Languages and growing” statistic
- Rotated vertical “SCROLL TO DISCOVER” cue on desktop

The second headline line is transparent with a white 1 px text stroke. The main headline uses a very light Manrope weight and tight tracking.

The lip-sync graphic contains:

- Orange gradient mouth outline
- Radial orange halo
- Inner lip shape
- Cupid’s bow line
- Animated dashed signal waveform
- Orange endpoint dots
- “VOICE MAPPED” metadata
- “PHONEME / PERFECT SYNC” caption

The graphic is intentionally hidden with `opacity: 0` in the current CSS at desktop, tablet, and mobile. Its animation rules remain in the stylesheet, but the element is not visibly rendered unless that opacity is changed.

### Services section

Title: “Built around your production.”

Two interactive service rows:

1. “Lip sync to your human dub”
   - Sound/wave icon
   - Explains that the client records with their own voice talent and the site matches lips to the performance

2. “Full AI lip sync dub”
   - “AI” monogram icon
   - Explains voice cloning of original actors into target languages and lip matching

Rows have numbers, circular icons, hairline borders, muted descriptions, and hover behavior. On desktop hover adds a very subtle background and moves the arrow 4 px to the right while turning it orange. On mobile the far-right arrow is hidden.

### Feature film section

Full-viewport video section with:

- `digikore-showcase.mp4`
- Autoplay, loop, plays inline
- Starts muted
- Sound on/off button
- Dark top/bottom and left overlays
- Copy: “WATCH THE PERFORMANCE” and “One scene. Every language.”

The video is a shared demo asset rather than a separate clip for this section.

There is no separate background music file and no independent BGM player in the code. The only audio-capable source is the MP4. It is muted by default and is toggled by the feature-film button.

### Beyond translation section

A two-column editorial section with a low-opacity `line-face-watermark.png` background graphic. Content:

- Section number `01`
- Eyebrow “BEYOND TRANSLATION”
- Orange pulse line
- “Stories shouldn’t get lost in translation.”
- Explanation that AI lip dubbing re-syncs mouth movement so performances look native

The watermark uses opacity, contrast, brightness, `screen` blending, and a vertical mask fade. It is decorative and pointer-disabled.

### Examples/gallery section

Dark `#050505` gallery titled “Same emotion. A new language.” It defines six metadata entries:

1. Narrative film — English → Hindi — 00:38
2. Global campaign — English → Spanish — 00:24
3. Character dialogue — English → Japanese — 00:31
4. Brand story — English → French — 00:42
5. Social series — English → Bengali — 00:18
6. Documentary — English → Arabic — 00:47

The duration values are defined in JavaScript but are not rendered in the current JSX.

Each tile uses the same `digikore-showcase.mp4` source and `ai-face-hero.png` poster. The video is initially not loaded (`preload="none"`) and has a custom circular play button. After activation, native controls are shown and the decorative overlay is removed.

Gallery layout:

- Desktop: 12-column asymmetric layout. Tiles 1 and 6 span 8 columns; tiles 3 and 4 span 4; other tiles use the base 4-column span.
- Tablet: two columns.
- Mobile: one column.

Visual effects include muted/saturated video treatment, contrast and brightness adjustments, object-position changes by tile index, a 1.025 scale on hover, orange border reveal, blurred play button backdrop, and orange hover fill.

### Call to action section

Centered black CTA with a very faint `localization-line-art.jpg` background using `screen` blending. Content:

- Eyebrow: “YOUR STORY, EVERYWHERE”
- “Ready to localize your content worldwide?”
- Supporting text about global distribution and authentic native audiences
- Orange “Book a consultation” button to the external Zoho form

A thin orange-to-transparent vertical line enters from the top of the section.

## 11. Motion and effects inventory

### Global motion

- Native smooth scrolling enabled on `html`
- Reduced-motion media query switches scroll behavior to auto
- Focus-visible outlines use orange with 2 px width and 4 px offset
- Tailwind utility classes are mixed with plain CSS

### Header motion

- Orange nav underline scales from zero to full width on hover/active
- Mobile hamburger lines rotate into an X when open
- Header has blur and a translucent gradient

### Buttons and links

- Primary buttons transition background and translate upward 2 px on hover
- Card titles underline on hover
- Arrows can shift or rotate depending on component
- Production and footer links use hairline bottom borders or underline-on-hover

### Dubbing decorative motion

- Lip outline has a 3.8 second `lip-breathe` scaleY animation
- Lip waveform has a 4 second linear dashed-stroke animation
- These are disabled under reduced motion
- Current opacity is 0, so these animations are presently not visible

### Production motion

- Production root has a delayed guided scroll to scene study
- Scene comparison auto-reveals over 1.6 seconds once visible
- Format images scale to `1.02` over `.65s` on hover when reduced motion is allowed

### Gallery motion

- Video filters brighten and desaturate less on hover
- Video scales to `1.025`
- Play button scales to `1.06` and changes border/background
- Orange media border appears on hover

## 12. Responsive breakpoints

The code uses these principal breakpoints:

- `max-width: 1020px`: mobile header/nav behavior
- `max-width: 900px`: desktop-to-tablet layout changes for dubbing hero, services, intro, examples
- `max-width: 820px`: footer and production grid changes
- `max-width: 760px`: About page one-column layout
- `max-width: 700px`: Home services one column
- `max-width: 600px`: mobile layouts for every major page

At widths below 900 px, `--gutter` changes from 32 px to 20 px. Mobile sections generally reduce hero heights, headline sizes, grid columns, and vertical padding. The production and dubbing pages include additional late overrides near the bottom of `index.css`, so those should be treated as the effective mobile rules.

## 13. Assets and current checkout condition

### Intended asset inventory

Root visual/video imports:

- `src/assets/ai-face-hero.png` — dubbing hero face, poster, home service visual
- `src/assets/digikore-showcase.mp4` — feature film and all six gallery tiles
- `src/assets/digikore-studios-logo.webp` — shared header/footer wordmark
- `src/assets/line-face-watermark.png` — decorative face line art in the dubbing editorial section
- `src/assets/localization-line-art.jpg` — faint CTA background

Production assets:

- `production/threshold.webp` — production hero and final comparison layer
- `production/threshold-storyboard.webp` — storyboard comparison layer
- `production/founder.webp`
- `production/microdrama.webp`
- `production/adventure.webp`
- `production/advertising.webp`
- `production/microdrama_horror.webp`
- `production/microdrama_projecta_ep01.webp`
- `production/microdrama_projecta_ep02.webp`
- `production/microdrama_projecta_ep03.webp`

Fonts:

- Manrope variable WOFF2
- Playfair Display italic WOFF2
- DM Mono WOFF2 in 300, 400, and 500
- Font license text files are in `src/assets/fonts`

### Git LFS finding

All large visual/video assets checked out at audit time were Git LFS pointer files. Examples contain:

```text
version https://git-lfs.github.com/spec/v1
oid sha256:...
size ...
```

The checkout therefore contains pointer sizes around 129–132 bytes, not the true media dimensions. The repository’s ordinary build passes, but direct image/video rendering cannot be considered verified from this checkout until the corresponding LFS objects are restored.

Do not infer image dimensions from JSX width/height values as actual file metadata. Those values are layout aspect hints. The production JSX uses 1672 × 941 for the Threshold images and 500 × 281 for episode thumbnails, but those are declared HTML dimensions, not an independent verification of the binary files.

### BGM/audio finding

There are no `.mp3`, `.wav`, `.ogg`, or dedicated music assets in the tracked asset tree. There is no Web Audio API, audio element, music hook, or BGM manager. The only audio behavior comes from `digikore-showcase.mp4`:

- Feature video starts autoplayed and muted.
- A button toggles the feature video’s `muted` state.
- Gallery videos use the same MP4 and native controls once played.
- No background music is independently configured.

## 14. Accessibility and interaction notes

Positive patterns:

- Images generally have meaningful alt text, while decorative images use empty alt plus `aria-hidden`.
- Navigation has `aria-label`, route-current state, and a mobile menu expanded state.
- Play and sound buttons have explicit accessible labels.
- Production comparison has a labelled range input, value text, and help text.
- `prefers-reduced-motion` is respected for scroll, animations, and image hover motion.
- Focus-visible outlines are explicitly styled.
- External links use `target="_blank"` with `rel="noopener noreferrer"`.

Potential maintenance checks:

- Verify the LFS assets before visual QA.
- The footer’s `id="contact"` is intentionally omitted on the dubbing page because the dubbing body already owns the contact section ID.
- `showcaseVideos.duration` is currently data-only and not displayed.
- `HomePage` has a `selected` backdrop state but no visible selector control currently changes it.
- The lip-sync decorative component is present but hidden by `opacity: 0` in the current CSS.
- `vite.config.js` contains Figma Make-specific plugins and configuration. Do not remove them casually.
- `.figma/make/site.json` sets `robots.index` to false, so the build emits a disallow-all `robots.txt` and a noindex behavior through the plugin.

## 15. File-to-change map

Use this map before making any future change:

- Global fonts, tokens, reset, dubbing page, global responsive overrides, animations: `src/index.css`
- React route selection, dubbing page JSX, gallery data, video controls, page titles: `src/App.jsx`
- Home JSX and home service content: `src/HomePage.jsx`
- Home layout and visual styling: `src/home.css`
- Production JSX, comparison interaction, format and episode data: `src/ProductionPage.jsx`
- Production layout and styling: `src/production.css`
- About JSX/content: `src/AboutPage.jsx`
- About styling: `src/about.css`
- Header/footer/navigation/logo/arrows: `src/SiteChrome.jsx`
- Header/footer styling and mobile menu: `src/chrome.css`
- Hash route constants and external URLs: `src/siteLinks.js`
- React mount: `src/main.jsx`
- HTML shell: `index.html`
- Dependencies and scripts: `package.json`
- Vite, Tailwind, Figma Make plugins, build behavior: `vite.config.js`
- Site title, description, language, robots, accessibility flags: `.figma/make/site.json`
- Project usage notes and section IDs: `README.md`
- Prior design rationale and verification notes: `DESIGN-REVIEW.md`

## 16. Safe change workflow for a future agent

1. Read this document first.
2. Confirm the target route and whether the desired change is content, layout, responsive behavior, interaction, asset, or shared chrome.
3. Inspect the target JSX file and its CSS file together.
4. Check late overrides at the bottom of `src/index.css` before assuming an earlier rule is effective.
5. Preserve hash-route formats and section IDs unless a route migration is intentional.
6. Preserve reduced-motion behavior for any new animation.
7. Restore/verify Git LFS media before judging visuals.
8. Run `npm run build` after changes.
9. Test the relevant hash route and nested section link.
10. Check desktop, tablet, and mobile widths.
11. Do not commit or push unless the user explicitly asks for that operation.

## 17. Current audit conclusion

The repository is a polished, editorial, dark-cinematic React marketing site with a shared Digikore visual system. The architecture is straightforward: one `App` hash router, three page components plus the dubbing view embedded in `App`, shared SiteChrome, and page-specific CSS. The strongest design identifiers are the Manrope/Playfair/DM Mono pairing, black/blue-black surfaces, orange interaction accent, hairline borders, oversized tightly tracked headlines, film-still imagery, muted video treatments, and restrained technical metadata.

The main operational caveat is not the React code: the checkout lacks the actual Git LFS binary assets. Any future visual change should first ensure the LFS objects are available, otherwise the application may build while showing invalid media at runtime.
