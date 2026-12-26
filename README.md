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
