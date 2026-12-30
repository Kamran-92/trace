import Link from "next/link";
import { Shell } from "@/components/Shell";
import { StarButton } from "@/components/Widgets";
import Avatar from "@/components/Avatar";
import { IMG } from "@/lib/images";
import { fetchTrending } from "@/lib/github";
import { Flame, Star, GitFork, Sparkles } from "lucide-react";

const FALLBACK = [
  { owner: "open-webui", name: "open-webui", desc: "User-friendly WebUI for LLMs (Ollama, OpenAI, APIs, and more).", tags: ["webui", "ollama", "llm", "ai"], lang: "Python", color: "#3572a5", stars: "42.1k", forks: "4.3k", today: "+1,482 stars today" },
  { owner: "facebookresearch", name: "segment-anything-2", desc: "Segment Anything Model 2 (SAM 2) for real-time video and image segmentation.", tags: ["computer-vision", "ai", "video-segmentation"], lang: "Python", color: "#3572a5", stars: "21.3k", forks: "2.1k", today: "+984 stars today" },
  { owner: "shadcn-ui", name: "taxonomy", desc: "An open source application built using Next.js App Router, Server Components, and Tailwind CSS.", tags: ["nextjs", "react", "tailwind", "typescript"], lang: "TypeScript", color: "#3178c6", stars: "24.5k", forks: "2.6k", today: "+724 stars today" },
  { owner: "helix-editor", name: "helix", desc: "A post-modern modal text editor written in Rust.", tags: ["text-editor", "rust", "terminal"], lang: "Rust", color: "#dea584", stars: "32.8k", forks: "2.2k", today: "+615 stars today" },
  { owner: "tailscale", name: "tailscale", desc: "A private network that just works. Mesh VPN built on WireGuard.", tags: ["vpn", "wireguard", "networking", "go"], lang: "Go", color: "#00add8", stars: "18.2k", forks: "1.6k", today: "+480 stars today" },
];
const LANGS = ["Python", "TypeScript", "JavaScript", "Rust", "Go", "C++", "Java"];

export default async function Trending({ searchParams }) {
  const sp = await searchParams;
  const language = LANGS.includes(sp?.language) ? sp.language : undefined;
  const timeframe = ["today", "week", "month"].includes(sp?.timeframe) ? sp.timeframe : "today";

  let live = null;
  try { live = await fetchTrending({ language, timeframe, perPage: 6 }); } catch { live = null; }
  const repos = live?.length
    ? live.map((r) => ({ owner: r.owner, name: r.name, avatar: r.avatar, desc: r.description, tags: r.topics, lang: r.language, color: r.langColor, stars: r.starsLabel, forks: r.forksLabel, today: `${r.starsLabel} stars total` }))
    : FALLBACK;
  const day = repos[0];
  const list = repos.slice(1, 6);

  return (
    <Shell active="Trending">
      <h1 className="page-title with-ic"><Flame size={32} color="#f97316" fill="#f97316" /> <span className="grad">Trending Now</span></h1>
      <p className="page-sub">See what the GitHub community is most excited about today. {live?.length ? <span className="live-badge"><i /> Live from GitHub</span> : null}</p>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
        <div className="tabs"><span className="on">Repositories</span><Link href="/for-you">Developers</Link></div>
        <form className="selects" method="get">
          <select name="language" defaultValue={language || ""} aria-label="Language">
            <option value="">Language: Any Language</option>
            {LANGS.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <select name="timeframe" defaultValue={timeframe} aria-label="Timeframe">
            <option value="today">Timeframe: Today</option>
            <option value="week">Timeframe: This week</option>
            <option value="month">Timeframe: This month</option>
          </select>
          <button className="star-btn" type="submit">Apply</button>
        </form>
      </div>

      <section className="day-card repo-card-link">
        <a className="repo-stretch" href={`https://github.com/${day.owner}/${day.name}`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${day.owner}/${day.name} on GitHub`} />
        <img className="art" src={IMG["autogen-art"]} alt="" />
        <span className="day-badge"><Sparkles size={13} /> REPOSITORY OF THE DAY</span>
        <div className="repo-line">
          <Avatar owner={day.owner} src={day.avatar} size={38} />
          <div>
            <h3>{day.owner} / {day.name}</h3>
            <p className="muted" style={{ fontSize: 14 }}>{day.desc}</p>
          </div>
        </div>
        <div className="meta-row">
          {day.tags.map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
        <div className="meta-row">
          <span><span className="dot" style={{ background: day.color }} />{day.lang}</span>
          <span className="with-ic"><Star size={13} fill="currentColor" /> {day.stars}</span><span className="with-ic"><GitFork size={13} /> {day.forks}</span>
          <span className="stars-today"><Flame size={13} fill="currentColor" /> {day.today}</span>
          <span style={{ marginLeft: "auto", display: "flex", gap: 10, position: "relative", zIndex: 2 }}>
            <StarButton repo={`${day.owner}/${day.name}`} /><a className="star-btn" href={`https://github.com/${day.owner}/${day.name}`} target="_blank" rel="noopener noreferrer">View Repo</a>
          </span>
        </div>
      </section>

      <h2 className="with-ic" style={{ fontSize: 20, marginBottom: 16 }}><Flame size={20} color="#f97316" fill="#f97316" /> Trending Repositories</h2>
      {list.map((r, i) => (
        <article key={`${r.owner}/${r.name}`} className="trend-card repo-card-link">
          <a className="repo-stretch" href={`https://github.com/${r.owner}/${r.name}`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${r.owner}/${r.name} on GitHub`} />
          <span className="rank">{i + 1}</span>
          <Avatar owner={r.owner} src={r.avatar} size={40} />
          <div className="grow">
            <h3>{r.owner} / {r.name}</h3>
            <p className="desc">{r.desc}</p>
            <div className="meta-row" style={{ marginTop: 0 }}>
              {r.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              <span><span className="dot" style={{ background: r.color }} />{r.lang}</span>
              <span className="with-ic"><Star size={13} fill="currentColor" /> {r.stars}</span><span className="with-ic"><GitFork size={13} /> {r.forks}</span>
            </div>
          </div>
          <span className="stars-today"><Flame size={13} fill="currentColor" /> {r.today}</span>
          <StarButton repo={`${r.owner}/${r.name}`} />
        </article>
      ))}
    </Shell>
  );
}
