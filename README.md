# trace — Repository learning platform

Famous codebases, clearly mapped. Built with **Next.js (React frontend + API-route backend)**.
Black-and-white minimal theme with sidebar navigation, matching the design images.

## Run it
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Pages
- `/` Home — hero, 46% progress card, search, trending repositories, browse by category, developer learning roadmap, free courses, recently added
- `/explore` Explore — working search, Language/Difficulty/Learning checkbox filters, sort by most stars
- `/repo/react` React dashboard — stats, progress, continue learning, stages, repo path, roadmap (also works for other repos)
- `/lesson/usestate` Lesson — lesson list, code, linked-list section, source reference, mark complete
- `/my-learning` My learning — today's plan, pinned repositories, daily challenge, trending articles, active repositories, milestones

Progress (mark complete) is saved in the visitor's browser via localStorage (`lib/progress.js`), so it works the same locally and when deployed.

## Backend (Next.js API routes)
- `GET /api/repos?search=&language=&difficulty=` — list/filter repositories
- `GET /api/repos/react` — one repository with roadmap
- `GET /api/lessons/usestate` — one lesson

## Structure
- `app/` — React pages + `app/api/` backend routes
- `components/` — Shell (sidebar/topbar, RepoCard), ProgressActions
- `lib/data.js` — all repository / roadmap / lesson data
- `lib/progress.js` — browser-saved progress
