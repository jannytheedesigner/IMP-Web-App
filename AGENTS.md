# Integrated Music Platform

Next.js App Router, React, TypeScript, Tailwind CSS v4, and static export for an offline music kiosk.

## Development and Build

- Start the app with `corepack pnpm dev`. The server uses `$PORT` when set; Next.js defaults to port 3000.
- Run `corepack pnpm build` to generate the static site in `out/`.
- Run `corepack pnpm preview` to serve the generated export locally.
- Run `corepack pnpm typecheck` and `corepack pnpm validate:catalogue` for Phase 1 checks.
- The documented toolchain is Node.js 22 and pnpm 10.34.3. Use Corepack if `pnpm` is not on `PATH`.

Start with task-relevant files below. Only follow imports or inspect other files when required.
- `app/` - Next.js routes and root layout
- `components/providers.tsx` - Client-side i18next provider
- `src/App.tsx` - Existing touchscreen interface retained during migration
- `src/index.css` - Global styling and Tailwind CSS v4 entrypoint
- `lib/catalogue/` - Zod catalogue schemas and validated data access
- `lib/i18n.ts` - English, Chichewa, and French i18next setup
- `content/data/` - JSON catalogue, artist, genre, and culture data
- `content/i18n/` - Localized JSON resources
- `public/images/` - Bundled local artwork; avoid remote assets and requests
- `next.config.ts` - Static export configuration
- `package.json` - Project scripts and dependencies
- Runtime: Next.js 16 and React 19
- Styling: Tailwind CSS v4 through PostCSS
- Build tooling: TypeScript 5.7+

Tailwind CSS v4 is configured through `postcss.config.mjs`. Keep the existing theme tokens in `src/index.css`, and add new global CSS there. Bundled local fonts are configured with `next/font/local` in `app/layout.tsx`.
All runtime media and locale data must be local. Do not add CDN fonts, remote images, analytics SDKs, or external network requests. Starter catalogue records are unlicensed and must remain excluded from playback until cleared.
# Integrated Music Platform

Next.js App Router, React, TypeScript, Tailwind CSS v4, and static export for an offline music kiosk.

## Development and Build

- Start the app with `corepack pnpm dev`. The server uses `$PORT` when set; Next.js defaults to port 3000.
- Run `corepack pnpm build` to generate the static site in `out/`.
- Run `corepack pnpm preview` to serve the generated export locally.
- Run `corepack pnpm typecheck` and `corepack pnpm validate:catalogue` for Phase 1 checks.
- The documented toolchain is Node.js 22 and pnpm 10.34.3. Use Corepack if `pnpm` is not on `PATH`.

## Project Structure

- `app/` - Next.js routes and root layout
- `components/providers.tsx` - Client-side i18next provider
- `src/App.tsx` - Existing touchscreen interface retained during migration
- `src/index.css` - Global styling and Tailwind CSS v4 entrypoint
- `lib/catalogue/` - Zod catalogue schemas and validated data access
- `lib/i18n.ts` - English, Chichewa, and French i18next setup
- `content/data/` - JSON catalogue, artist, genre, and culture data
- `content/i18n/` - Localized JSON resources
- `public/images/` - Bundled local artwork; avoid remote assets and requests
- `next.config.ts` - Static export configuration
- `package.json` - Project scripts and dependencies

## Dependencies and Styling

- Runtime: Next.js 16 and React 19
- Styling: Tailwind CSS v4 through PostCSS
- Build tooling: TypeScript 5.7+
- Formatting: oxfmt

Tailwind CSS v4 is configured through `postcss.config.mjs`. Keep the existing theme tokens in `src/index.css`. Bundled local fonts are configured with `next/font/local` in `app/layout.tsx`.

All runtime media and locale data must be local. Do not add CDN fonts, remote images, analytics SDKs, or external network requests. Starter catalogue records are unlicensed and must remain excluded from playback until cleared.
Tailwind emits utility classes in `@layer utilities`, and CSS outside any cascade layer overrides every layer regardless of specificity. Put global element styles, such as resets and defaults for `body`, headings, `button`, or `input`, inside `@layer base { ... }` so utility classes on those elements still apply. Tailwind's Preflight already applies `box-sizing: border-box`, removes default margins, and sets `font: inherit` on form controls, so do not repeat those rules.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
