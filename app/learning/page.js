"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { RequireAuth } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import Onboarding from "@/components/Onboarding";
import { IMG } from "@/lib/images";
import { LEARNING_VIDEOS } from "@/lib/learningVideos";
import { Clock, Flame, Award, Zap, Trophy, Search, Star, ArrowRight, Sparkles, GitBranch, ShieldCheck, Rocket, HeartHandshake, Blocks } from "lucide-react";


export default function Learning() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Popular");
  const [playing, setPlaying] = useState(null);
  const [watched, setWatched] = useState([]);
  useEffect(() => { const h = (e) => { if (e.key === "Escape") setPlaying(null); }; window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); }, []);
  const courses = useMemo(() => {
    let list = LEARNING_VIDEOS.filter((v) => (filter === "All" || v.topic === filter) && `${v.title} ${v.channel}`.toLowerCase().includes(query.toLowerCase()));
    if (sort === "Newest") list = [...list].reverse();
    return list;
  }, [filter, query, sort]);
  return (
    <RequireAuth>
    <Shell active="Learning">
      <Onboarding />
      <h1 className="page-title" style={{ fontSize: 29 }}>Learning &amp; Courses Hub</h1>
      <div className="learn-top">
        <aside className="card learn-streak streak-bar">
          <div className="streak-zone">
            <h3 style={{ fontSize: 16 }}>Daily Streak</h3>
            <p className="with-ic" style={{ marginTop: 8, fontSize: 14 }}>No streak yet <Flame size={15} color="#f97316" fill="#f97316" /></p>
            <div className="streak-days">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <div key={d}><div className="d"><Flame size={17} color="#fb923c" fill="#f97316" /></div><span>{d}</span></div>
              ))}
            </div>
          </div>
          <div className="streak-zone streak-xp">
            <p style={{ fontSize: 14, marginBottom: 10 }}>Level 1 &nbsp;•&nbsp; 0 XP</p>
            <div className="bar"><i style={{ width: "0%" }} /></div>
          </div>
          <div className="streak-zone">
            <p style={{ fontSize: 14 }}>Achievements</p>
            <div className="achieve">
              <div><div className="a"><Award size={30} color="#38bdf8" /></div><span>CI/CD Master</span></div>
              <div><div className="a"><Zap size={30} color="#c084fc" fill="#a855f7" /></div><span>Git Wizard</span></div>
              <div><div className="a"><Trophy size={30} color="#fbbf24" /></div><span>Open Source Hero</span></div>
            </div>
          </div>
        </aside>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 14, marginBottom: 20 }}>
        <div className="chips">
          {["All", "AI & LLMs", "Agents & RAG", "Git & CI/CD", "Web Dev", "DevOps", "Data"].map((c) => (
            <button key={c} type="button" onClick={() => setFilter(c)} className={`chip${filter === c ? " on" : ""}`}>{c}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <label className="top-search" style={{ marginLeft: 0, width: 210 }}>
            <Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search videos..." aria-label="Search videos" />
          </label>
          <div className="selects"><select aria-label="Sort courses" value={sort} onChange={(e) => setSort(e.target.value)}><option value="Popular">Sort by: Popular</option><option value="Newest">Sort by: Newest</option><option value="Shortest">Sort by: Shortest</option></select></div>
        </div>
      </div>

      <div className="course-grid">
        {courses.map((v) => (
          <article key={v.id} className="course video-card" onClick={() => setPlaying(v)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter") setPlaying(v); }}>
            <span className="video-thumb"><img src={`https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" /><span className="video-play">▶</span></span>
            <h3>{v.title}</h3>
            <div className="course-meta-row">
              <span className={`level${v.level === "Beginner" ? " beginner" : ""}`}>{v.level}</span>
              <span className="meta with-ic"><Clock size={13} /> {v.duration} · {v.channel}</span>
            </div>
            <div className="foot">
              <span className="with-ic course-go">{watched.includes(v.id) ? "Watched ✓" : "Watch now"} <ArrowRight size={14} /></span>
              {v.roadmapSlug && <Link className="with-ic" href={`/roadmaps/${v.roadmapSlug}`} onClick={(e) => e.stopPropagation()}>Related roadmap <ArrowRight size={14} /></Link>}
            </div>
          </article>
        ))}
      </div>
      {courses.length === 0 && <p className="page-sub">No videos match this filter. <button type="button" className="chip" onClick={() => { setFilter("All"); setQuery(""); }}>Reset filters</button></p>}
      {playing && (
        <div className="video-modal" onClick={() => setPlaying(null)}>
          <div className="video-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal-head"><h3>{playing.title}</h3><button type="button" aria-label="Close" onClick={() => setPlaying(null)}>×</button></div>
            <div className="video-frame"><iframe src={`https://www.youtube.com/embed/${playing.youtubeId}?autoplay=1`} title={playing.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /></div>
            <button type="button" className="chip" onClick={() => setWatched((w) => w.includes(playing.id) ? w.filter((x) => x !== playing.id) : [...w, playing.id])}>{watched.includes(playing.id) ? "Watched ✓" : "Mark as watched"}</button>
          </div>
        </div>
      )}
    </Shell>
    </RequireAuth>
  );
}
