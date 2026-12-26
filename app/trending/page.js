import Link from "next/link";
import { Shell } from "@/components/Shell";
import { StarButton } from "@/components/Widgets";
import { IMG } from "@/lib/images";
import { Flame, Star, GitFork, Sparkles } from "lucide-react";

const REPOS = [
  { name: "open-webui / open-webui", desc: "User-friendly WebUI for LLMs (Ollama, OpenAI, APIs, and more).", tags: ["webui", "ollama", "llm", "ai"], lang: "Python", color: "#3572a5", stars: "42.1k", forks: "4.3k", today: "+1,482 stars today", icon: IMG["trend-icon-1"] },
  { name: "facebookresearch / segment-anything-2", desc: "Segment Anything Model 2 (SAM 2) for real-time video and image segmentation.", tags: ["computer-vision", "ai", "video-segmentation"], lang: "Python", color: "#3572a5", stars: "21.3k", forks: "2.1k", today: "+984 stars today", icon: IMG["trend-icon-2"] },
  { name: "shadcn-ui / taxonomy", desc: "An open source application built using Next.js App Router, Server Components, and Tailwind CSS.", tags: ["nextjs", "react", "tailwind", "typescript"], lang: "TypeScript", color: "#3178c6", stars: "24.5k", forks: "2.6k", today: "+724 stars today", icon: IMG["trend-icon-3"] },
  { name: "helix-editor / helix", desc: "A post-modern modal text editor written in Rust.", tags: ["text-editor", "rust", "terminal"], lang: "Rust", color: "#dea584", stars: "32.8k", forks: "2.2k", today: "+615 stars today", icon: IMG["trend-icon-4"] },
  { name: "tailscale / tailscale", desc: "A private network that just works. Mesh VPN built on WireGuard.", tags: ["vpn", "wireguard", "networking", "go"], lang: "Go", color: "#00add8", stars: "18.2k", forks: "1.6k", today: "+480 stars today", icon: IMG["trend-icon-5"] },
];

export default function Trending() {
  return (
    <Shell active="Trending">
      <h1 className="page-title with-ic"><Flame size={32} color="#f97316" fill="#f97316" /> <span className="grad">Trending Now</span></h1>
      <p className="page-sub">See what the GitHub community is most excited about today.</p>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
        <div className="tabs"><span className="on">Repositories</span><Link href="/for-you">Developers</Link></div>
        <div className="selects">
          <select aria-label="Language"><option>Language: Any Language</option><option>Python</option><option>TypeScript</option><option>Rust</option><option>Go</option></select>
          <select aria-label="Timeframe"><option>Timeframe: Today</option><option>Timeframe: This week</option><option>Timeframe: This month</option></select>
        </div>
      </div>

      <section className="day-card">
        <img className="art" src={IMG["autogen-art"]} alt="" />
        <span className="day-badge"><Sparkles size={13} /> REPOSITORY OF THE DAY</span>
        <div className="repo-line">
          <img src={IMG["autogen-icon"]} alt="" />
          <div>
            <h3>microsoft / autogen</h3>
            <p className="muted" style={{ fontSize: 14 }}>A framework that enables development of LLM applications using multiple conversing agents.</p>
          </div>
        </div>
        <div className="meta-row">
          {["ai", "multi-agent", "python", "llm", "agents"].map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
        <div className="meta-row">
          <span><span className="dot" style={{ background: "#3572a5" }} />Python</span>
          <span className="with-ic"><Star size={13} fill="currentColor" /> 38.4k</span><span className="with-ic"><GitFork size={13} /> 4.5k</span>
          <span className="avatars"><i /><i /><i /></span>
          <span className="stars-today"><Flame size={13} fill="currentColor" /> +1,248 stars today</span>
          <span style={{ marginLeft: "auto", display: "flex", gap: 10, position: "relative", zIndex: 2 }}>
            <StarButton /><Link className="star-btn" href="/explore?q=autogen">View Repo</Link>
          </span>
        </div>
      </section>

      <h2 className="with-ic" style={{ fontSize: 20, marginBottom: 16 }}><Flame size={20} color="#f97316" fill="#f97316" /> Trending Repositories</h2>
      {REPOS.map((r, i) => (
        <article key={r.name} className="trend-card">
          <span className="rank">{i + 1}</span>
          <img src={r.icon} alt="" />
          <div className="grow">
            <h3>{r.name}</h3>
            <p className="desc">{r.desc}</p>
            <div className="meta-row" style={{ marginTop: 0 }}>
              {r.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              <span><span className="dot" style={{ background: r.color }} />{r.lang}</span>
              <span className="with-ic"><Star size={13} fill="currentColor" /> {r.stars}</span><span className="with-ic"><GitFork size={13} /> {r.forks}</span>
              <span className="avatars"><i /><i /><i /></span>
            </div>
          </div>
          <span className="stars-today"><Flame size={13} fill="currentColor" /> {r.today}</span>
          <StarButton />
        </article>
      ))}
    </Shell>
  );
}
