# IMP Backend System Structure

## 1. Purpose and scope

This document proposes a Laravel REST API backend for the Integrated Music Platform (IMP). It replaces frontend-owned catalogue and culture data with server-managed records while keeping the existing Next.js application focused on presentation and interaction.

The backend is the source of truth for:

- Tracks, artists, albums, genres, and their relationships.
- Culture articles and the music-source directory.
- Localized catalogue and editorial content.
- Audio and artwork media metadata and controlled delivery.
- Editorial publication and track-rights approval.
- Staff accounts, roles, and administrative audit history.

The frontend continues to own layout, interface components, bundled fonts, icons, and interface translations. Short-lived playback queues and playback position can remain in the browser; they do not need to be persisted unless a later product requirement calls for accounts or cross-device listening.

## 2. System boundaries

```text
Visitor browser
  ├─ Next.js UI: navigation, rendering, search input, player controls
  ├─ Calls public, versioned JSON API
  └─ Requests an authorized audio playback URL when a visitor presses Play

Laravel API
  ├─ Public catalogue and culture endpoints
  ├─ Staff-authenticated administration endpoints
  ├─ Rights and publication policy enforcement
  ├─ Database: relational records and translations
  └─ Private media storage: audio, artwork, and rights evidence
```

The browser must not contain database credentials, storage credentials, or a privileged API token. Public catalogue endpoints are intentionally public; staff write operations require authentication and authorization.

## 3. Core behavior

### Public catalogue

- Only published records appear in public catalogue responses.
- Tracks are playable only when the track is published, non-explicit, and has an approved, currently valid rights clearance.
- A source website or a `track_sources` record is provenance information; it is **not** evidence of permission to stream a recording.
- Public endpoints never return draft/unpublished records, rights evidence, internal notes, or private storage paths.
- Search, genre filters, artist filters, featured selection, and pagination are performed by the API, not by downloading the complete catalogue into the browser.

### Playback and media

1. The frontend fetches track metadata without receiving a permanent audio storage path.
2. When playback is requested, it asks the API for that track's playback resource.
3. The backend re-checks publication, explicit-content, and rights-clearance rules at playback time.
4. If allowed, the backend issues a short-lived signed URL to private object storage or streams the file through a range-request-capable endpoint. The implementation must support seeking and must not expose permanent private storage URLs.
5. If approval expires or is revoked, new playback requests are denied immediately. Previously issued signed URLs should have a short expiry.

### Content administration

- New records start as `draft`; they are not visible publicly.
- Editors can create and edit catalogue records and submit them for review.
- Publishing a record requires valid relationships and required metadata.
- A rights reviewer explicitly approves clearances. Importing a legacy `licenseStatus`, finding a song on a source website, or having an audio file does not automatically grant approval.
- Deletion is normally a soft delete/archive operation to preserve relationships and audit history.
- Every administrative create, update, publish, rights decision, and delete is recorded in an audit log.

### Localization

Support the current locales `en`, `fr`, and `ny` (Chichewa). Store the canonical/default text on each content record and store alternate text in translation tables. Resolve a request in this order:

1. Requested locale, if a translation exists.
2. English (`en`).
3. The record's canonical text.

Interface labels can continue using the frontend's existing interface translation resources. This backend localization applies to catalogue and editorial content.

## 4. Database structure

Use MySQL or PostgreSQL with foreign keys, indexes, transactions, and UTF-8/`utf8mb4`. Internal numeric primary keys are acceptable; expose stable slugs as public resource identifiers. Slugs must be unique, URL-safe, and unchanged when a display name is edited.

