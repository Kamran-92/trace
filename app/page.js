import Link from "next/link";
import { Logo, RepoCard } from "@/components/Shell";
import { repositories, trending, categories, devRoadmap } from "@/lib/data";

const SIDE = [
  ["⌂", "Home", "/"], ["↗", "Trending", "/explore"], ["▦", "Categories", "/explore"],
  ["🗺", "Roadmaps", "/repo/react"], ["🎓", "Learning", "/my-learning"],
  ["♡", "Open source", "/explore"], ["☆", "For you", "/my-learning"],
];
const recent = ["linux", "kubernetes", "cpython"].map((s) => repositories.find((r) => r.slug === s));

export default function Home() {
  return (
    <>
      <header className="home-top">
        <Logo />
        <nav>
          <Link href="/explore">Explore ⌄</Link>
          <Link href="/my-learning">Learn ⌄</Link>
          <Link href="/repo/react">Roadmaps</Link>
          <Link href="/explore">Trending</Link>
          <Link href="/explore">Topics</Link>
          <Link href="/my-learning">More ⌄</Link>
        </nav>
        <form className="home-search" action="/explore" method="get">
          <input name="q" placeholder="Search repositories, topics, people" />
          <span className="muted">/</span>
        </form>
        <button className="icon-btn" aria-label="Notifications">🔔</button>
        <button className="icon-btn" aria-label="Create">+</button>
        <div className="avatar">KK</div>
      </header>

      <div className="home-grid">
        <aside className="home-side">
          <nav>
            {SIDE.map(([icon, label, href]) => (
              <Link key={label} href={href} className={label === "Home" ? "active" : ""}>
                <span>{icon}</span> {label}
              </Link>
            ))}
          </nav>
          <div className="join-card">
            <h3>Join the community</h3>
            <p>Learn and build together.</p>
            <a className="btn" href="https://github.com/Kamran-92/trace" target="_blank" rel="noreferrer">Sign in with GitHub</a>
          </div>
          <div className="home-stats">
            <span><b>120+</b> roadmaps</span>
            <span><b>2,400+</b> lessons</span>
            <span>Built on open source</span>
          </div>
        </aside>

        <main className="home-main">
          <section className="hero">
            <div>
              <h1>Famous<br />codebases,<br />clearly mapped.</h1>
              <p className="sub">Follow a structured path through real repositories, from your first file to your first pull request.</p>
              <form className="hero-search" action="/explore" method="get">
                <input name="q" placeholder="Search a repository or concept" />
                <button className="btn" type="submit">Search</button>
              </form>
              <div className="popular">
                <span>Popular:</span>
                {["React", "Next.js", "Linux", "Docker", "Python"].map((p) => (
                  <Link key={p} href={`/explore?q=${encodeURIComponent(p)}`}>{p}</Link>
                ))}
              </div>
            </div>
            <div className="card progress-card">
              <div className="pct">46%</div>
              <div className="lbl">Overall progress</div>
              <div className="bar"><i style={{ width: "46%" }} /></div>
              <p className="note">11 of 24 React lessons completed</p>
              <Link href="/lesson/usestate">Keep going →</Link>
            </div>
          </section>

          <div className="chips">
            {["AI", "Web development", "Machine learning", "DevOps", "Data science"].map((c) => (
              <Link key={c} href="/explore">{c}</Link>
            ))}
            <Link href="/explore">More →</Link>
          </div>

          <section className="two-col">
            <div className="card panel">
              <div className="panel-head"><h2>Trending repositories</h2><Link className="see-all" href="/explore">See all →</Link></div>
              {trending.map((t, i) => (
                <Link key={t.name} href={`/repo/${t.slug}`} className="trend-row">
                  <span className="rank">{i + 1}</span>
                  <span className="tile">{t.initial}</span>
                  <span><span className="name">{t.name}</span><span className="desc" style={{ display: "block" }}>{t.desc}</span></span>
                  <span className="nums">★ {t.stars}<span>{t.forks}</span></span>
                </Link>
              ))}
            </div>
            <div className="card panel">
              <div className="panel-head"><h2>Browse by category</h2><Link className="see-all" href="/explore">See all →</Link></div>
              <div className="cat-grid">
                {categories.map((c) => (
                  <Link key={c.label} href="/explore"><span className="ic">{c.icon}</span>{c.label}</Link>
                ))}
              </div>
            </div>
          </section>

          <section className="card panel roadmap-panel">
            <div className="panel-head"><h2>Developer learning roadmap</h2><Link className="see-all" href="/repo/react">View full roadmap →</Link></div>
            <div className="stage-row">
              {devRoadmap.map((s) => (
                <div key={s.title} className={`stage-card${s.current ? " current" : ""}${s.wide ? " wide" : ""}`}>
                  <div className={`stage-ic${s.done || s.current ? "" : " light"}`}>{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.sub}</p>
                  <div className="st" style={s.done ? { color: "var(--green)" } : {}}>{s.status}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="courses">
            <div>
              <h2>Free courses and projects</h2>
              <p>Short video lessons and hands-on tutorials.</p>
            </div>
            <Link className="btn" href="/lesson/usestate">▶ Start learning</Link>
          </section>

          <section className="recent">
            <h2 className="section-title">Recently added</h2>
            <div className="repo-grid">
              {recent.map((r) => <RepoCard key={r.slug} repo={r} />)}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
