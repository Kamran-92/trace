import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="logo">
      <span className="logo-mark">⑂</span> trace
    </Link>
  );
}

const NAV = [
  { label: "Dashboard", href: "/my-learning" },
  { label: "Prep hub", href: "/explore" },
];
const PRACTICE = [
  { label: "Read the code", href: "/lesson/usestate" },
  { label: "Trace a call", href: "/repo/react" },
  { label: "Fix an issue", href: "/explore" },
];

export function AppShell({ active, children }) {
  const item = (label, href) => (
    <Link key={label} href={href} className={active === label ? "active" : ""}>{label}</Link>
  );
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="logo-row"><Logo /><span style={{ fontSize: 20 }}>▭</span></div>
        <nav className="side-nav">
          {NAV.map((n) => item(n.label, n.href))}
          <div className="side-group">Practice <span>⌄</span></div>
          <div className="side-sub">{PRACTICE.map((n) => item(n.label, n.href))}</div>
          {item("Daily plan", "/my-learning")}
          {item("Explore", "/explore")}
          {item("Blogs", "/my-learning")}
          <div className="side-group">My space <span>⌄</span></div>
          <div className="side-sub">
            {item("Pinned", "/my-learning")}
            {item("Notes", "/my-learning")}
          </div>
        </nav>
      </aside>
      <div className="main-col">
        <header className="topbar">
          <form action="/explore" method="get" style={{ flex: "0 1 560px", display: "flex" }}>
            <input className="top-search" name="q" placeholder="Search repositories and lessons" style={{ flex: 1 }} />
          </form>
          <div className="spacer" />
          <button className="icon-btn" aria-label="Notifications">🔔</button>
          <div className="avatar">KK</div>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}

export function RepoCard({ repo }) {
  return (
    <Link href={`/repo/${repo.slug}`} className="card repo-card">
      <h3>{repo.owner} / {repo.name}</h3>
      <p className="desc">{repo.description}</p>
      <div className="repo-meta">
        <span><span className="dot" style={{ background: repo.langColor }} />{repo.language}</span>
        <span>★ {repo.starsLabel}</span>
      </div>
      <div className="repo-foot">
        <span className={repo.difficulty === "Beginner friendly" ? "green" : ""}>{repo.difficulty}</span>
        <span className="lessons">{repo.lessons} lessons, {repo.hours} hours</span>
      </div>
    </Link>
  );
}
