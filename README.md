# mauriballes Website

Personal website for Mauricio Ballesteros, built with Vite and React.

The site is bilingual:

- `/` renders the English version.
- `/es` renders the Spanish version.

## Stack

- Vite 8.4 (bundled by Rolldown)
- React 19.3 with `@vitejs/plugin-react` 6.3
- Lucide React 1.87
- CSS

Dependency ranges live in `package.json`; exact versions are locked in `package-lock.json`.

## Requirements

- Node.js 26.14.0 (current LTS), with the npm that ships with it (11.x).

The version is pinned in `.node-version` (read by Cloudflare Pages, nvm, fnm, and others) and `.tool-versions` (asdf/mise). Keep both files in sync when you change it. Vite 8 itself needs Node `^20.19.0 || >=22.12.0`.

## Getting Started

Install dependencies:

```bash
npm ci
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

The build cleans `dist/`, runs `vite build`, then writes `dist/es/index.html` (see [Static Hosting Notes](#static-hosting-notes)).

Preview the production build:

```bash
npm run preview
```

## Updating Dependencies

```bash
npm outdated
npm install <package>@latest
npm run build && npm run preview
```

Check each package's release notes for breaking changes before bumping a major version, and commit `package.json` with `package-lock.json`.

## Project Structure

```text
website/
├── public/
│   └── logo.svg
├── scripts/
│   ├── clean-dist.mjs
│   └── create-es-route.mjs
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .node-version
├── .tool-versions
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Content

Most page content lives in `src/App.jsx` inside the `content` object:

- `content.en` for English.
- `content.es` for Spanish.

The app checks the current path and uses Spanish when the path starts with `/es`; otherwise it uses English.

## Static Hosting Notes

The production build generates:

- `dist/index.html`, served with `<html lang="en">`.
- `dist/es/index.html`, the same page with `<html lang="es">`.

This makes `/es` work on static hosts that serve folder indexes. For hosts with custom rewrites, rewrite `/es/*` to `/es/index.html` and everything else to `index.html`.

## Deployment

The site deploys to Cloudflare Pages automatically on every push to `main`:

- Build command: `npm run build`
- Output directory: `dist`
- Node.js version: taken from `.node-version`. Do not set a `NODE_VERSION` variable in the Pages project, because it overrides the file.
