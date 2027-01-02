"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { RequireAuth, useAuth } from "@/components/Auth";
import { readOnboarding } from "@/lib/onboarding";
import { interestTopic } from "@/lib/personalize";
import { Shell } from "@/components/Shell";
import { IMG } from "@/lib/images";
import { LEARNING_VIDEOS } from "@/lib/learningVideos";
import { Clock, Flame, Award, Zap, Trophy, Search, Star, ArrowRight, Sparkles, GitBranch, ShieldCheck, Rocket, HeartHandshake, Blocks } from "lucide-react";


export default function Learning() {
  const { user } = useAuth();
  const [filter, setFilter] = useState("All");
  const [touched, setTouched] = useState(false);
  useEffect(() => { if (user && !touched) setFilter(interestTopic(readOnboarding(user.uid))); }, [user]); // eslint-disable-line react-hooks/exhaustive-deps
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Popular");
  const [playing, setPlaying] = useState(null);
  const [watched, setWatched] = useState([]);
  useEffect(() => { const h = (e) => { if (e.key === "Escape") setPlaying(null); }; window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); }, []);
  const courses = useMemo(() => {
    let list = LEARNING_VIDEOS.filter((v) => (query.trim() || filter === "All" || v.topic === filter) && `${v.title} ${v.channel}`.toLowerCase().includes(query.toLowerCase()));
    if (sort === "Newest") list = [...list].reverse();
    return list;
  }, [filter, query, sort]);
  return (
    <RequireAuth>
    <Shell active="Learning">
      <h1 className="page-title" style={{ fontSize: 29 }}>Learning Hub</h1>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 14, marginBottom: 20 }}>
        <div className="chips">
          {["All", "AI & LLMs", "Agents & RAG", "Git & CI/CD", "Web Dev", "DevOps", "Data"].map((c) => (
            <button key={c} type="button" onClick={() => { setTouched(true); setFilter(c); }} className={`chip${filter === c ? " on" : ""}`}>{c}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <label className="top-search" style={{ marginLeft: 0, width: 210 }}>
            <Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search videos, topics, or creators..." aria-label="Search videos" />
          </label>
          <div className="selects"><select aria-label="Sort courses" value={sort} onChange={(e) => setSort(e.target.value)}><option value="Popular">Sort by: Popular</option><option value="Newest">Sort by: Newest</option><option value="Shortest">Sort by: Shortest</option></select></div>
        </div>
      </div>

      {[
        { title: "AI & LLMs Path", slug: "ai-engineer", ids: [1, 2, 9] },
        { title: "Web & Full Stack Path", slug: "frontend", ids: [5, 6, 7] },
        { title: "DevOps & Cloud Path", slug: "devops", ids: [3, 4] },
        { title: "Data & Python Path", slug: "python", ids: [8] },
      ].map((path) => {
        const vids = courses.filter((v) => path.ids.includes(v.id));
        if (!vids.length) return null;
        return (
          <section key={path.title} className="learn-path">
            <div className="learn-path-head"><h2><i />{path.title}</h2><Link href={`/roadmaps/${path.slug}`}>View full roadmap →</Link></div>
            <div className="course-grid">
              {vids.map((v) => (
                <article key={v.id} className="course video-card" onClick={() => setPlaying(v)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter") setPlaying(v); }}>
                  <span className="video-thumb"><img src={`https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" /><span className="video-play">▶</span><span className="video-duration">{v.duration}</span></span>
                  <h3>{v.title}</h3>
                  <div className="course-meta-row"><span className="meta">{v.channel}</span><span className={`level${v.level === "Beginner" ? " beginner" : ""}`}>{v.level}</span></div>
                  <div className="foot">
                    <span className="with-ic course-go">{watched.includes(v.id) ? "Watched ✓" : "Watch now →"}</span>
                    {v.roadmapSlug && <Link className="with-ic" href={`/roadmaps/${v.roadmapSlug}`} onClick={(e) => e.stopPropagation()}>Roadmap →</Link>}
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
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
