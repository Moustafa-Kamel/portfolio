# Moustafa Ahmed Kamel — Developer Portfolio

A personal portfolio for a junior software engineer in Egypt. It presents selected web projects, technical skills, education, and contact information.

## Features

- Dark and light themes with a saved preference.
- Responsive navigation, an interactive portrait, and project cards with expandable technology lists.
- A downloadable CV, email copying, and links to public profiles and projects.

## Technology stack

Next.js 16 with the App Router, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, and Lucide React. Turbopack processes the styles through the loader in `next.config.ts`.

## Local setup

Use Node.js 22.13 or later and npm. Run these commands from the project root. Installation and the first build need network access for npm packages and the Geist fonts.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks and production

```sh
npm run lint
./node_modules/.bin/tsc --noEmit
npm run build
npm run start
```

The production server serves the completed build at the same local address.

## Accessibility and responsive design

The layout adapts from phones to wide screens. It supports keyboard navigation, visible focus, a skip link, touch input, and reduced motion. Preview dialogs support Escape and return focus to the opening control.

## Interactive previews

The five previews run locally with sample data. Try searching fictional clients in Case Tracker, managing a FreshCart cart, saving a Social App post, comparing planets in COSMOS, or filtering and saving meals in NutriPlan. Preview actions stay in the browser and do not affect live accounts.
