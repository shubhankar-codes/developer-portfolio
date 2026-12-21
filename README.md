# Shubhankar Mishra — Developer Portfolio

A single-page portfolio built with Next.js, React, TypeScript, and Lucide icons. The design uses custom CSS for its grid background, pastel accents, bold outlines, and responsive layouts.

## Run locally

Use Node.js 20.9 or newer and npm:

```bash
npm ci
npm run dev
```

Open the local URL printed by Next.js. The development server uses port 3000 by default and selects another available port if needed.

## Project structure

- `src/app/` contains the App Router page, root layout, metadata, fonts, and global styles. Keep the route tree here; a root-level `app/` directory takes precedence and causes Next.js to ignore `src/app/`.
- `src/components/` contains the navigation, hero, about section, and shared section heading.
- `src/data/profile.ts` contains the profile details and social links.
- `src/data/navigation.ts` contains the navigation links.
- `public/resume.pdf` is the downloadable résumé.

## Validation

```bash
npm run lint
npx next typegen
npx tsc --noEmit
npm run build
```
