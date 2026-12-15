This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Hostinger deployment

Use Node.js 24 with `npm ci`, `npm run build` and `npm start`. The website opens with its Coming Soon preview gate. Global noindex is controlled by `src/config/publication.js`. Sign in separately at `/submissions/login/` to access the dashboard.

The public pages are pre-rendered. The enquiry form, submissions dashboard and webhook delivery use the Node server. The app accepts three server environment settings, listed in `.env.example`. Public business details live in `src/config/site.ts`.

Set `LEADS_FILE_PATH` to the absolute path to EqubalMaths’ own private version-1 lead store outside the deployment and web root. Use directory mode 0700 and file mode 0600 on Hostinger. Store the existing admin scrypt verifier under the admin key in credentials.json beside the lead store, using the same private permissions. Add the preview scrypt verifier under a separate preview key in the same file. The two sign-ins issue separate sessions. With the existing path available in the shell, `npm run leads:check` validates the store and access without writing.

The other server settings are `N8N_WEBHOOK_URL` and `N8N_WEBHOOK_SECRET`. Use the external HTTPS endpoint in production and a loopback mock in development. The application uses the raw secret to construct the Bearer header.
