"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { RequireAuth } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import Onboarding from "@/components/Onboarding";
import { IMG } from "@/lib/images";
import { Clock, Flame, Award, Zap, Trophy, Search, Star, ArrowRight, Sparkles, GitBranch, ShieldCheck, Rocket, HeartHandshake, Blocks } from "lucide-react";

const COURSES = [
  { title: "GitHub Copilot: AI-Powered Development", cat: "AI & Copilot", level: "Intermediate", meta: "3.5 hrs • 12 lessons", Icon: Sparkles, tone: "violet", foot: "Start Course", },
  { title: "Advanced Git: Branching, Merging & Rebase", cat: "Git & Workflows", level: "Advanced", meta: "4 hrs • 15 lessons", Icon: GitBranch, tone: "cyan", foot: "Start Course" },
  { title: "GitHub Security: CodeQL & Dependabot", cat: "Security", level: "Advanced", meta: "3 hrs • 10 lessons", Icon: ShieldCheck, tone: "rose", foot: "Start Course" },
  { title: "GitHub Actions: Core Fundamentals", cat: "GitHub Actions", level: "Beginner", meta: "2.5 hrs • 8 lessons", Icon: Rocket, tone: "amber", foot: "Start Course" },
  { title: "Open Source Contribution Essentials", cat: "Open Source", level: "Beginner", meta: "2 hrs • 6 lessons", Icon: HeartHandshake, tone: "green", foot: "Start Course" },
  { title: "Building GitHub Apps & Integrations", cat: "DevOps", level: "Intermediate", meta: "5 hrs • 18 lessons", Icon: Blocks, tone: "blue", foot: "Start Course" },
];

export default function Learning() {
  const [filter, setFilter] = useState("All Courses");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Popular");
  const courses = useMemo(() => {
    let list = COURSES.filter((c) => (filter === "All Courses" || c.cat === filter || (filter === "Advanced" && c.level === "Advanced")) && c.title.toLowerCase().includes(query.toLowerCase()));
    if (sort === "Shortest") list = [...list].sort((a, b) => parseFloat(a.meta) - parseFloat(b.meta));
    if (sort === "Newest") list = [...list].reverse();
    return list;
  }, [filter, query, sort]);
  return (
    <RequireAuth>
    <Shell active="Learning">
      <Onboarding />
      <h1 className="page-title" style={{ fontSize: 29 }}>Learning &amp; Courses Hub</h1>
      <p className="page-sub">Master essential developer skills with hands-on courses, interactive labs, and paths.</p>
      <div className="learn-top">
        <section className="continue">
          <div className="continue-in">
            <div className="continue-head"><span className="eyebrow">CONTINUE LEARNING</span><span className="level">Intermediate</span><span className="continue-meta">12 lessons · ~3.5 hrs</span></div>
            <h2>Mastering GitHub Actions &amp; CI/CD Workflows</h2>
            <p className="muted continue-desc">Automate testing, build pipelines, and deploy directly to cloud environments.</p>
            <div className="continue-checks">
              {["YAML Workflows", "Automated Tests", "Cloud Deploy"].map((c) => <span key={c}>✓ {c}</span>)}
            </div>
            <p className="continue-pct">0% · Not started</p>
            <div className="continue-progress">
              <div className="bar"><i style={{ width: "0%" }} /></div>
            </div>
            <div className="continue-cta">
              <Link className="btn" href="/roadmaps">Start Course <ArrowRight size={15} /></Link>
              <Link className="continue-outline" href="/roadmaps">Choose a roadmap</Link>
            </div>
          </div>
          <div className="continue-art">
            <img src={IMG["astronaut"]} alt="Developer mascot" />
          </div>
        </section>
        <aside className="card">
          <h3 style={{ fontSize: 16 }}>Daily Streak &amp; Achievements</h3>
          <p className="with-ic" style={{ marginTop: 12, fontSize: 14 }}>No streak yet <Flame size={15} color="#f97316" fill="#f97316" /></p>
          <div className="streak-days">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <div key={d}><div className="d"><Flame size={17} color="#fb923c" fill="#f97316" /></div><span>{d}</span></div>
            ))}
          </div>
          <p style={{ marginTop: 16, fontSize: 14 }}>Achievements</p>
          <div className="achieve">
            <div><div className="a"><Award size={30} color="#38bdf8" /></div><span>CI/CD Master</span></div>
            <div><div className="a"><Zap size={30} color="#c084fc" fill="#a855f7" /></div><span>Git Wizard</span></div>
            <div><div className="a"><Trophy size={30} color="#fbbf24" /></div><span>Open Source Hero</span></div>
          </div>
          <p style={{ fontSize: 14, marginBottom: 10 }}>Level 1 &nbsp;•&nbsp; 0 XP</p>
          <div className="bar"><i style={{ width: "0%" }} /></div>
        </aside>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 14, marginBottom: 20 }}>
        <div className="chips">
          {["All Courses", "GitHub Actions", "Git & Workflows", "AI & Copilot", "DevOps", "Security", "Open Source", "Advanced"].map((c) => (
            <button key={c} type="button" onClick={() => setFilter(c)} className={`chip${filter === c ? " on" : ""}`}>{c}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <label className="top-search" style={{ marginLeft: 0, width: 210 }}>
            <Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses..." aria-label="Search courses" />
          </label>
          <div className="selects"><select aria-label="Sort courses" value={sort} onChange={(e) => setSort(e.target.value)}><option value="Popular">Sort by: Popular</option><option value="Newest">Sort by: Newest</option><option value="Shortest">Sort by: Shortest</option></select></div>
        </div>
      </div>

      <div className="course-grid">
        {courses.map((c) => (
          <article key={c.title} className="course">
            <div className="top">
              <h3>{c.title}</h3>
              <span className={`course-icon ${c.tone}`}><c.Icon size={26} strokeWidth={1.8} /></span>
            </div>
            <div className="course-meta-row">
              <span className={`level${c.level === "Beginner" ? " beginner" : ""}`}>{c.level}</span>
              <span className="meta with-ic"><Clock size={13} /> {c.meta}</span>
            </div>
            <div className="foot">
              <span className="with-ic" aria-disabled="true">Lessons coming soon</span><Link className="with-ic" href="/roadmaps">Related roadmap <ArrowRight size={14} /></Link>
            </div>
          </article>
        ))}
      </div>
      {courses.length === 0 && <p className="page-sub">No courses match this filter. <button type="button" className="chip" onClick={() => { setFilter("All Courses"); setQuery(""); }}>Reset filters</button></p>}
    </Shell>
    </RequireAuth>
  );
}
