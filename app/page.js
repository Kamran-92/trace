import Link from "next/link";
import { Shell } from "@/components/Shell";
import Avatar from "@/components/Avatar";
import { fetchTrending } from "@/lib/github";
import { IMG } from "@/lib/images";
import HomeTabs from "@/components/HomeTabs";
import { ROADMAPS } from "@/lib/roadmaps";
import { repositories } from "@/lib/data";
import { Search, Flame, Star, GitFork, Brain, CodeXml, BarChart3, Cloud, Smartphone, ShieldCheck, Gamepad2, Box, MoreHorizontal, Laptop, Code, Cpu, Settings, Trophy, Check, Play, Lock, Medal, ArrowRight, GraduationCap, Shapes, Compass, Video, WandSparkles } from "lucide-react";

const TRENDING = [
  { name: "microsoft/semantic-kernel", desc: "Build AI agents with ease", stars: "83.2k", forks: "12.4k", href: "https://github.com/microsoft/semantic-kernel" },
  { name: "huggingface/transformers", desc: "State-of-the-art ML for everyone", stars: "171k", forks: "68.1k", href: "https://github.com/huggingface/transformers" },
  { name: "vercel/next.js", desc: "The React Framework for the Web", stars: "133k", forks: "32.8k", href: "https://github.com/vercel/next.js" },
  { name: "lllyasviel/ControlNet", desc: "ControlNet for Stable Diffusion", stars: "95.3k", forks: "21.7k", href: "https://github.com/lllyasviel/ControlNet" },
  { name: "docker/compose", desc: "Define and run multi-container apps", stars: "74.1k", forks: "16.3k", href: "https://github.com/docker/compose" },
];
const CATS = [
  [Brain, "AI & Machine Learning", "#a855f7"], [CodeXml, "Web Development", "#22d3ee"], [BarChart3, "Data Science", "#38bdf8"],
  [Cloud, "DevOps & Cloud", "#38bdf8"], [Smartphone, "Mobile Development", "#ec4899"], [ShieldCheck, "Security", "#22c55e"],
  [Gamepad2, "Game Development", "#a855f7"], [Box, "Blockchain", "#3b82f6"], [MoreHorizontal, "Others", "#c4b5fd"],
];
const STAGES = [
  { Node: Check, cls: "done", Icon: Laptop, color: "#e2e8f0", title: "1. Foundation", sub: "Git, GitHub & Basics" },
  { Node: Check, cls: "blue", Icon: Code, color: "#facc15", title: "2. Core Development", sub: "Python, JavaScript, etc." },
  { Node: Play, cls: "play", Icon: Cpu, color: "#22d3ee", title: "3. Advanced Concepts", sub: "System Design, DSA", current: true },
  { Node: Lock, cls: "", Icon: Settings, color: "#cbd5e1", title: "4. Specialization", sub: "AI, Cloud, or Full Stack" },
  { Node: Medal, cls: "gold", Icon: Trophy, color: "#fbbf24", title: "5. Be a Pro", sub: "Contribute & Build" },
];

