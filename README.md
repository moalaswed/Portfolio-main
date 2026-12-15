# MAS Tech

The website of MAS Tech, a small software studio in Tripoli, Libya: web & mobile apps, tech consulting. Built with Next.js, TypeScript, Tailwind CSS and shadcn/ui.

## Run it

```bash
npm install
cp .env.sample .env.local
npm run dev
```

Open http://localhost:3000. Use `npm run build` and `npm start` for a production build.

## Environment variables

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Sends contact form messages through Resend |
| `CONTACT_EMAIL` | Inbox that receives those messages |
| `NEXT_PUBLIC_SITE_URL` | Full site URL for link previews. Set it before building |

## Edit the content

All texts and services, in English and Arabic, are in `src/config/dictionaries.ts`. Projects, technologies and contact links are in `src/config/site.config.ts`. A contact link left empty is hidden, and an empty project list removes Work from the navigation.
