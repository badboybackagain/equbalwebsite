# Equbal Classes website

The Next.js website and protected submissions dashboard for Equbal Classes.

## Run locally

Use Node.js 24 and npm. Create a private `.env.local` from `.env.example`. Set `EQBAL_DATA_ENV=local`, `SITE_URL=http://localhost:3000`, and `LEADS_FILE_PATH` to an absolute path for a new private JSON store. Set a random `SESSION_SECRET` and separate `PREVIEW_PASSWORD_HASH` and `SUBMISSIONS_PASSWORD_HASH` values. Generate each hash with `node scripts/hashAdminPassword.js` and pass the password on standard input from a hidden prompt.

Run these commands from the project root.

```sh
npm ci
node --conditions=react-server --env-file=.env.local scripts/initializeLeads.js
npm run dev
```

Run initialization once for a new store. The Coming Soon page opens the website after password verification. The dashboard at `/submissions` has its own sign-in. The preview has indexing disabled.

## Build and operate

Run `npm run lint` and `npm run build`. Use `npm start` for the Next.js runtime. See the [deployment runbook](docs/deployment.md) and [lead storage and API guide](docs/lead-management.md).

The repository carries the empty lead template. Configure a separate private runtime path for each environment and load credentials from protected environment settings. Student review files and unpublished review content stay outside the public repository. This checkout uses the bundled Space Grotesk font. Obtain [Satoshi](https://www.fontshare.com/fonts/satoshi) separately for authorised deployments under the [ITF Free Font License](https://www.fontshare.com/licenses/itf-ffl).
