# RF983 SENTINEL backend

This folder contains the first serverless backend foundation for the existing GitHub Pages dashboard.

## Architecture

- GitHub Pages: existing dashboard and owner-facing interface.
- Cloudflare Worker: API, scheduled triggers and future source adapters.
- Cloudflare D1: structured records for brands, sources, scan runs, findings, warning drafts and audit events.

## Important current status

This is a backend foundation, not an active internet scanner yet. The health/status routes are available after deployment. Scheduled triggers currently record a heartbeat marked as skipped; they do not crawl Google, YouTube, Instagram or WhatsApp. No platform connector credentials are included in source control.

## Cloudflare setup

1. Create a Cloudflare D1 database named `rf983-sentinel-db`.
2. Copy its database ID into `wrangler.toml`.
3. In this directory, run `npx wrangler d1 execute rf983-sentinel-db --remote --file=./schema.sql` for the initial schema, or migrate the schema into the configured migrations directory before using Wrangler migrations.
4. Set a long random owner token: `npx wrangler secret put ADMIN_API_TOKEN`.
5. Deploy from this directory with `npx wrangler deploy`.
6. Test `https://YOUR-WORKER.workers.dev/api/health` and `/api/v1/status`.

## API routes

- `GET /api/health`: public health check.
- `GET /api/v1/status`: aggregate database status.
- `GET /api/v1/scans`: latest scan run records.
- `POST /api/v1/scan`: owner-token-protected manual scan request placeholder.

## Security

Never place `ADMIN_API_TOKEN`, API keys or provider secrets in GitHub Pages JavaScript. Browser-side code is public. Future dashboard write operations must call the Worker and keep secrets server-side. Configure `ALLOWED_ORIGIN` to the exact published dashboard origin.

## Monitoring roadmap

1. Backend and database foundation.
2. Import the existing eleven brand profiles and official URLs.
3. Add permitted public-web discovery.
4. Add YouTube Data API adapter and quota-aware scheduling.
5. Add permitted Instagram/public-content options where eligible access exists.
6. Add WhatsApp public-channel monitoring only where supported and permitted.
7. Similarity scoring, deduplication, evidence snapshots and owner review.
8. Warning drafts, approval workflow and reporting.

Similarity is a lead, not proof of copying or infringement. Every finding must remain reviewable by the owner.
