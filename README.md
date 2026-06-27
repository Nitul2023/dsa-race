# DSA Race

A competitive DSA tracker for a small friend group. Users sign in with GitHub, mark DSA questions as solved, track topic-wise progress, view a leaderboard, and race visually on an animated race track.

## Features included

- Next.js App Router + TypeScript
- Tailwind CSS responsive UI
- GitHub login with NextAuth
- Prisma + PostgreSQL schema
- Seed data for 20 DSA topics and a LeetCode-150-style starter question bank
- Dashboard with stats, topic progress, difficulty breakdown, weak topics, and recent activity
- Topics page with solve/unsolve action and custom question form
- Leaderboard page
- Animated race page with Framer Motion
- Friend profile page

## Setup

```bash
npm install
cp .env.example .env
```

Create a PostgreSQL database using Neon or Supabase and paste the connection string in `.env`.

Create a GitHub OAuth app and add these callback URLs:

```txt
http://localhost:3000/api/auth/callback/github
https://your-vercel-domain.vercel.app/api/auth/callback/github
```

Then run:

```bash
npx prisma migrate dev --name init
npm run seed
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Environment variables

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require"
NEXTAUTH_SECRET="generate-a-long-random-secret"
NEXTAUTH_URL="http://localhost:3000"
GITHUB_ID="your-github-oauth-client-id"
GITHUB_SECRET="your-github-oauth-client-secret"
```

For Vercel, set `NEXTAUTH_URL` to your deployed domain.

## Common npm ENOENT fix on Windows

If you see this error:

```txt
ENOENT: no such file or directory, lstat 'C:\Users\nitul\AppData\Roaming\npm'
```

Run PowerShell:

```powershell
New-Item -ItemType Directory -Force "$env:APPDATA\npm"
npm config set prefix "$env:APPDATA\npm"
```

Then retry:

```powershell
npx create-next-app@latest dsa-race
```

For this zip project, you only need:

```powershell
cd dsa-race
npm install
npm run dev
```

## Suggested build order

1. Make database connection work.
2. Run Prisma migration.
3. Seed topics/questions.
4. Test GitHub login.
5. Mark questions solved from `/topics`.
6. Check `/dashboard`, `/leaderboard`, and `/race`.

## Folder structure

```txt
app/
  api/auth/[...nextauth]/route.ts
  dashboard/page.tsx
  leaderboard/page.tsx
  login/page.tsx
  profile/[id]/page.tsx
  race/page.tsx
  topics/page.tsx
components/
lib/
prisma/
types/
```