export default async function Home() {
  let live = null;
  try { live = await fetchTrending({ perPage: 5 }); } catch { live = null; }
  const trending = live?.length
    ? live.map((r) => ({ name: r.fullName, owner: r.owner, avatar: r.avatar, desc: r.description, stars: r.starsLabel, forks: r.forksLabel, href: r.url || `https://github.com/${r.fullName}` }))
    : TRENDING.map((r) => ({ ...r, owner: r.name.split("/")[0] }));
  return (
    <Shell active="Home">
    <div className="home-page">
      <section className="hero hero-home">
        <img className="hero-img" src={IMG["hero-cutout"]} alt="Chibi cat with a laptop on a rocky peak under a huge full moon" />
        <div className="hero-in">
          <h1>Build. <span className="hero-accent">Learn.</span> Grow.</h1>
          <p>Discover trending repositories, follow learning paths, and explore your developer roadmap — all in one place.</p>
          <form className="searchbar" action="/explore" method="get">
            <Search size={17} aria-hidden="true" />
            <input name="q" placeholder="Search repositories..." aria-label="Search repositories" />
            <button className="btn" type="submit">Search</button>
          </form>
          <div className="chips">
            {[["AI","AI"],["Web Dev","Web Development"],["ML","Machine Learning"],["DevOps","DevOps"],["Data Science","Data Science"]].map(([label,c]) => (
              <Link key={c} className="chip" href={`/explore?q=${encodeURIComponent(c)}`}>{label}</Link>
            ))}
            <Link className="chip" href="/categories">More <ArrowRight size={13} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <div className="pathway-grid home-dual">
        <article className="pathway-card pathway-student">
          <div className="pathway-body">
            <div className="pathway-icon">
              <GraduationCap size={46} strokeWidth={1.7} aria-hidden="true" />
              <CodeXml size={20} strokeWidth={2.2} className="pathway-icon-sub" aria-hidden="true" />
            </div>
            <div className="pathway-copy"><h2>FOR STUDENTS &amp; LEARNERS</h2>
          <p className="pathway-desc">
            Master CS foundations, follow career roadmaps, access GitHub
            Student Pack, and contribute to open source.
          </p></div></div>
          <div className="pathway-foot">
            <span className="pathway-pill">
              Foundation to Pro &bull; Roadmaps &bull; Student Perks
            </span>
            <Link href="/learning" className="pathway-btn">
              Explore Student Hub <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </article>

        <article className="pathway-card pathway-ai">
          <div className="pathway-body">
            <div className="pathway-icon">
              <Brain size={40} strokeWidth={1.7} aria-hidden="true" />
              <Video size={20} strokeWidth={2.1} className="pathway-icon-sub" aria-hidden="true" />
            </div>
            <div className="pathway-copy"><h2>FOR AI SKILLS &amp; CREATORS</h2>
          <p className="pathway-desc">
            Master AI video generation, AI UI/UX &amp; clean design,
            slop-free AI tools, prompt engineering, and top GenAI repos.
          </p></div></div>
          <div className="pathway-foot">
            <span className="pathway-pill">
              Video Gen &bull; Clean AI UI/UX &bull; Model Repos
            </span>
            <Link href="/ai-skills" className="pathway-btn">
              Explore AI Skills Hub <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>

      <div className="home-grid">
        <HomeTabs
          trendingRows={<>{trending.map((r, i) => (
            <a key={r.name} href={r.href} target="_blank" rel="noopener noreferrer" className="trend-row repo-link">
              <span className="rank">{i + 1}</span>
              <Avatar owner={r.owner} src={r.avatar} size={40} />
              <span className="home-tab-copy"><span className="name">{r.name}</span><br /><span className="desc">{r.desc}</span></span>
              <span className="nums"><span className="num-col"><b>{r.stars}</b><small>stars</small></span><span className="num-col"><b>{r.forks}</b><small>forks</small></span></span>
              <ArrowRight size={15} className="home-row-arrow" aria-hidden="true" />
            </a>
          ))}</>}
          roadmaps={ROADMAPS.slice(0, 5).map((r) => ({ title: `${r.title} Roadmap`, desc: r.description, meta: `${r.steps.length} steps`, href: `/roadmaps/${r.id}` }))}
          aiSkills={["UI/UX Design","AI Video Generation & Motion","AI Slop Removal & Design Cleanup","Prompt Engineering & Workflows","Generative Graphics & Branding"].map((t) => ({ title: t, desc: "Curated AI skill entries", meta: "8 entries", href: "/ai-skills" }))}
          openSource={repositories.slice(0, 5).map((r) => ({ title: `${r.owner}/${r.name}`, desc: r.description, meta: `${r.starsLabel} stars`, href: `/repo/${r.slug}` }))}
        />
        <section className="card">
          <div className="panel-head"><h2><Shapes size={19} color="#fb923c" /> Browse by Category</h2><Link className="see-all" href="/categories">See all <ArrowRight size={13} /></Link></div>
          <div className="cat-grid">
            {CATS.map(([Icon, label, color]) => (
              <Link key={label} href="/categories" className="tile"><span className="ic"><Icon size={27} color={color} strokeWidth={1.9} /></span>{label}</Link>
            ))}
          </div>
        </section>
      </div>

      <div className="roadmap-band">
        <section className="card">
          <div className="panel-head" style={{ marginBottom: 4 }}>
            <div>
              <h2><Compass size={20} color="#a855f7" /> Developer Learning Roadmap</h2>
              <p className="muted" style={{ fontSize: 13.5, marginTop: 4 }}>Your step-by-step guide to master development skills, from beginner to expert.</p>
            </div>
            <Link className="btn small" href="/roadmaps">View Full Roadmap <ArrowRight size={14} /></Link>
          </div>
          <div className="stage-row">
            {STAGES.map((s) => (
              <div key={s.title} className={`stage-cell${s.current ? " current" : ""}`}>
                <span className={`node ${s.cls}`}><s.Node size={14} strokeWidth={3} fill={s.cls === "play" ? "currentColor" : "none"} /></span>
                <span className="ic"><s.Icon size={28} color={s.color} strokeWidth={1.8} /></span>
                <h3>{s.title}</h3><p>{s.sub}</p>
              </div>
            ))}
          </div>
        </section>
        <aside className="card learn-side">
          <h3><GraduationCap size={17} color="#38bdf8" /> GitHub Learning</h3>
          <p>Free courses, tutorials, and projects to level up your skills.</p>
          <span className="home-play-tile"><Play size={26} strokeWidth={1.8} /></span>
          <Link className="btn ghost small" href="/learning">Start Learning <ArrowRight size={14} /></Link>
        </aside>
      </div>
    </div>
    </Shell>
  );
}