| Table | Important fields and constraints |
|---|---|
| `users` | `id`, `name`, unique `email`, `password`, `is_active`, `last_login_at`, timestamps. Staff accounts only; no public visitor account is required for v1. |
| `roles` | `id`, unique `name` (`admin`, `editor`, `rights_reviewer`), `description`. |
| `role_user` | `user_id`, `role_id`; unique pair. Use Laravel policies/gates for authorization. |
| `locales` | `code` primary key (`en`, `fr`, `ny`), `name`, `is_active`, `is_default`. Seed these supported locales. |
| `artists` | `id`, unique `slug`, `name`, nullable `description`, nullable `image_media_asset_id`, `status` (`draft`, `in_review`, `published`, `archived`), `created_by`, timestamps, `deleted_at`. |
| `artist_translations` | `artist_id`, `locale_code`, translated `name`, nullable `description`; unique (`artist_id`, `locale_code`). |
| `albums` | `id`, unique `slug`, `title`, nullable `release_year`, nullable `cover_media_asset_id`, `status` (`draft`, `in_review`, `published`, `archived`), timestamps, `deleted_at`. An album is optional for a track. |
| `album_translations` | `album_id`, `locale_code`, translated `title`; unique (`album_id`, `locale_code`). |
| `genres` | `id`, unique `slug`, `name`, nullable `description`, `color` (validated `#RRGGBB`), `sort_order`, `status` (`draft`, `in_review`, `published`, `archived`), timestamps, `deleted_at`. |
| `genre_translations` | `genre_id`, `locale_code`, translated `name`, nullable `description`; unique (`genre_id`, `locale_code`). |
| `tracks` | `id`, unique `slug`, `title`, nullable `album_id`, `language_code` (ISO code; allow `und` for unknown), nullable `release_year`, `duration_seconds` (`DECIMAL(8,3)` to preserve source precision), `is_explicit`, `is_featured`, `editorial_status` (`draft`, `in_review`, `published`, `archived`), required `audio_media_asset_id`, nullable `cover_media_asset_id`, `created_by`, timestamps, `deleted_at`. Index publication, featured, year, and foreign-key columns. |
| `track_translations` | `track_id`, `locale_code`, translated `title`, nullable `description`; unique (`track_id`, `locale_code`). |
| `track_artists` | `track_id`, `artist_id`, `credit_role` (`primary`, `featured`, `contributor`), `sort_order`; unique (`track_id`, `artist_id`). Require exactly one primary artist before publishing. |
| `track_genres` | `track_id`, `genre_id`, `sort_order`; unique (`track_id`, `genre_id`). A track may have multiple genres. |
| `media_assets` | `id`, `kind` (`audio`, `image`, `document`), `disk`, private `path`, `mime_type`, `size_bytes`, `sha256`, `visibility`, nullable `uploaded_by`, timestamps. Unique (`disk`, `path`). Never return private paths to public clients. |
| `rights_clearances` | `id`, `track_id`, `status` (`pending`, `approved`, `rejected`, `revoked`), `rights_holder`, `license_type`, `territory_code` (or an explicit `*` for worldwide), `valid_from`, nullable `valid_until`, nullable `evidence_media_asset_id`, `submitted_by`, nullable `reviewed_by`, nullable `reviewed_at`, internal `notes`, timestamps. Keep evidence and notes private. |
| `culture_items` | `id`, unique `slug`, `title`, `category` (`instrument`, `dance`, `language`, `history`), `summary`, `body`, `sort_order`, `status` (`draft`, `in_review`, `published`, `archived`), timestamps, `deleted_at`. |
| `culture_item_translations` | `culture_item_id`, `locale_code`, translated `title`, `summary`, and `body`; unique (`culture_item_id`, `locale_code`). |
| `music_sources` | `id`, unique `slug`, `name`, `url`, `description`, `sort_order`, `is_active`, timestamps. Validate `url` as HTTPS. |
| `music_source_translations` | `music_source_id`, `locale_code`, translated `name` and `description`; unique (`music_source_id`, `locale_code`). |
| `track_sources` | `track_id`, `music_source_id`, nullable `source_url`, nullable `checked_at`, nullable internal `notes`; unique pair or unique (`track_id`, `music_source_id`, `source_url`). This table records discovery/provenance only and must never approve rights. |
| `audit_logs` | `id`, nullable `user_id`, `action`, `subject_type`, `subject_id`, JSON `before`/`after` snapshots with sensitive fields excluded, `request_id`, timestamps. Append-only for application users. |

