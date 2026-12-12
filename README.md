# Integrated Music Platform

IMP is a web-based platform for discovering and playing Malawian music, artists and culture.

## Development

- Start the app with `corepack pnpm dev`. The server uses `$PORT` when set; Next.js defaults to port 3000.
- Run `corepack pnpm build` to generate the static site in `out/`.
- Run `corepack pnpm preview` to serve the generated export locally.
- Run `corepack pnpm typecheck` and `corepack pnpm validate:catalogue` for catalogue and TypeScript checks.

## Install on desktop

The production site is installable as a desktop app in supported browsers such as Chrome and Edge. Deploy the static export over HTTPS, open the site, then choose **Install Integrated Music Platform** from the browser's install icon or menu. The local development server is also installable on `localhost`.

## Project structure

- `app/` - Next.js routes and root layout
- `components/` - Interface components, screens and shared UI
- `content/data/` - Music catalogue, artist, genre and culture data
- `content/i18n/` - English, Chichewa and French locale resources
- `lib/catalogue/` - Catalogue schemas and validated data access
- `public/` - Bundled images, audio and interface assets
- `src/` - Main interface and global styles

Runtime media and locale data are bundled with the project. Starter catalogue records remain excluded from playback until cleared.
