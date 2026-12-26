import Link from "next/link";
import { IMG } from "@/lib/images";
import Avatar from "@/components/Avatar";
import { House, Flame, LayoutGrid, Map, GraduationCap, Heart, Star, Search, Bell, Plus, ChevronDown, User, FolderGit2, Users, ArrowRight } from "lucide-react";

export function GithubMark() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
  );
}

export function Logo({ badge }) {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Link href="/" className="logo"><GithubMark /> GitHub</Link>
      {badge && <span className="hub-badge">Learning Hub</span>}
    </span>
  );
}

export function TopNav({ badge, backToHub, searchPlaceholder }) {
  return (
    <header className="topnav">
      <Logo badge={badge} />
      <nav className="top-links">
        <Link href="/categories" className="pill-active">Explore <ChevronDown size={14} /></Link>
        <Link href="/learning">Learn <ChevronDown size={14} /></Link>
        <Link href="/roadmaps">Roadmaps</Link>
        <Link href="/trending">Trending</Link>
        <Link href="/categories">Topics</Link>
        <Link href="/for-you">More <ChevronDown size={14} /></Link>
      </nav>
      <form className="top-search" action="/explore" method="get">
        <Search size={16} aria-hidden="true" />
        <input name="q" placeholder={searchPlaceholder || "Search repositories, topics, or developers..."} aria-label="Search" />
        <span className="kbd">/</span>
      </form>
      <button className="icon-btn" aria-label="Notifications"><Bell size={19} /><span className="dotn" /></button>
      <button className="icon-btn" aria-label="Create new"><Plus size={19} /><ChevronDown size={13} /></button>
      {backToHub
        ? <Link href="/" style={{ fontWeight: 600, whiteSpace: "nowrap" }}>Back to Hub <ArrowRight size={15} /></Link>
        : <img className="avatar" src={IMG["avatar"]} alt="Your profile" />}
    </header>
  );
}

const SIDE = [
  { label: "Home", href: "/", Icon: House },
  { label: "Trending", href: "/trending", Icon: Flame },
  { label: "Categories", href: "/categories", Icon: LayoutGrid },
  { label: "Roadmaps", href: "/roadmaps", Icon: Map },
  { label: "Learning", href: "/learning", Icon: GraduationCap },
  { label: "Open Source", href: "/open-source", Icon: Heart },
  { label: "For You", href: "/for-you", Icon: Star },
];

export function Sidebar({ active }) {
  return (
    <aside className="sidebar">
      <nav className="side-nav">
        {SIDE.map((n) => (
          <Link key={n.label} href={n.href} className={active === n.label ? "active" : ""}>
            <span className="ic"><n.Icon size={18} strokeWidth={2} /></span>{n.label}
          </Link>
        ))}
      </nav>
      <div className="join-card">
        <h4>Join the community</h4>
        <p>Discover. Learn. Build. Together.</p>
        <Link className="signin-pill" href="/login"><GithubMark /><span>Sign in with GitHub</span></Link>
      </div>
      <img className="side-mountains" src={IMG["sidebar-mountains"]} alt="" />
      <div className="side-stats">
        <div className="row"><span className="ic"><User size={20} /></span><div><b>100M+</b><span>Developers</span></div></div>
        <div className="row"><span className="ic"><FolderGit2 size={20} /></span><div><b>420M+</b><span>Repositories</span></div></div>
        <div className="row"><span className="ic"><Users size={20} /></span><div><b style={{ fontSize: 13.5, paddingTop: 3 }}>A Global Community</b></div></div>
      </div>
      <div className="side-foot"><span className="heart"><Heart size={14} fill="currentColor" /></span><span>Built for developers.<br />Powered by open source.</span></div>
    </aside>
  );
}

export function Shell({ active, children }) {
  return (
    <>
      <TopNav />
      <div className="shell">
        <Sidebar active={active} />
        <div className="main-col"><main className="content">{children}</main></div>
      </div>
    </>
  );
}
export const AppShell = Shell;

export function RepoCard({ repo }) {
  return (
    <a href={`https://github.com/${repo.owner}/${repo.name}`} target="_blank" rel="noopener noreferrer" className="card repo-card repo-link">
      <div className="repo-card-head"><Avatar owner={repo.owner} src={repo.avatar} size={38} /><h3>{repo.owner} / {repo.name}</h3></div>
      <p className="desc">{repo.description}</p>
      <div className="repo-meta">
        <span><span className="dot" style={{ background: repo.langColor }} />{repo.language}</span>
        <span className="with-ic"><Star size={14} fill="currentColor" /> {repo.starsLabel}</span>
      </div>
      <div className="repo-foot">
        <span className={repo.difficulty === "Beginner friendly" ? "green" : ""}>{repo.difficulty}</span>
        <span className="lessons">{repo.lessons} lessons, {repo.hours} hours</span>
      </div>
    </a>
  );
}