### Relationships

- Artist ↔ track is many-to-many through `track_artists`.
- Genre ↔ track is many-to-many through `track_genres`.
- Album → tracks is one-to-many.
- Content entities → translations is one-to-many, unique per locale.
- Track → rights clearances is one-to-many.
- Track → audio asset is required; cover assets are optional.
- Track ↔ music source is many-to-many through `track_sources`.

### Rights rule

Implement one shared `RightsClearanceService`/policy used by catalogue queries and playback authorization. Each approved clearance must attest that all rights required for IMP's intended use are covered; if the business later tracks individual rights separately, require approval of every required right. A track is playable only when all required rights are explicitly approved, the clearance applies to the deployment territory, and the current time falls within its validity period. If clearance requirements have not been configured or verified, fail closed and keep the track unavailable. If returned to staff, derive `license_status` as `licensed` for a current approval, `pending` for an unresolved review, and `unlicensed` when no qualifying approval exists. Public catalogue endpoints only return playable tracks. Rights records remain the source of truth.

## 5. Music source directory records

Seed these five directory entries as editable backend records. They are research/discovery sources, not proof of a track's license:

| Name | URL |
|---|---|
| Malawi-Music.com | `https://www.malawi-music.com/` |
| Malawi Sounds | `https://www.malawisounds.com/` |
| JustMalawi | `https://justmalawi.com/` |
| MalawiTunes | `https://malawitunes.com/` |
| Malawian Music | `https://music.malawian.com/` |

Store their descriptions in `music_sources` and translations where available. Do not crawl or scrape these sites as part of the backend.

## 6. REST API contract

Prefix all endpoints with `/api/v1`. Return JSON in UTF-8. Use stable slugs in public URLs, ISO-8601 UTC timestamps, and a consistent response shape.

### Public endpoints

| Method and path | Behavior |
|---|---|
| `GET /api/v1/health` | Liveness only; do not expose secrets, database credentials, or detailed infrastructure state. |
| `GET /api/v1/locales` | Return active locales and the default locale. |
| `GET /api/v1/genres?locale=en` | Published genres, sorted by `sort_order`, with optional playable-track counts. |
| `GET /api/v1/artists?locale=en&page=1&per_page=24&q=` | Paginated published artists; search by name. |
| `GET /api/v1/artists/{slug}?locale=en` | One published artist and localized text. |
| `GET /api/v1/artists/{slug}/tracks?locale=en&page=1` | Paginated playable tracks credited to that artist. |
| `GET /api/v1/tracks?locale=en&genre=&artist=&featured=&q=&sort=&page=1&per_page=24` | Paginated, playable tracks only. Validate filters and allowlist sort values. |
| `GET /api/v1/tracks/{slug}?locale=en` | Public metadata for a currently playable track only. |
| `GET /api/v1/tracks/{slug}/playback` | Re-check authorization and return a short-lived signed playback URL (or a protected streaming response). Support HTTP Range requests if the API streams audio. |
| `GET /api/v1/culture-items?locale=en&category=` | Published, localized culture items, optionally filtered by category. |
| `GET /api/v1/culture-items/{slug}?locale=en` | One published culture item. |
| `GET /api/v1/music-sources?locale=en` | Active directory sources ordered by `sort_order`; links are user-initiated external links. |

All list endpoints must paginate. Set a default `per_page` of 24 and a hard maximum of 100. Return filters and counts only when useful; do not return all tracks in an unbounded “bootstrap” response.

### Staff endpoints

Protect staff routes with Laravel Sanctum authentication and role/policy checks. Prefer secure, HTTP-only cookies for a same-site staff interface; use revocable, scoped tokens only where a separate trusted client requires them.

Suggested route groups:

- `POST /api/v1/admin/auth/login`, `POST /api/v1/admin/auth/logout`, `GET /api/v1/admin/auth/me`
- CRUD for `/api/v1/admin/tracks`, `/artists`, `/albums`, `/genres`, `/culture-items`, and `/music-sources`
- `POST /api/v1/admin/tracks/{slug}/submit-for-review`
- `POST /api/v1/admin/tracks/{slug}/publish`
- CRUD/review for `/api/v1/admin/tracks/{slug}/rights-clearances`
- `POST /api/v1/admin/media` for authenticated media uploads
- `GET /api/v1/admin/audit-logs` for authorized staff

