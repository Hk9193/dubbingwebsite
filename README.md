# Digikore AI service website

This React, JavaScript, Tailwind CSS and Vite project contains two service pages. The default URL opens Lip Sync Dubbing & Localization.

## Run in VS Code

Use Node.js 22.12 or later. Open the extracted folder containing package.json in VS Code and run these commands in the terminal.

```sh
npm install
npm run dev
```

Use the address printed by Vite. With the default port, these links open the two pages directly.

- [AI Content Production](http://localhost:8443/#/ai-content-production)
- [Lip Sync Dubbing & Localization](http://localhost:8443/#/lip-sync-dubbing-localization)

The Services menu switches pages. Work and Contact jump to the relevant section of the current service. About, Blog and the consultation form use the studio’s existing external destinations.

## Production page

The hero, the four format illustrations and both layers of the storyboard comparison are original concept artwork. The comparison supports dragging, tapping, arrow keys, Home and End. The microdrama episode previews use local copies of the original Digikore thumbnails and link to the official production page. The stills, fonts and dubbing demo are included in the project.

Production section links use the form `/#/ai-content-production/section`. Available sections are `scene-study`, `work`, `founder`, `microdramas`, `adventure`, `advertising` and `contact`.

## Build and preview

```sh
npm run build
npm run preview
```

A production build is included in the dist folder for static hosting at the domain root. To edit the production page, start with src/ProductionPage.jsx and src/production.css. The shared header and footer live in src/SiteChrome.jsx and src/chrome.css.

The supplied dubbing gallery uses one shared demo video across its original six previews. Font licenses are in src/assets/fonts.
