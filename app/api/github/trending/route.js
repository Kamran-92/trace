import { NextResponse } from "next/server";
import { fetchTrending, searchGitHub } from "@/lib/github";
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
