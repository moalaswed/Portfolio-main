# MAS Tech

The website of MAS Tech, a small software studio in Tripoli, Libya. Built with Next.js, TypeScript, Tailwind CSS and shadcn/ui.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Static export and Cloudflare Pages

```bash
npm run build
```

The generated site is in `out/`. Connect the GitHub repository to Cloudflare Pages and use these settings.

| Setting | Value |
|---|---|
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `out` |

The `functions/` directory provides the contact form endpoint on Cloudflare Pages. Set `RESEND_API_KEY` and `CONTACT_EMAIL` as Pages environment variables for the function. Set `NEXT_PUBLIC_SITE_URL` to the full public site URL before building for link previews. The contact form requires the Pages function, so it will not send mail when serving `out/` with a plain static server or running only `next dev`.

Language selection is saved in the visitor's browser. The static HTML and page metadata default to English.

## Edit the content

Texts and services in English and Arabic are in `src/config/dictionaries.ts`. Projects, technologies and contact links are in `src/config/site.config.ts`. A contact link left empty is hidden, and an empty project list removes Work from the navigation.
