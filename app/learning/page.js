"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { RequireAuth } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import Onboarding from "@/components/Onboarding";
import { IMG } from "@/lib/images";
import { Clock, Flame, Award, Zap, Trophy, Search, Star, ArrowRight } from "lucide-react";

const COURSES = [
  { title: "GitHub Copilot: AI-Powered Development", cat: "AI & Copilot", level: "Intermediate", meta: "3.5 hrs • 12 lessons", img: IMG["course-1"], foot: "Start Course", },
  { title: "Advanced Git: Branching, Merging & Rebase", cat: "Git & Workflows", level: "Advanced", meta: "4 hrs • 15 lessons", img: IMG["course-2"], foot: "Start Course" },
  { title: "GitHub Security: CodeQL & Dependabot", cat: "Security", level: "Advanced", meta: "3 hrs • 10 lessons", img: IMG["course-3"], foot: "Start Course" },
  { title: "GitHub Actions: Core Fundamentals", cat: "GitHub Actions", level: "Beginner", meta: "2.5 hrs • 8 lessons", img: IMG["course-4"], foot: "Start Course" },
  { title: "Open Source Contribution Essentials", cat: "Open Source", level: "Beginner", meta: "2 hrs • 6 lessons", img: IMG["course-5"], foot: "Start Course" },
  { title: "Building GitHub Apps & Integrations", cat: "DevOps", level: "Intermediate", meta: "5 hrs • 18 lessons", img: IMG["course-6"], foot: "Start Course" },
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
          <img className="art" src={IMG["astronaut"]} alt="Astronaut Octocat with a laptop" />
          <div className="continue-in">
            <div className="eyebrow">CONTINUE LEARNING</div>
            <h2>Mastering GitHub Actions &amp; CI/CD Workflows</h2>
            <span className="level">Intermediate</span>
            <div style={{ display: "flex", justifyContent: "space-between", margin: "20px 0 10px", fontSize: 14 }}>
              <span>Not started yet</span>
              <span className="stars-today" style={{ padding: "2px 10px", fontSize: 12 }}>0%</span>
            </div>
            <div className="bar" style={{ maxWidth: 460 }}><i style={{ width: "0%" }} /></div>
            <p className="muted" style={{ margin: "18px 0 8px", fontSize: 14 }}>Automate testing, build pipelines, and deploy directly to cloud environments.</p>
            <p className="muted with-ic" style={{ fontSize: 13.5, marginBottom: 20 }}><Clock size={14} /> Start when you are ready</p>
            <Link className="btn" href="/roadmaps">Choose a roadmap <ArrowRight size={15} /></Link>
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
              <div>
                <h3>{c.title}</h3>
                <span className={`level${c.level === "Beginner" ? " beginner" : ""}`}>{c.level}</span>
                <p className="meta with-ic"><Clock size={13} /> {c.meta}</p>
              </div>
              <img src={c.img} alt="" />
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
