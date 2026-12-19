# Job Application Tracker

A full stack app for keeping track of job applications. You sign up, log in, and keep a private list of the jobs you applied to, with each one's status. The React site talks to an Express API, and the API stores everything in Supabase.

**Live site:** https://csc436project5site.vercel.app

**Live API:** https://csc-436-project5.vercel.app (try `/api/health`)

**Track:** A (Row Level Security), Gold tier

## Reading is private

You have to log in to see anything. Each user can only see, edit, and delete their own applications. Someone who isn't logged in gets nothing from the site, the API, or Supabase directly.

## How the data is protected

1. The site sends the logged in user's token with every request as `Authorization: Bearer <token>`.
2. The bouncer (`api/middleware/requireAuth.ts`) asks Supabase whose token it is before any `/api/applications` route runs. No token or a made up token gets a 401.
3. Every application's owner (`user_id`) comes from the verified token, never from the request body.
4. Track A: the API talks to the database as the logged in user (the publishable key plus their token), so the Row Level Security policies in `api/track-a-rls.sql` decide what each user can read and change. Another user's application looks like it doesn't exist, so the API answers 404.
5. The side door is closed too. Supabase's own data API with only the publishable key gets `permission denied`, and a logged in user going around the API still only reaches their own rows.

`api/attacker-test.http` runs all of these attacks with two test accounts.

## Project layout

```
api/    Express and TypeScript REST API
site/   React and Vite website
```

Each folder is its own Vercel project. The API's Root Directory is `api` and the site's is `site`.

## Environment variables

**API** (`api/.env`, see `api/.env.example`)

| Name | What it is |
|---|---|
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SECRET_KEY` | Secret key, only used to check tokens. Stays on the server |
| `SUPABASE_PUBLISHABLE_KEY` | Publishable key, used to query the database as the logged in user |
| `CORS_ORIGINS` | Websites allowed to call the API, comma separated, no slash at the end |
| `PORT` | Local port, defaults to 3000 |
| `TEST_A_EMAIL`, `TEST_A_PASSWORD`, `TEST_B_EMAIL`, `TEST_B_PASSWORD` | Local only. Two test accounts used by `attacker-test.http` and `requests.http` |

**Site** (`site/.env.development`, see `site/.env.example`)

| Name | What it is |
|---|---|
| `VITE_API_URL` | The API's base URL |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Publishable key, safe in the browser |

`VITE_` variables are built into the site and anyone can see them, so the secret key never goes in the site.

On Vercel, each project has its own variables. The live API's `CORS_ORIGINS` includes the live site's URL.

## Run it locally

You need Node 22.18 or newer and a Supabase project.

1. Clone the repo and install both ends:

   ```bash
   git clone https://github.com/chentavish/CSC436_Project5.git
   cd CSC436_Project5
   cd api && npm install && cd ..
   cd site && npm install && cd ..
   ```

2. In the Supabase SQL Editor, run `api/setup.sql`, then `api/track-a-rls.sql`.
3. Copy `api/.env.example` to `api/.env` and fill it in.
4. Copy `site/.env.example` to `site/.env.development` and fill it in.
5. Start the API:

   ```bash
   cd api
   npm run dev
   ```

   It runs at http://localhost:3000.

6. In a second terminal, start the site:

   ```bash
   cd site
   npm run dev
   ```

   Open http://localhost:5173, sign up, and add an application.

Other API scripts: `npm run typecheck` checks types, and `npm run types` regenerates `data/database.types.ts` after a table change.

## API endpoints

Every `/api/applications` route needs `Authorization: Bearer <token>`.

| Method | Path | What it does |
|---|---|---|
| GET | `/api/health` | Checks the server is running (no login needed) |
| GET | `/api/applications` | Lists your applications, newest first. Optional `?status=` and `?company=` filters |
| GET | `/api/applications/:id` | Gets one of your applications |
| POST | `/api/applications` | Adds an application. `company` and `role` are required |
| PATCH | `/api/applications/:id` | Updates part of one of your applications |
| DELETE | `/api/applications/:id` | Deletes one of your applications |

| Status | When |
|---|---|
| 400 | Missing or invalid fields, or a body that isn't valid JSON |
| 401 | No token, or a token that isn't valid |
| 403 | The database refused the change |
| 404 | The application doesn't exist or isn't yours |
| 500 | Something went wrong on the server |

## Free tier notes

- Vercel starts the API on demand, so the first request after it's been idle can take a second or more.
- Supabase's free plan pauses a project after a week of low activity. If every request returns a 500, resume the project from the Supabase dashboard.
- Login tokens last about an hour. If every request suddenly says 401, log in again.

## Built with

React, Vite, Express 5, TypeScript, Supabase (Auth, Postgres, and Row Level Security), and Vercel.