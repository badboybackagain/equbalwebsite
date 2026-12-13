# Equbal Classes website

## Hostinger deployment and recovery

Local implementation, 13 December 2026. Hostinger staging and public release need separate approval. Use Node.js 24 with npm ci, npm run build and npm start. The website requires a Node runtime for preview, enquiries and the dashboard.

## One-time setup

1. Confirm a private, persistent directory outside every release, web root and checkout. On Linux use the runtime account as owner, directory mode 0700 and file mode 0600. Keep development, staging and production separate.
2. Set only LEADS_FILE_PATH (absolute path ending in /leads.json), N8N_WEBHOOK_URL (HTTPS in production) and N8N_WEBHOOK_SECRET (the Bearer secret checked by n8n). Use a loopback mock with npm run dev. Never test against a live workflow without approval.
3. For an empty new installation only, run npm run leads:init once with the path configured in the shell. This creates the file exclusively. Skip this step for existing data. Never run it on build, deployment, restart or rollback. Check for any existing enquiries elsewhere before cutover.
4. Privately transfer credentials.json alongside leads.json, outside the repository. It contains only two salted scrypt verifiers, one per role. Preserve the existing file to keep both passwords. For new credentials use node scripts/hashAdminPassword.js with each password supplied through hidden standard input. Do not include passwords in command history. Example format with placeholders only

```json
{"admin":"scrypt:<salt>:<digest>","preview":"scrypt:<salt>:<digest>"}
```

5. Run npm run leads:check with the same path. It validates lead data and permissions without writing. Verify both logins separately. HTTPS production mutations require the exact business origin in docs/business-information.json. A different staging origin needs explicit configuration before testing mutations. Development accepts localhost and 127.0.0.1 on the development port.

## Password-protected preview

Coming Soon stays enabled and all pages remain excluded from indexing. Each role uses a different eight-hour random session cookie. Only token digests and expiry information are stored in the operations map. Changing a verifier invalidates its sessions. Rate limits use shared budgets per action because forwarded client addresses are unverified. Intake allows eight new requests per ten minutes across visitors. Review this limit before opening to public traffic.

## Staging persistence proof

Use isolated synthetic data and a sandbox webhook. Record IDs and statuses. Verify repeat initialisation fails without modifying the existing file. Test concurrent submissions, private access, backups, interrupted notification handoff and manual retry. Confirm n8n deduplicates by lead ID. Redeploy, restart and roll back without running setup. Check permissions, IDs, statuses, both logins and exports each time. Verify both private files are inaccessible by URL. The runtime must support exclusive creation, locking, hard links, sync and atomic replacement.

## Lock recovery and restore

Manually copy the complete private leads.json to a secure location before maintenance. Dashboard CSV and JSON exports omit internal state. No scheduled backups or retries run. Inspect pending and failed notifications in the dashboard before retrying. Acknowledgement only confirms HTTP handoff.

If a file is missing or corrupt, stop writes and verify the configured path first. Preserve existing files. Only clear a stranded .lock after stopping every writer and confirming no active operation. Validate a manual copy in isolation with leads:check, reconcile newer records, and obtain approval before restoring. Do not initialise over lost data. No Hostinger persistence or backup coverage has been verified.
