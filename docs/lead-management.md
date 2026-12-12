# Lead management and private JSON architecture

Private JSON is implemented locally following the owner’s Phase 04 approval. Hostinger account verification and Vercel Blob production migration remain separate operational actions. The operator route is **https://equbalmaths.com/submissions**. The [Phase 03 runbook](PHASE-03-RUNBOOK.md) records the earlier Blob implementation.

## Private JSON persistence

Use a private consolidated JSON store at a server-configured absolute path outside the application checkout, Hostinger `hbuilds/`, `public_html/`, `public/` and build outputs. The deployed application must never seed or overwrite live data. Git may contain an empty schema/template only. Do not add a database.

Before cutover, verify on the exact Hostinger plan that the chosen directory is writable, persistent across deploy/restart/rollback, inaccessible from HTTP/static routes, and supports the required locking and atomic replacement semantics. If not, change the storage design before implementation.

Validate each submission with Zod, assign a unique lead ID and UTC accepted timestamp, enforce idempotency and persist before returning success or notifying n8n. Use a cross-process lock, safe concurrent updates, atomic write/replace and durable flush appropriate to the filesystem. Include schema version and separate immutable intake facts from mutable notification state. A retry with the same idempotency key and payload returns the prior outcome; a reused key with different data returns a conflict.

Bootstrap an empty store only during explicit initial setup. If an established production store is missing or malformed, surface an operator-visible recovery error; never silently recreate it. Isolate development, preview and production files, secrets, test leads and webhook destinations. Keep private records out of Git, previews, public assets, client bundles, logs and analytics.

## Intake and n8n delivery

1. Validate request body, schema, origin where relevant and rate limit. Commit the private record before any success response or webhook attempt.
2. Return only a minimal confirmation. A stored lead without a confirmed notification state remains pending; a timed-out form can safely retry with the same idempotency key.
3. Use a bounded scheduled Node.js job or equivalent protected mechanism to process due notifications in small batches. Verify Hostinger cron availability, UTC scheduling, runtime limit, secret loading, overlap behavior and monitoring on the actual account.
4. Call the configured authenticated n8n webhook over HTTPS with only required fields and the unique lead ID. Record attempts, timestamps, next retry and safe reason category. Retry transient errors with bounded backoff and jitter; expose terminal errors for authorized operator recovery.
5. Deduplicate by lead ID in n8n before side effects. A webhook acknowledgement means n8n accepted the event, not that a WhatsApp message was delivered. Keep data safely stored if notification fails. Do not send a synthetic event to the real webhook without separate release authorization.

## Dashboard and private exports

| Area | Required behavior |
| --- | --- |
| Login and session | Strong server-only secret, server validation, rate limiting, secure revocable session and logout. Authenticate every page, API and export request. |
| Listing/search | Paginated list with stable timestamp/ID ordering and bounded search over agreed fields and notification states. |
| Asia/Kolkata dates | Accept exact local `YYYY-MM-DD` start and inclusive end, validate range, convert to UTC half-open bounds `[start, next-day-after-end)`, display in Asia/Kolkata and keep export/filter parity. |
| CSV | Same filters/order as the dashboard; correct quoting and formula-injection neutralization, including whitespace/prefix cases; private no-store attachment. |
| Consolidated JSON | Provide only through an authenticated private endpoint/export. Validate schema and surface corruption or write errors; never expose the file via static hosting. |
| Delivery state | Show status, attempts and safe reason category. Restrict manual retry/recovery to authorized operators. |
| Privacy | Use noindex/no-store and prevent caching or indexing of dashboard, API and exports. Keep private fields out of analytics and browser logs. |

## Backups, migration and recovery

Owner must approve recovery-point and recovery-time targets, retention and lawful handling before implementation. Create frequent encrypted application-level snapshots in an off-server destination, with restricted access, manifest and integrity hashes. Monitor backup completion, test restore into an isolated path, verify record counts/IDs/hashes, and document who may restore. Host backups alone are insufficient.

Before migrating the current Vercel Blob records, inventory the authorized production records and notification states, export without changing source data, verify integrity, import to an isolated target, and rehearse rollback. The approved cutover must prevent split-brain writes and preserve IDs/idempotency. Do not restore a backup over newer records. Record any unavoidable recovery loss window. Deployment, restart and rollback must never overwrite the lead store.

See the [deployment runbook](deployment.md) for hosting and recovery.

## Implemented schema and API

`data/leads.json` is the empty version-1 template. The runtime document has `schemaVersion`, snapshot `updatedAt`, `leads[]`, `notifications{}` keyed by lead ID, and `operations{}` for expiring operator sessions, rate limits and worker progress. Private filesystem operations are centralized in [file-store.js](../lib/server/storage/file-store.js). Every write, including notification updates, uses the same exclusive lock and atomic replacement. A failed lock acquisition returns unavailable after a bounded wait. Orphan locks require the offline recovery procedure.

