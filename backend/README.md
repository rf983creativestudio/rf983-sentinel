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
3. In this directory, run `npx wrangler d1 migrations apply rf983-sentinel-db --remote` to create the database tables.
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

## YouTube connector activation

1. In Google Cloud Console, create/select a project and enable **YouTube Data API v3**.
2. Create an API key for public-data access. Restrict the key to the YouTube Data API v3. Do not put the key in GitHub or browser JavaScript.
3. In Cloudflare, open the Worker → Settings → Variables and Secrets → Add secret. Use the name `YOUTUBE_API_KEY` and paste the key as the secret value.
4. Save and deploy the Worker.
5. A manual scan can then be requested with `POST /api/v1/scan` and the owner Authorization header. Scheduled scans run every six hours while the key is configured.
6. Review results at `GET /api/v1/findings`. Search results are possible matches only; the scanner does not decide infringement or contact creators.

The YouTube Data API currently documents a default limit of 100 `search.list` calls per day. This connector uses up to one search call per active brand per scan (currently 11) and does not paginate. Four scheduled scans per day therefore use up to 44 search calls, before manual runs. Monitor actual quota in Google Cloud Console. API quotas and provider policies can change.
