# Hostinger deployment and recovery

**Phase 07 · Hostinger persistence unverified.** The local application uses a private file. This workspace has no verified hPanel account configuration or production Blob inventory. This procedure requires separate staging and production authorisation.

## Password-protected preview

The site is currently locked in code. The Coming Soon page opens the website after password verification. Set the server-side `PREVIEW_PASSWORD_HASH` from the password hashing script. Unlocking uses the configured server-side session secret and the existing private lead store for sign-in throttling. Keep the store and session secret configured before staging review. The dashboard still uses its separate sign-in.

All page responses send a noindex header during the preview, robots.txt blocks all crawlers, and the sitemap remains empty. An old `RELEASE_PUBLIC=1` setting cannot lift the lock. The approved launch change later needs to lift the preview lock in `lib/seo/site.js` as well as update the deployment release setting.

## Account preflight

| Check | Documentation and evidence required |
| --- | --- |
| Plan and runtime | Hostinger documents managed Next.js on supported Web and Cloud plans and lists Node.js 24. In hPanel, confirm the selected plan, the Node 24 build and runtime selectors, and the availability of GitHub-based Node deployments. [Node app setup](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/) · [Runtime limits](https://www.hostinger.com/support/hostinger-node-js-limits-for-web-and-cloud-plans/) · [Node versions](https://www.hostinger.com/support/how-to-select-the-node-js-version-for-your-application/) |
| Paths and identities | Record the canonical checkout, runtime working directory, document root, release directories and their resolved targets. Identify the runtime, SSH and cron identities. Select a separate, private, stable directory with the same filesystem visible to every writer. Establish that the path is outside each checkout, build and web root, and verify that it survives the staging steps below. |
| SSH and cron | Verify SSH access on the selected plan and inspect **Advanced → Cron Jobs**. The published job quota varies by plan. The public Node cron guide gives no minimum interval, so verify the minimum hPanel accepts and actually runs. [SSH setup](https://www.hostinger.com/support/1583645-how-to-enable-ssh-access-in-hostinger/) · [Cron quotas](https://www.hostinger.com/support/1583765-how-many-cron-jobs-can-you-set-up-at-hostinger/) |
| Off-server recovery | Approve the independently managed encrypted destination, transfer frequency, retention, separate key custody, recovery-point and recovery-time targets, and responsible operator. Check the host's own backup coverage separately. [Hostinger backup downloads](https://www.hostinger.com/support/5981435-how-to-download-backups-at-hostinger/) |

Configure the approved private GitHub repository, staging branch and application root with the Next.js server runtime. Use the lockfile, `npm ci`, `npm run build` and `npm start` where hPanel exposes these settings. Route Handlers require a server runtime. Keep automatic production deployment gated until the staging and cutover checks are accepted.

Set server-only values in hPanel. Set `SITE_URL` to the exact HTTPS origin, `RELEASE_PUBLIC=0` for staging, `EQBAL_DATA_ENV=staging`, and the verified absolute `LEADS_FILE_PATH`. Configure independent `SESSION_SECRET` and `CRON_SECRET` values of at least 32 characters, `SUBMISSIONS_PASSWORD_HASH`, the 32-byte base64 `LEADS_BACKUP_KEY`, and an isolated HTTPS `N8N_WEBHOOK_URL` and `N8N_WEBHOOK_SECRET`. Use separate production values. To create the independent password hash, run `node scripts/hashAdminPassword.js` with the new password on stdin from a hidden prompt. Keep secrets out of Git, build logs and client environment variables. Redact query strings in access logs for dashboard and export routes. Configure `EQBAL_TRUSTED_CLIENT_IP_HEADER` only after confirming that the trusted proxy overwrites the selected header and direct access cannot bypass it.

## Conditional Linux commands

Run these from SSH **after hPanel and staging access establish the actual paths**. First set `EQBAL_APP_ROOT` to the resolved Node app root that contains `scripts/`, `EQBAL_NODE` to the absolute Node 24 binary and `EQBAL_CRON_ENV` to an absolute, mode-0600, server-only env file outside public and release directories. Give the env file the same `EQBAL_DATA_ENV` and `LEADS_FILE_PATH` as the corresponding runtime, plus the credentials each job needs. The account paths are still unknown.

```sh
cd -- "${EQBAL_APP_ROOT:?set the confirmed app root}" || exit 1
"${EQBAL_NODE:?set the confirmed Node binary}" -v
test -r "${EQBAL_CRON_ENV:?set the confirmed env file}" || exit 1
umask 077

# Once, for a new authorised staging store, or a new production store after inventory approval
"$EQBAL_NODE" --conditions=react-server --env-file="$EQBAL_CRON_ENV" scripts/initializeLeads.js

# Routine checks and operations
"$EQBAL_NODE" --conditions=react-server --env-file="$EQBAL_CRON_ENV" scripts/checkLeads.js
"$EQBAL_NODE" --conditions=react-server --env-file="$EQBAL_CRON_ENV" scripts/retryNotifications.js
"$EQBAL_NODE" --conditions=react-server --env-file="$EQBAL_CRON_ENV" scripts/backupLeads.js
```

Use the health check for established environments. Initialization validates the checked-in template and refuses an existing file. If Blob inventory finds live records, follow the [authorised cutover](lead-management.md#authorized-blob-cutover). Include a real-path and effective-access check under the runtime and cron identities. On Linux the lead directory and file require owner-only permissions, typically `0700` and `0600`. A directory outside Git could still be removed by release or hosting operations. The staging proof below is required.

## Cron and encrypted recovery copies

Node cron runs in UTC, stops a job after 30 minutes and runs one command of up to 255 characters, without a literal percent sign. Cron does not inherit app env values. A short, private shell wrapper can load the confirmed values and set the working directory before executing the Node command above. If the Node form requires its prefilled executable, confirm its version, current directory and absolute script paths by running the read-only check. If it cannot run the scripts against the runtime store, use a supported custom job with the wrapper. The existing protected HTTPS endpoints are another option when SSH jobs cannot reach the runtime file. Use the `Authorization: Bearer` header with a protected client configuration file. [Hostinger Node cron](https://www.hostinger.com/support/how-to-run-cron-jobs-for-node-js-websites-at-hostinger/) · [Custom cron setup](https://www.hostinger.com/support/1583465-how-to-set-up-a-cron-job-at-hostinger/)

Proposed UTC schedules, subject to the selected plan, are retry every five minutes (`*/5 * * * *`) and backup hourly (`0 * * * *`). Monitor completion and retry backlog. The CLI verifies the ciphertext SHA-256 after writing. Configure an approved independent system to pull the encrypted `backups/` tree over restricted SFTP or SSH. Copy the associated SHA-256 from operator output, compare with `sha256sum` on the destination and regularly test an isolated restore. Keep the decryption key separately. CLI retention defaults to 14 days (configurable from 1 to 365). If scheduling backups over HTTPS instead, arrange equivalent pruning because the endpoint only creates a snapshot. An independent transfer and restore remain release requirements.

## Staging persistence proof

1. Use an approved staging app, its own private file and a sandbox webhook. Deploy baseline GitHub revision **S0** and record the resolved checkout, app root and store path. Initialize the staging file once. Run `leads:check` and submit synthetic lead **A**. Set A to `contacted`. Record its ID and status from the authenticated JSON export.
2. Redeploy from the staging GitHub branch to **S1**. Confirm S1 is active. Confirm A's ID and status survived, then submit lead **B** and set it to `interested`. Save the two IDs and statuses. Commit and deployment checks use staging only.
3. Redeploy to **S2**. Verify the same file path, both IDs and both statuses, and that CSV and JSON agree. Test concurrent submissions and a webhook failure followed by sandbox retry. Record any third lead IDs too.
4. In hPanel use **Website Dashboard → ⋮ next to Redeploy → Restart**. Wait for the runtime to return, then verify the same records and make a fresh status update.
5. In **Deployments → Roll back**, select compatible **S1**. It must still show A, B and every later lead, including the status changed after restart. Submit another synthetic lead and verify that it writes to the same file. This rollback switches application code while retaining the live shared file. [Restart controls](https://www.hostinger.com/support/how-to-deploy-a-node-js-website-in-hostinger/) · [Redeploy and instant rollback](https://www.hostinger.com/support/how-to-redeploy-a-node-js-application/)
6. Run the read-only check from cron, then run the retry job against a due staging notification. Observe the same lead ID in the staging dashboard and sandbox receiver. Run the backup job. Verify its expected count and digest and restore it to a new isolated file. Recheck after a further deployment if the cron app path moved.
7. Verify private export endpoints require authentication and the public web root contains no private lead files. In a staging maintenance window, present a missing file and then a malformed file. Confirm the form returns unavailable, no empty file is created, and a recovered staging file becomes accessible again. Record timestamps, revisions, identities, file/dir modes, safe command output and the synthetic proof. Check the selected filesystem supports secure cross-process lock creation, same-directory rename, directory sync and exclusive hard-link initialization before release.

## Lock recovery and restore

An interruption may leave `leads.json.lock` and a temporary file. Preserve the lead file and diagnose disk, ownership and permissions. Stop the app, cron and maintenance scripts and confirm all writers exited before an authorised operator removes an orphan lock. Its age alone is insufficient. Resume operations only after the storage check passes.

For a recovery drill, use `EQBAL_DATA_ENV=local`, your protected backup key and a new absolute destination outside the app. The command accepts an encrypted snapshot and a fresh file path as arguments.

```sh
EQBAL_DATA_ENV=local "$EQBAL_NODE" --conditions=react-server --env-file="$EQBAL_CRON_ENV" scripts/backupLeads.js --restore "$EQBAL_SNAPSHOT" "$EQBAL_NEW_LEADS_FILE"
```

Compare the restored IDs, counts, admission statuses and acknowledged deliveries using the isolated app. Unconfirmed notifications are held for manual review. Reconcile any newer leads before an authorised production configuration change. Production traffic, live migration, credentials, webhook activation and cron remain separately authorised.
