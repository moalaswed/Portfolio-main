# MAS Tech

The website of MAS Tech, a small software studio in Tripoli, Libya. Built with Next.js, TypeScript, Tailwind CSS and shadcn/ui.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000. To preview the exported site and contact endpoint together, run `npm run preview`.

## Cloudflare Workers deployment

The site exports static files to `out/`. The Worker serves the contact endpoint and static assets using `wrangler.jsonc`. No OpenNext adapter is needed.

For a Git-connected Worker, use these build settings in Cloudflare Workers Builds.

| Setting | Value |
|---|---|
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Remove any OpenNext build or deploy command from the Cloudflare dashboard. Alternatively, run `npm run deploy` locally with a configured Cloudflare account.

Set `RESEND_API_KEY` and `CONTACT_EMAIL` as Worker runtime variables/secrets for the contact endpoint. Set `NEXT_PUBLIC_SITE_URL` to the full public site URL in the build environment for link previews. The email sender currently uses Resend's onboarding address, which is subject to Resend's recipient restrictions.

Language selection is saved in the visitor's browser. The static HTML and page metadata default to English.

## Edit the content

Texts and services in English and Arabic are in `src/config/dictionaries.ts`. Projects, technologies and contact links are in `src/config/site.config.ts`. A contact link left empty is hidden, and an empty project list removes Work from the navigation.
