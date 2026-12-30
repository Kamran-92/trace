import Link from "next/link";
import { RequireAuth } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { IMG } from "@/lib/images";
import Avatar from "@/components/Avatar";
import { Search, Clock, FolderGit2, Users, CirclePlus, Calendar, BookOpen, Star, Trophy, Medal, ArrowRight } from "lucide-react";

const ISSUES = [
  { name: "microsoft / semantic-kernel", desc: "#2148 Fix markdown parsing in ChatCompletion prompt · 83.2k stars · 24 comments", lang: "C#" },
  { name: "huggingface / transformers", desc: "#28410 Update docstrings for ViT-MAE feature extractor · 171k stars · 18 comments", lang: "Python" },
  { name: "vercel / next.js", desc: "#58321 Fix router-link prefetch edge case in dev mode · 133k stars · 32 comments", lang: "TypeScript" },
  { name: "docker / compose", desc: "#10943 Add validation warning for duplicate service names · 74.1k stars · 14 comments", lang: "Go", noHelp: true },
  { name: "python / cpython", desc: "#112903 Add unit test for concurrent.futures shutdown · 54.2k stars · 9 comments", lang: "Python" },
];
const CONTRIBUTORS = [
  ["torvalds", "342 contributions", "trophy"], ["gaearon", "281 contributions", "#2"],
  ["sindresorhus", "215 contributions", "medal"], ["yyx990803", "198 contributions", ""],
  ["antfu", "164 contributions", ""],
];
const EVENTS = [
  { title: "GitHub Open Source Summit", when: "Jan 24–26 • Virtual Hackathon", desc: "Collaborate live with core maintainers and make PRs.", btn: "Register" },
  { title: "Good First Issue Sprint", when: "Feb 12 • Global Online Workshop", desc: "Step-by-step guidance on making your first contribution.", btn: "Join Sprint" },
  { title: "Maintainer Q&A: Getting Started", when: "Feb 19 • Live Mentorship", desc: "Live panel discussing codebases, reviews, and best practices.", btn: "Watch Live" },
];

export default function OpenSource() {
  return (
    <RequireAuth>
    <Shell active="Open Source">
      <section className="hero hero-home" style={{ minHeight: 265 }}>
        <img className="hero-img" src={IMG["hero-cat"]} alt="Chibi cat mascot with visor headset and laptop on a rocky peak under a huge full moon" />
        <div className="hero-in">
          <h1 style={{ fontSize: 50 }}>Open <span className="grad-p">Source</span> Hub</h1>
          <p style={{ fontSize: 16.5 }}>Contribute, collaborate, and build the future together. Discover beginner-friendly issues, join community events, and make your first open source contribution.</p>
          <div style={{ display: "flex", gap: 14, marginBottom: 20 }}>
            <Link className="btn" href="#issues"><Search size={16} /> Find Good First Issues</Link>
            <Link className="btn ghost" href="/explore">Browse Projects</Link>
          </div>
          <div className="stat-pills">
            <span className="stat-pill"><Clock size={14} color="#38bdf8" /> 14.2k+ Active Issues</span>
            <span className="stat-pill"><FolderGit2 size={14} color="#38bdf8" /> 3.8k+ Participating Repos</span>
            <span className="stat-pill"><Users size={14} color="#38bdf8" /> 85k+ Contributors</span>
          </div>
        </div>
      </section>

      <div className="two-col">
        <section className="card" id="issues">
          <div className="panel-head"><h2><CirclePlus size={19} color="#a855f7" /> Beginner-Friendly Issues</h2><Link className="see-all" href="/explore">See all <ArrowRight size={13} /></Link></div>
          <div style={{ display: "flex", gap: 26, fontSize: 14, color: "var(--muted)", marginBottom: 6, flexWrap: "wrap" }}>
            <b style={{ color: "#fff", borderBottom: "2px solid #8b5cf6", paddingBottom: 6 }}>All</b>
            {["Web Dev", "Machine Learning", "Python", "JavaScript", "Documentation"].map((t) => <Link key={t} href={`/explore?q=${encodeURIComponent(t)}`}>{t}</Link>)}
          </div>
          {ISSUES.map((i) => (
            <a key={i.name} className="issue-row repo-link" href={`https://github.com/${i.name.replaceAll(" ", "")}/issues/${i.desc.match(/#(\d+)/)[1]}`} target="_blank" rel="noopener noreferrer">
              <Avatar owner={i.name.split(" ")[0]} size={30} />
              <span><span className="name">{i.name}</span><br /><span className="desc">{i.desc}</span></span>
              <span className="tags">
                <span className="lbl-good">good first issue</span>
                {!i.noHelp && <span className="lbl-help">help wanted</span>}
                <span className="tag">{i.lang}</span>
              </span>
            </a>
          ))}
        </section>
        <aside className="card">
          <div className="panel-head" style={{ marginBottom: 4 }}><h2 style={{ fontSize: 17 }}><Users size={17} color="#a855f7" /> Top Contributors</h2><Link className="see-all" href="/for-you">See all <ArrowRight size={13} /></Link></div>
          <p className="muted" style={{ fontSize: 13, marginBottom: 10 }}>Monthly top contributors in the community</p>
          {CONTRIBUTORS.map(([name, sub, medal], i) => (
            <div key={name} className="contrib-row">
              <span className="rank">{i + 1}</span>
              <Avatar owner={name} size={34} round />
              <span><b>@{name}</b><span>{sub}</span></span>
              {medal && <span className="medal-pill">{medal === "trophy" ? <Trophy size={14} color="#fbbf24" /> : <Medal size={14} color="#d97706" />} #{i + 1}</span>}
            </div>
          ))}
        </aside>
      </div>

      <div className="two-col">
        <section className="card">
          <div className="panel-head"><h2><Calendar size={19} color="#a855f7" /> Featured Community Events</h2><Link className="see-all" href="/explore">Explore repositories <ArrowRight size={13} /></Link></div>
          <div className="event-grid">
            {EVENTS.map((e) => (
              <article key={e.title} className="event">
                <h4>{e.title}</h4><div className="when">{e.when}</div><p>{e.desc}</p>
                <span className="btn small" aria-disabled="true" title="Registration details coming soon">{e.btn} — details coming soon</span>
              </article>
            ))}
          </div>
        </section>
        <aside className="card">
          <h2 style={{ fontSize: 17, marginBottom: 14 }}><BookOpen size={17} color="#a855f7" /> Contributor Resources</h2>
          <b>New to Open Source?</b>
          <p className="muted" style={{ fontSize: 13.5, margin: "6px 0 16px" }}>Learn how to find issues, open pull requests, and collaborate with maintainers.</p>
          <div style={{ display: "flex", gap: 14, alignItems: "center", border: "1px solid var(--line)", borderRadius: 12, padding: 12, background: "#14142e" }}>
            <img src={IMG["guide-thumb"]} alt="" style={{ width: 104, height: 62, objectFit: "cover", borderRadius: 9 }} />
            <div><b style={{ fontSize: 14 }}>Guide to Your First PR</b><br /><Link className="btn ghost small" style={{ marginTop: 9 }} href="/learning">Start Learning <ArrowRight size={14} /></Link></div>
          </div>
        </aside>
      </div>
    </Shell>
    </RequireAuth>
  );
}
