// Live GitHub API helpers (unauthenticated, cached to respect rate limits).

export function formatCount(n) {
  if (n == null) return "0";
  if (n >= 1000) {
    const v = n / 1000;
    return `${v >= 100 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, "")}k`;
  }
  return String(n);
}

const LANG_COLORS = {
  JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", Go: "#00ADD8",
  Rust: "#dea584", C: "#555555", "C++": "#f34b7d", "C#": "#178600", Java: "#b07219",
  HTML: "#e34c26", CSS: "#663399", Shell: "#89e051", Ruby: "#701516", PHP: "#4F5D95",
  Swift: "#F05138", Kotlin: "#A97BFF", Dart: "#00B4AB", Vue: "#41b883",
  "Jupyter Notebook": "#DA5B0B", Markdown: "#083fa1",
};
export const langColor = (lang) => LANG_COLORS[lang] || "#8b5cf6";

export function normalizeRepo(r) {
  return {
    id: r.id,
    owner: r.owner?.login || "",
    name: r.name,
    fullName: r.full_name,
    description: r.description || "No description provided.",
    language: r.language || "Unknown",
    langColor: langColor(r.language),
    stars: r.stargazers_count ?? 0,
    starsLabel: formatCount(r.stargazers_count),
    forks: r.forks_count ?? 0,
    forksLabel: formatCount(r.forks_count),
    avatar: r.owner?.avatar_url || `https://github.com/${r.owner?.login}.png?size=80`,
    url: r.html_url,
    topics: (r.topics || []).slice(0, 4),
  };
}

async function ghSearch(query, perPage = 10) {
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=${perPage}`;
  const res = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "trace-learning-hub",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  const data = await res.json();
  return (data.items || []).map(normalizeRepo);
}

// Top-starred repositories; optional language + timeframe ("today"|"week"|"month").
export async function fetchTrending({ language, timeframe, perPage = 10 } = {}) {
  let q = "stars:>1000";
  if (language) q += ` language:${language}`;
  if (timeframe === "week" || timeframe === "month") {
    const days = timeframe === "week" ? 7 : 30;
    const since = new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
    q = `stars:>100 pushed:>${since}` + (language ? ` language:${language}` : "");
  }
  return ghSearch(q, perPage);
}

export async function searchGitHub(query, { language, perPage = 12 } = {}) {
  let q = query.trim();
  if (language) q += ` language:${language}`;
  return ghSearch(q, perPage);
}

// Curated modern repos with live counts/avatars from the GitHub API.
export async function fetchCuratedRepos(fullNames) {
  const repos = await Promise.all(fullNames.map(async (full) => {
    const res = await fetch(`https://api.github.com/repos/${full}`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "trace-learning-hub", "X-GitHub-Api-Version": "2022-11-28" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    return normalizeRepo(await res.json());
  }));
  return repos;
}
