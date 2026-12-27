# GitHub Learning Hub (trace)

Build. Learn. Grow. — Discover trending repositories, follow learning paths,
and explore your developer roadmap, all in one place.

Dark purple design with 8 pages: Home, Login, Trending, Categories,
Roadmaps, Learning & Courses Hub, Open Source Hub, and For You — plus
Explore (search + filters), repository dashboards, lessons with
mark-complete progress saved in the browser, and My Learning.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Stack

One Next.js app: React frontend pages + Next.js API routes
(`/api/repos`, `/api/repos/[slug]`, `/api/lessons/[slug]`).
Design artwork is cropped from the design images (`public/img/`,
embedded as data URIs in `lib/images.js`).

### Local Firebase Setup

Trace uses one shared Firebase project (`trace-b7c23`) for Authentication.
Each developer must create their own local `.env.local` file — it is
git-ignored, never committed, and pulling code does not download it.
Both developers use the same Firebase project configuration values, but
must never share or commit private credentials through Git.

1. Clone the repository.
2. Switch to the required development branch (for example `sameer`).
3. Install dependencies: `npm install`
4. Copy the template to `.env.local`:
   - Windows PowerShell: `Copy-Item .env.local.example .env.local`
   - macOS/Linux: `cp .env.local.example .env.local`
5. Get the Firebase Web App configuration for project `trace-b7c23` from
   Firebase Console → Project settings → Your apps → Web app.
6. Add all seven values to `.env.local`:
   `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`,
   `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`,
   `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID`,
   `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`.
7. Start the application: `npm run dev`

If any value is missing, the app shows a clear error naming the missing
variables and these setup steps. Restart the dev server after editing
`.env.local`.

### Production Firebase Setup

No deployment provider configuration (Vercel/Netlify/etc.) exists in this
repository, so configure whichever hosting platform you use manually:
add the same seven `NEXT_PUBLIC_FIREBASE_*` variables in the hosting
platform's environment settings. They must be present during the Next.js
production build (they are embedded into the client bundle at build time),
so after adding or changing them you must run a new production
build/deployment. A local `.env.local` is never uploaded automatically and
is not available on another PC or on the hosting platform.
