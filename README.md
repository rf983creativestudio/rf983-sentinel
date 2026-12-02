# RF983 SENTINEL

Intelligent brand protection and content monitoring workspace for RF983 PRODUCTIONS.

## Current MVP

A responsive static web application for manually documenting original creative works and potential unauthorised uses.

- Catalogue original music, video, logos, artwork, writing and other assets.
- Record potential matches, source URLs and review notes.
- Link findings to registered works.
- Track cases as Open, Reviewing or Resolved.
- Dashboard summary counts and responsive layout.
- Records persist in this browser using localStorage.
- Evidence index stores case links, source URLs, observed date/time, evidence type, file-name/reference and notes.
- JSON backups include works, cases, evidence index records and recent activity.

## Run locally

Open `index.html` in a modern browser or serve the repository root with a static web server.

## Publish with GitHub Pages

1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then save.
4. Wait for deployment; GitHub displays the site URL in the Pages settings.

## Data and privacy

This prototype stores records only in the current browser's localStorage. JSON backups can be exported/imported manually. Evidence records are an index only: original files are not uploaded or stored by this app. Data is not uploaded, synced or encrypted by this app. Clearing browser site data can erase it. Do not enter passwords, API keys, confidential evidence or sensitive personal information. Keep independent secure backups.

## Important scope limits

The current version is a manual record-keeping tool. It does not crawl the internet, monitor social platforms, automatically detect copies, establish ownership, determine infringement, send legal notices or submit takedowns. A suspected match is only a lead requiring human verification. Use official platform reporting channels and seek qualified legal advice when appropriate.

## Roadmap

- Export/import backups.
- Secure evidence file storage (requires a private backend or carefully designed encrypted local storage).
- Lawful monitoring integrations using permitted provider APIs.
- Authenticated private backend before multi-device sync or sensitive evidence storage.
- Alerting based on reliable configured data sources.

Never commit API keys, access tokens, passwords or private credentials to this public repository.
