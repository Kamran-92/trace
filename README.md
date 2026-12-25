# trace — Repository learning platform

Famous codebases, clearly mapped. Built with **Next.js (React frontend + API-route backend)**.

## Run it
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Pages (matching your 5 designs)
- `/` Home — hero, search, popular + recently added repositories, React roadmap
- `/explore` Explore — working search, language/difficulty filters, sort
- `/repo/react` React dashboard — stats, stages, repo path, roadmap (also works for other repos)
- `/lesson/usestate` Lesson — sidebar, content, code, source reference, mark complete
- `/my-learning` My learning — progress, active repos, recent, recommended, milestones

## Backend (Next.js API routes)
- `GET /api/repos?search=&language=&difficulty=` — list/filter repositories
- `GET /api/repos/react` — one repository with roadmap
- `GET /api/lessons/usestate` — one lesson
- `GET /api/progress` — saved progress
- `POST /api/progress` `{ "lessonId": "usestate", "completed": true }` — mark complete (saved to `data/progress.json`)

## Structure
- `app/` — React pages + `app/api/` backend routes
- `components/` — Header, RepoCard, ProgressBar
- `lib/data.js` — all repository / roadmap / lesson data (edit here to add repos)
