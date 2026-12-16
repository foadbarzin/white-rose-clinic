# White Rose Clinic — deployed Cloudflare Worker source

**Source snapshot:** 2.4.5  
**Worker:** `white-rose-clinic`  
**Live URL:** https://white-rose-clinic.foadbarzin.workers.dev  
**Git branch:** `main`

## Source layout
The exact deployed source is stored in numbered UTF-8 fragments under `source-parts/` because the GitHub connector cannot transfer the large UI source as one request. The fragments are lossless and must be concatenated in numeric order.

- `source-parts/assets-001.txt` … `assets-026.txt` → `assets.js`
- `source-parts/index-001.txt` … `index-008.txt` → `index.js`

Run `npm run assemble:worker` to reconstruct both files under `build/worker/`. The assembly script verifies the version and the visible version label.

## Git policy
1. Pull/check the latest `main` before editing.
2. Keep the source snapshot, release notes, and docs in the same change.
3. After a successful Cloudflare deployment, commit the exact deployed source to `main`.
4. Verify GitHub's assembled source version and deployed Worker version match.
5. Never include D1 exports, customer backups, credentials, API keys, bot tokens, or secrets.

GitHub is the source-history record. A deployment is not considered fully recorded until its exact source and release notes are committed.
