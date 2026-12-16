# White Rose Clinic — deployed Cloudflare Worker source

**Snapshot:** 2.4.5  
**Worker:** white-rose-clinic  
**Live:** https://white-rose-clinic.foadbarzin.workers.dev  
**Branch:** main

The exact deployed source is stored losslessly as numbered UTF-8 fragments because the GitHub connector cannot upload the large UI source in one request.

- source-parts/assets-001.txt … assets-026.txt → assets.js
- source-parts/index-001.txt … index-008.txt → index.js

Run `npm run assemble:worker` to reconstruct both files in build/worker. The assembly script verifies the Worker version and UI version label.

## Mandatory Git process
1. Check and pull latest main before editing.
2. Keep source, CHANGELOG and docs in the same commit series.
3. After successful Cloudflare deployment, commit the exact deployed source to main.
4. Verify GitHub assembled version equals the live Worker version.
5. Never commit D1 exports, customer backups, passwords, API keys, Telegram tokens or secrets.

A deployment is not fully recorded until its exact source and release notes are committed.
