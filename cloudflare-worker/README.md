# White Rose Clinic — deployed Cloudflare Worker source

**Snapshot:** 2.4.5  
**Worker:** white-rose-clinic  
**Live:** https://white-rose-clinic.foadbarzin.workers.dev  
**Branch:** main

The exact deployed source is committed in this repository as:
- `cloudflare-worker/index.js` — 84,956 characters
- `cloudflare-worker/assets.js` — 303,005 characters

The large source files are also preserved as sequential UTF-8 groups under `cloudflare-worker/source-groups/` so the source can be reconstructed and audited without loss.

Run `npm run assemble:worker` to reconstruct both files under `build/worker/`. The script verifies exact expected lengths, Worker version and UI version label. GitHub Actions runs this check on every push to main and on pull requests.

## Mandatory Git process
1. Check and pull latest `main` before editing.
2. Keep source, CHANGELOG and docs in the same change.
3. After successful Cloudflare deployment, commit the exact deployed source to `main`.
4. Verify GitHub source and deployed Worker version match.
5. Never commit D1 exports, customer backups, passwords, API keys, Telegram tokens or secrets.

A deployment is not fully recorded until its exact source and release notes are committed.
