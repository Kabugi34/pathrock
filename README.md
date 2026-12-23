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

## Structure

- `src/app/app.ts` — shared header, navigation and footer
- `src/app/pages/` — lazy-loaded Home, About, Gallery and Contact pages
- `src/styles.css` — shared design tokens, layout and responsive styles
- `public/` — static assets

Replace the sample Unsplash photography with approved company project images as they become available. Update the project portfolio copy and contact details from the company’s current records before publication.