Each row stores `schemaVersion`, `id`, `idempotencyKey`, `parentName`, normalized `phone`, numeric `grade`, `board`, `message`, `consentVersion`, `source`, `createdAt`, `updatedAt`, `statusUpdatedAt` and `status`. UTC timestamps use ISO 8601. The client supplies a UUIDv4 idempotency key and the server generates a separate UUIDv4 lead ID. Only the first valid request creates a row. Reusing that key for changed fields returns HTTP 409.

Admission statuses are `new`, `contacted`, `interested`, `follow_up`, `enrolled`, `not_interested` and `invalid`. Notification state separately records attempts, last and next attempts, acceptance time, a safe error category and a lease. Historic records without admission status migrate as `new`. Historic unconfirmed delivery stays held for operator review.

| Request | Example and access |
| --- | --- |
| `POST /api/enquiry` | Trusted site origin and `Idempotency-Key` header. Example body `{"parentName":"Example Parent","phone":"9876543210","grade":7,"board":"CBSE","message":"","consent":true,"website":""}`. Returns `{"id":"…"}` and 201 for first storage or 200 for an identical retry. |
| `GET /api/enquiry/get` | Admin cookie. Example `?admission=interested&grade=7&board=CBSE&from=2026-12-01&to=2026-12-09&page=1`. Summary covers all enquiries. Returned rows reflect the filters and page. |
| `PATCH /api/enquiry/update` | Admin cookie and trusted origin. Example `{"id":"<UUIDv4>","status":"contacted"}`. Returns the updated record. |
| `GET /api/enquiry/export` | Admin cookie. Applies the same filters and exports every match. `?scope=all` downloads all rows. |
| `POST /api/auth/login` and `POST /api/auth/logout` | Same origin. Login accepts URL-encoded `password`. Both redirect to the correct operator page. |
| `GET /submissions/leads.json` | Authenticated attachment, with no-store and noindex. |

Previous intake and operator URLs continue to work. Conversion is enrolled enquiries divided by all enquiries, shown as a percentage in the authenticated dashboard. The application passes no enquiry payload to web analytics.

New enquiries may carry a `sourcePage` path when the browser supplies a same-origin referrer to a recognised page. Class 7 enquiries record `/class-7-maths-tuition`. The admissions link also preserves that attribution when it opens the standalone form. Earlier records keep their existing fields. Query strings and full URLs are not stored.


## Local paths and operational commands

| Location | Verified role |
| --- | --- |
| `data/leads.json` | Empty schema-v1 template used by explicit initialization. |
| `.local-data/leads.json` | Present in this workspace and ignored. Default local path when development has no override. |
| `scripts/`, `lib/server/`, `app/api/`, `app/submissions/` | Node operations, shared storage and notification logic, intake and authenticated operator routes. |
| `.env.example` | Safe variable names and defaults. The individual environment files containing values are excluded. |
| Hostinger persistent file | Set server-side with an absolute `LEADS_FILE_PATH` outside the application and web roots. Account path and persistence remain unverified. |

The intake, dashboard, export and job code use the same store resolver. `/submissions/leads.json` exports lead rows. An encrypted backup also includes the delivery states needed for recovery. Both Git and Vercel ignore definitions allow the empty template and exclude the development store, stray `leads.json` files, private env files and backup trees. This workspace has no Git metadata. The ignore patterns were tested in temporary Git repositories. Confirm the real repository index and history before release.

| Command | Required environment | Effect and failures |
| --- | --- | --- |
| `npm run leads:init` | `EQBAL_DATA_ENV`, absolute `LEADS_FILE_PATH` | Run once for a new authorised environment. Validates the template and publishes a new file exclusively. An existing destination, unsafe path or failed write exits nonzero. |
| `npm run leads:check` | Absolute `LEADS_FILE_PATH`, matching `EQBAL_DATA_ENV` | Validates path, permissions, JSON and record schema with read-only diagnostics. A missing file, invalid record or denied access exits nonzero. Run it as each process identity that needs access. |
| `npm run leads:retry` | `EQBAL_DATA_ENV`, absolute `LEADS_FILE_PATH`, `N8N_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET` | Scans a bounded batch and claims eligible notifications under the shared lock. Persists delivery updates and worker progress without changing admissions. The JSON output gives counts. Job-level failures exit nonzero. Webhook-level failures are recorded against the lead for scheduled retry or operator review. |
| `npm run leads:backup` | `EQBAL_DATA_ENV`, absolute `LEADS_FILE_PATH`, `LEADS_BACKUP_KEY`, optional `LEADS_BACKUP_RETENTION_DAYS` | Takes a consistent encrypted snapshot, verifies its SHA-256 and prunes expired local snapshots. The output gives the relative file name, record count and checksum. Failures exit nonzero. If retention failed after the snapshot was published, check the reported snapshot before retrying. |

