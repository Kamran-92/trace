import Link from "next/link";
import { Shell } from "@/components/Shell";
import { IMG } from "@/lib/images";

const TRENDING = [
  { name: "microsoft/semantic-kernel", desc: "Build AI agents with ease", stars: "83.2k", forks: "12.4k", icon: IMG["repo-icon-1"], href: "/explore?q=semantic" },
  { name: "huggingface/transformers", desc: "State-of-the-art ML for everyone", stars: "171k", forks: "68.1k", icon: IMG["repo-icon-2"], href: "/explore?q=transformers" },
  { name: "vercel/next.js", desc: "The React Framework for the Web", stars: "133k", forks: "32.8k", icon: IMG["repo-icon-3"], href: "/repo/nextjs" },
  { name: "lllyasviel/ControlNet", desc: "ControlNet for Stable Diffusion", stars: "95.3k", forks: "21.7k", icon: IMG["repo-icon-4"], href: "/explore?q=controlnet" },
  { name: "docker/compose", desc: "Define and run multi-container apps", stars: "74.1k", forks: "16.3k", icon: IMG["repo-icon-5"], href: "/explore?q=docker" },
];
const CATS = [
  ["🧠", "AI & Machine Learning"], ["</>", "Web Development"], ["📊", "Data Science"],
  ["☁️", "DevOps & Cloud"], ["📱", "Mobile Development"], ["🛡", "Security"],
  ["🎮", "Game Development"], ["⬡", "Blockchain"], ["···", "Others"],
];
const STAGES = [
  { node: "✓", cls: "done", icon: "💻", title: "1. Foundation", sub: "Git, GitHub & Basics" },
  { node: "✓", cls: "blue", icon: "🐍", title: "2. Core Development", sub: "Python, JavaScript, etc." },
  { node: "▶", cls: "play", icon: "🧩", title: "3. Advanced Concepts", sub: "System Design, DSA", current: true },
  { node: "🔒", cls: "", icon: "⚙️", title: "4. Specialization", sub: "AI, Cloud, or Full Stack" },
  { node: "★", cls: "gold", icon: "🏆", title: "5. Be a Pro", sub: "Contribute & Build" },
];

export default function Home() {
  return (
    <Shell active="Home">
      <section className="hero">
        <img className="hero-img" src={IMG["hero-home"]} alt="Octocat coding on a rock under a full moon" />
        <div className="hero-in">
          <h1>Build. <span className="grad">Learn.</span> Grow.</h1>
          <p>Discover trending repositories, follow learning paths, and explore your developer roadmap — all in one place.</p>
          <form className="searchbar" action="/explore" method="get">
            <span aria-hidden="true">⌕&nbsp;</span>
            <input name="q" placeholder="Search repositories..." aria-label="Search repositories" />
            <button className="btn" type="submit">Search</button>
          </form>
          <div className="chips">
            {["AI", "Web Development", "Machine Learning", "DevOps", "Data Science"].map((c) => (
              <Link key={c} className="chip" href={`/explore?q=${encodeURIComponent(c)}`}>{c}</Link>
            ))}
            <Link className="chip" href="/categories">More →</Link>
          </div>
        </div>
      </section>

      <div className="home-grid">
        <section className="card">
          <div className="panel-head"><h2>🔥 Trending Repositories</h2><Link className="see-all" href="/trending">See all →</Link></div>
          {TRENDING.map((r, i) => (
            <Link key={r.name} href={r.href} className="trend-row">
              <span className="rank">{i + 1}</span>
              <img src={r.icon} alt="" />
              <span><span className="name">{r.name}</span><br /><span className="desc">{r.desc}</span></span>
              <span className="nums"><span>★ {r.stars}</span><span>⑂ {r.forks}</span></span>
            </Link>
          ))}
        </section>
        <section className="card">
          <div className="panel-head"><h2>🧩 Browse by Category</h2><Link className="see-all" href="/categories">See all →</Link></div>
          <div className="cat-grid">
            {CATS.map(([icon, label]) => (
              <Link key={label} href="/categories" className="tile"><span className="ic">{icon}</span>{label}</Link>
            ))}
          </div>
        </section>
      </div>

      <div className="roadmap-band">
        <section className="card">
          <div className="panel-head" style={{ marginBottom: 4 }}>
            <div>
              <h2>🟣 Developer Learning Roadmap</h2>
              <p className="muted" style={{ fontSize: 13.5, marginTop: 4 }}>Your step-by-step guide to master development skills, from beginner to expert.</p>
            </div>
            <Link className="btn small" href="/roadmaps">View Full Roadmap →</Link>
          </div>
          <div className="stage-row">
            {STAGES.map((s) => (
              <div key={s.title} className={`stage-cell${s.current ? " current" : ""}`}>
                <span className={`node ${s.cls}`}>{s.node}</span>
                <span className="ic">{s.icon}</span>
                <h3>{s.title}</h3><p>{s.sub}</p>
              </div>
            ))}
          </div>
        </section>
        <aside className="card learn-side">
          <h3>🎓 GitHub Learning</h3>
          <p>Free courses, tutorials, and projects to level up your skills.</p>
          <img src={IMG["learning-thumb"]} alt="GitHub Learning course preview" />
          <Link className="btn ghost small" href="/learning">Start Learning →</Link>
        </aside>
      </div>
    </Shell>
  );
}
