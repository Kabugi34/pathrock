# Pathrock company website

An Angular 21 single-page company website for Pathrock General Builders & General Contractors Ltd. The visual system follows the supplied Figma reference with deep forest green, warm off-white and construction orange, with Tailwind CSS available alongside custom responsive styles.

## Requirements

- Node.js 24.11 or newer supported Node 24 release
- npm

## Local development

```sh
npm install
npm start
```

## Production build

```sh
npm run build
```

## Browser checks

```sh
npm test
```

The Playwright smoke checks build the production app and serve it locally, using Microsoft Edge installed on the machine. They cover independent routes, shared navigation, the mobile menu, local company image assets, contact links, the retained homepage hero, browser console errors, and overflow at phone, tablet and desktop widths.

## Structure

- `src/app/app.ts` — shared header, navigation and footer
- `src/app/pages/` — lazy-loaded Home, About, Gallery and Contact pages
- `src/styles.css` — shared design tokens, layout and responsive styles
- `public/` — static assets

The gallery and leadership portraits are taken from the supplied Pathrock company profile. The homepage hero retains its existing Unsplash background image. Update the project portfolio copy and contact details from the company’s current records before publication.
