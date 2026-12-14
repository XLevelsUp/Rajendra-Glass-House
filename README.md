# Rajendra Glass House

Monorepo (npm workspaces) with two Next.js apps:

| App | Folder | Local | Production |
|---|---|---|---|
| Public website | `apps/marketing` | http://localhost:3000 | https://rajendraglasshouse.com |
| Admin panel | `apps/admin` | http://localhost:3001 | https://admin.rajendraglasshouse.com |

Each app is self-contained (its code lives in `src/`) so it can build from its own
root directory on Vercel. SQL scripts stay in `supabase/`.

## Getting started

```bash
npm install
cp apps/marketing/.env.example apps/marketing/.env.local   # fill in values
cp apps/admin/.env.example apps/admin/.env.local           # fill in values

npm run dev:marketing    # website on :3000
npm run dev:admin        # admin on :3001 (run in a second terminal)

npm run build:marketing
npm run build:admin
```

## Database types

Both apps keep a copy of `src/lib/supabase/types.ts`, and the copies must match.
Edit the admin copy, then:

```bash
npm run types:sync    # copy admin -> marketing
npm run types:check   # fails if the two copies differ
```

## How admin edits reach the website instantly

`/products` and `/services` on the marketing site use `revalidate = 0`, so they
read fresh data from Supabase on every request. Anything saved in admin shows up
on the next page load. The apps never call each other.

## Deploying on Vercel

Create two Vercel projects from this one repository:

| Setting | Marketing project | Admin project |
|---|---|---|
| Root Directory | `apps/marketing` | `apps/admin` |
| Framework | Next.js | Next.js |
| Domain | `rajendraglasshouse.com` | `admin.rajendraglasshouse.com` |
| Env vars | see `apps/marketing/.env.example` | see `apps/admin/.env.example` |

