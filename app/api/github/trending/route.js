import { NextResponse } from "next/server";
import { fetchTrending, searchGitHub, fetchCuratedRepos } from "@/lib/github";
import { CATEGORY_REPOS } from "@/lib/categoryRepos";
import { repositories } from "@/lib/data";

// GET /api/github/trending?language=Python&timeframe=week
// GET /api/github/trending?q=react            (search)
// Live GitHub data, cached 1h; static fallback so the UI never breaks.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");
  const language = searchParams.get("language") || undefined;
  const timeframe = searchParams.get("timeframe") || undefined;
  const perPage = Math.min(30, Math.max(1, Number(searchParams.get("per_page")) || 12));
  const cat = q ? CATEGORY_REPOS[q] : null;
  if (cat) {
    try {
      const live = await fetchCuratedRepos(cat.repos.map(([full]) => full));
      const repos = live.map((r, i) => ({ ...r, description: cat.repos[i][2], role: cat.repos[i][1] }));
      return NextResponse.json({ source: "github", repos });
    } catch {
      const repos = cat.repos.map(([full, role, purpose]) => { const [owner, name] = full.split("/"); return { id: full, owner, name, fullName: full, description: purpose, role, language: "GitHub", langColor: "#8b5cf6", stars: 0, starsLabel: "—", forksLabel: "—", avatar: `https://github.com/${owner}.png?size=80`, url: `https://github.com/${full}`, topics: [] }; });
      return NextResponse.json({ source: "github", repos });
    }
  }
  try {
    const repos = q
      ? await searchGitHub(q, { language, perPage })
      : await fetchTrending({ language, timeframe, perPage });
    return NextResponse.json({ source: "github", repos });
  } catch (e) {
    const repos = repositories.map((r) => ({
      id: r.slug, owner: r.owner, name: r.name, fullName: `${r.owner}/${r.name}`,
      description: r.description, language: r.language, langColor: r.langColor,
      stars: r.stars * 1000, starsLabel: r.starsLabel, forksLabel: r.forks,
      avatar: `https://github.com/${r.owner}.png?size=80`,
      url: `https://github.com/${r.owner}/${r.name}`, topics: [],
    }));
    return NextResponse.json({ source: "fallback", error: String(e.message || e), repos });
  }
}