Use Form Requests for validation, API Resources for serialization, Policies for authorization, Services for rights/publication rules, and database transactions for multi-record changes. Editors must not approve their own rights submissions unless an explicitly approved business policy permits it. Only admins manage staff roles.

### Example response

```json
{
  "data": [
    {
      "id": "ma-hit",
      "title": "Ma Hit (feat. Nepman)",
      "artists": [{ "id": "bandera-wa-chiyao", "name": "Bandera Wa Chiyao", "role": "primary" }],
      "genres": [{ "id": "hip-hop-urban", "name": "Hip-hop / Urban", "color": "#f0bf5b" }],
      "album": null,
      "language": "ny",
      "release_year": null,
      "duration_seconds": 176.496,
      "is_explicit": false,
      "is_featured": false,
      "cover_art_url": null
    }
  ],
  "meta": { "current_page": 1, "per_page": 24, "total": 1, "last_page": 1 },
  "links": { "first": "...", "last": "...", "prev": null, "next": null }
}
```

Do not include the playback URL in list responses. The playback endpoint returns it only after authorization succeeds.

### Errors

Use standard HTTP status codes and a predictable error body:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The submitted data is invalid.",
    "details": { "title": ["The title field is required."] }
  },
  "request_id": "..."
}
```

Use `401` for unauthenticated staff requests, `403` for insufficient permissions, `404` for missing or non-public records, `422` for validation failures, `429` for throttling, and `500` for unexpected server errors. Do not turn failed requests into successful empty catalogue responses.

## 7. Security, operations, and reliability

- Apply HTTPS in production, strict CORS allowlists, request validation, per-route rate limits, secure password hashing, and login throttling.
- Never rely on a frontend-hidden button for authorization. Enforce all permissions and rights rules on the server.
- Keep media private by default. Validate upload MIME type, size, extension, checksum, and storage key; do not trust a client-provided path.
- Use environment variables for database, storage, mail, and app secrets. Never commit production secrets.
- Add database indexes for slugs, publication status, foreign keys, locale lookups, and common track filters.
- Use a queue for expensive media inspection/transcoding if added; do not make catalog API requests wait on it.
- Cache public published catalogue responses with validators (`ETag`/`Last-Modified`) where safe. Do not cache admin responses, rights decisions, or playback authorization broadly.
- Log request IDs and operational errors without storing passwords, tokens, private rights documents, or unnecessary visitor data.
- Analytics are optional for v1. If listening events are later required, define a retention/privacy policy first; avoid storing raw IP addresses or persistent device identifiers by default.
- Provide automated database backups and a documented restore test before production launch.

## 8. Frontend migration plan

1. Create the Laravel service and schema without deleting the current frontend JSON files.
2. Build API Resources and tests for public visibility, pagination, locale fallback, rights filtering, and playback authorization.
3. Import existing catalogue records through an idempotent Artisan command with a dry-run/report mode. Resolve duplicate slugs and broken relationships before inserting.
4. Treat legacy license flags and source URLs as unverified import metadata. Keep imported tracks non-playable until a rights reviewer confirms their clearance.
5. Replace frontend imports from `content/data/*.json` with a typed API client configured by a public `NEXT_PUBLIC_API_BASE_URL`. Handle loading, empty, network-error, and retry states explicitly.
6. Move audio and artwork to backend-managed media storage; request playback authorization only when a visitor presses Play.
7. Verify the app against a staging API, then remove JSON catalogue files only after all required records and relationships are confirmed in the database.
8. Keep API and frontend deployments independently configurable, with production CORS restricted to the real frontend origin.

## 9. Ready-to-use Laravel implementation prompt

```text
Act as a senior Laravel backend engineer. Build the Laravel REST API for the Integrated Music Platform (IMP), a Next.js music discovery and playback frontend.

Before coding:
1. Inspect the repository, its existing catalogue schemas/data, package scripts, and documented conventions.
2. Verify the installed PHP/Laravel version and follow the official documentation for that version. Do not assume framework conventions from memory.
3. Implement the backend in a clearly isolated `backend/` directory unless the repository already has an established backend location. Do not rewrite or break the existing Next.js UI.

The frontend must stop bundling catalogue and culture data and instead consume this backend API. The backend is the source of truth for tracks, artists, albums, genres, culture items, localized content, music-source directory entries, media metadata, staff accounts, and rights clearance. Keep UI layout, fonts, icons, and interface-only translations in the frontend.

Implement:
- A versioned JSON REST API under `/api/v1`.
- Relational migrations, Eloquent models/relationships, factories, seeders, Form Requests, API Resources, Policies, Services, controllers, routes, and automated tests.
- Public endpoints for locales, genres, paginated artists, artist tracks, filtered/searchable paginated tracks, track details, culture items, and music sources.
- Staff-authenticated CRUD and review endpoints for catalogue records, media uploads, rights clearances, and audit history. Use Laravel Sanctum and role/policy-based authorization (`admin`, `editor`, `rights_reviewer`).
- English (`en`), French (`fr`), and Chichewa (`ny`) content fallback: requested locale, then English, then canonical record text.
- Pagination defaults of 24 and maximum 100; validate and allowlist sort/filter parameters.
- Consistent success, pagination, and error response formats; correct HTTP status codes; request IDs; explicit validation errors.
- Private media storage and an on-demand playback endpoint that supports short-lived signed URLs or secure range-capable streaming. Never expose permanent private storage paths or playback URLs in list responses.
- A shared server-side rights service. A track may be returned publicly/playable only when published, non-explicit, and covered by an explicitly approved, current rights clearance for the deployment territory. Re-check this rule when issuing playback access. Fail closed if clearance is missing, expired, revoked, or ambiguous.
- Audit logging for staff changes and rights decisions. Keep rights evidence and internal notes out of public API responses.
- HTTPS/CORS/rate-limit/security configuration through environment variables; no production secrets in source control and no privileged token in browser code.

Use these directory entries as editable seed records:
1. Malawi-Music.com — https://www.malawi-music.com/
2. Malawi Sounds — https://www.malawisounds.com/
3. JustMalawi — https://justmalawi.com/
4. MalawiTunes — https://malawitunes.com/
5. Malawian Music — https://music.malawian.com/
These are research links only. Do not scrape them, and never treat a source association as copyright or streaming permission.

Create an idempotent catalogue import command with dry-run mode for the existing JSON records. Preserve stable slugs and relationships, report invalid/duplicate records, and do not silently discard failures. Treat legacy `licenseStatus` values as unverified unless a human-approved clearance record and supporting evidence are explicitly provided; imported tracks must remain unavailable for playback until reviewed.

Add focused tests proving:
- Public endpoints exclude drafts, archived records, explicit tracks, and tracks without active approved rights.
- Playback authorization denies missing/expired/revoked rights and does not leak permanent storage paths.
- Valid tracks can be paginated, filtered by artist/genre/featured, searched, and localized with fallback.
- Editors cannot perform admin-only actions or approve rights they are not authorized to review.
- Invalid relationships, duplicate slugs, and malformed uploads return validation errors.
- Music-source records are returned publicly when active but never change a track's rights state.

Use transactions for multi-record updates, database constraints for uniqueness/relationships, eager loading to prevent N+1 queries, and explicit error handling. Do not add fake production catalogue content, web scraping, analytics, or unrequested user-facing features.

Deliver:
1. The complete backend implementation.
2. Setup and deployment instructions in the backend README, including environment variables and storage configuration.
3. A concise API endpoint reference with representative request/response examples.
4. Migration/import instructions and the test command.
5. A final report of files changed, checks run, assumptions, and any decisions requiring product/legal confirmation.

Do not claim the backend is complete unless migrations, tests, and the documented setup have been run successfully.
```