Run from the project root using Node.js 24. These PowerShell commands create a separate synthetic workspace and verify the empty file.

```powershell
$env:EQBAL_DATA_ENV = 'local'
$env:LEADS_FILE_PATH = Join-Path ([IO.Path]::GetTempPath()) ('eqbal-manual-' + [Guid]::NewGuid() + '/leads.json')
npm run leads:init
npm run leads:check
```

After loading a loopback mock URL and its test secret into `N8N_WEBHOOK_URL` and `N8N_WEBHOOK_SECRET`, run `npm run leads:retry` against that synthetic store. After loading an isolated 32-byte base64 `LEADS_BACKUP_KEY`, run `npm run leads:backup`. To restore, keep `EQBAL_DATA_ENV=local` and the same key, set `$SnapshotPath` to the absolute encrypted file and `$IsolatedRestorePath` to a new absolute file outside the checkout, then run:

```powershell
npm run leads:backup -- --restore "$SnapshotPath" "$IsolatedRestorePath"
Get-FileHash -Algorithm SHA256 -LiteralPath "$SnapshotPath"
```

To inspect the configured local preview file with its existing private settings, use `node --conditions=react-server --env-file=.env.development.local scripts/checkLeads.js` from a fresh PowerShell session. Already exported values take precedence over the env file. The [deployment runbook](deployment.md#conditional-linux-commands) gives the equivalent commands for the approved Linux account.

### Concurrent operations

Each writer acquires the same exclusive `leads.json.lock` and re-reads the latest committed state before changing it. It flushes a restricted temporary file in the same directory and replaces the document with an atomic rename. On POSIX the parent directory is flushed too. Backup captures one validated snapshot under the same lock and then writes the encrypted copy. An occupied lock produces an error after about six seconds. Follow the [offline lock recovery procedure](deployment.md#lock-recovery-and-restore) for an orphan lock.

The retry worker uses a 45-second delivery lease, a six-second request timeout, and up to seven automatic attempts with exponential backoff, jitter and bounded `Retry-After`. Once acknowledged it skips the notification. The receiver still needs durable deduplication keyed by lead ID because a delivery can succeed remotely before its acknowledgement is committed locally.

### Phase 07 local verification

| Check | Result on Windows with Node.js 24 |
| --- | --- |
| 1–2 · Initialization | The fresh file matched schema v1. A second initialization refused to change a nonempty file. |
| 3–5 · Intake and dashboard | Five simultaneous HTTP enquiries survived. The dashboard read the same file and persisted a status change. Independent Node processes also committed without losing records. |
| 6–7 · Webhook failure and retry | The failed HTTP handoff left the lead intact. Two overlapping CLI retry jobs produced one successful handoff and an additional run skipped it. Admission status survived. |
| 8 and 13 · Exports and access | Authenticated CSV and JSON worked. Anonymous access to lead listing, exports and maintenance was rejected. The template was unavailable over HTTP. |
| 9–10 · Invalid and missing files | The health check reported corruption and a missing file without writing. In production mode, HTTP intake returned 503 and neither recreated the missing file nor overwrote the corrupt one. |
| 11 · Restart | A complete Next.js stop and start preserved all six IDs, the saved status and the existing admin session. |
| 12 · Backup and restore | A backup taken during overlapping retries verified by SHA-256 and restored all six records with their IDs and admission statuses. Additional checks preserved acknowledged delivery and held uncertain delivery. Retention removed an expired local snapshot. |
| Lock recovery | An isolated orphan lock caused a bounded wait and was left in place. Writes resumed after removing it with no other writer running. |

Evidence includes the unit suite, the production build and five enquiry Playwright tests, and separate synthetic process-restart and CLI checks. The hosted Linux permissions and persistence checks still require the actual Hostinger staging account.

## Authorized Blob cutover

Use the separate [deployment runbook](deployment.md) and protect all source credentials. From a trusted environment with the pinned dependencies installed, run `node --conditions=react-server scripts/migrateVercelLeads.js --inventory` with the approved source token and expected store ID. This produces count and checksum only. The workspace contains no verified production inventory.

For final export, quiesce intake and notification workers on the old deployment. Reconcile the authoritative Blob keys and archive and rerun inventory. Set `EQBAL_BLOB_EXPORT_AUTHORIZED=1` only for the authorized command, then run `node --conditions=react-server scripts/migrateVercelLeads.js --export /absolute/private/new/leads.json`. The script validates IDs and records, refuses an existing target, compares counts and hashes and preserves acknowledged delivery. Transfer the result only through the authorized private channel. Confirm counts and status preservation in the application before switching traffic. Keep Blob data and its deployment available until the owner accepts cutover. Roll back to code that can read the same JSON file. A rollback to the old Blob writer requires reconciling newer JSON writes before reopening intake.
