"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth, RequireAuth } from "@/components/Auth";
import { readSaved, toggleSaved } from "@/lib/saved";
import { readOnboarding } from "@/lib/onboarding";
import { roadmapById } from "@/lib/roadmaps";
import { roadmapProgress } from "@/lib/progress";
import { Shell } from "@/components/Shell";
import { StarButton } from "@/components/Widgets";
import Avatar from "@/components/Avatar";
import WelcomeGreeting from "@/components/WelcomeGreeting";
import { Sparkles, Star, GitFork, TrendingUp, Bookmark, ArrowRight, X, Compass, Map, Heart } from "lucide-react";

const RECS = [
  { name: "microsoft/semantic-kernel", desc: "Build AI agents with ease using LLMs and semantic prompt templates.", tags: ["Python", "AI", "Agents"], stars: "83.2k", forks: "12.4k" },
  { name: "vercel/ai-sdk", desc: "The Vercel AI SDK is a toolkit for building AI-powered web applications in React, Svelte, and Vue.", tags: ["TypeScript", "React", "AI SDK"], stars: "28.4k", forks: "3.2k" },
  { name: "langchain-ai/langchain", desc: "Building applications with LLMs through composability and chaining.", tags: ["Python", "LLMs", "AI"], stars: "88.3k", forks: "14.1k" },
  { name: "supabase/supabase", desc: "The open source Firebase alternative. Build production-ready backends.", tags: ["PostgreSQL", "TypeScript", "Go"], stars: "65.2k", forks: "7.1k" },
];

export default function ForYou() {
  const { user } = useAuth();
  const [chip, setChip] = useState("All");
  const [data, setData] = useState({ uid: null, bookmarks: [], ob: null });
  useEffect(() => {
    setData({ uid: user?.uid || null, bookmarks: user ? readSaved(user.uid, "bookmarks") : [], ob: user ? readOnboarding(user.uid) : null });
  }, [user]);
  const ready = user && data.uid === user.uid;
  const bookmarks = ready ? data.bookmarks : [];
  const ob = ready ? data.ob : null;
  const interests = (ob?.interests || []).join(" ").toLowerCase();
  const why = (r) => {
    const hit = r.tags.find((t) => interests.includes(t.toLowerCase()));
    return hit ? `Matches your interest in ${hit}` : `Popular ${r.tags[0]} repository`;
  };
  const recs = RECS.filter((r) => chip === "All" || r.tags.join(" ").toLowerCase().includes(chip.split(" ")[0].toLowerCase()) || (chip === "Web Development" && r.tags.includes("React")));
  const selected = roadmapById(ob?.selectedRoadmap);
  const recommended = roadmapById(ob?.recommendedRoadmap);
  const learning = [selected, recommended && recommended.id !== selected?.id ? recommended : null].filter(Boolean)
    .map((rm) => ({ rm, prog: roadmapProgress(user.uid, rm) }));
  const toggleBm = (item) => user && setData((d) => ({ ...d, bookmarks: toggleSaved(user.uid, "bookmarks", item) }));

  return (
    <RequireAuth>
    <Shell active="For You">
    <div className="foryou-top">
        <div>
          <WelcomeGreeting />
          <p className="muted">Personalized repos, starter roadmaps, and bookmarks based on your interests.</p>
          <div className="forYouStats">
            <span><b>{bookmarks.length}</b><small>Bookmarks</small></span>
            <span><b>{learning[0] ? `${learning[0].prog.done}/${learning[0].rm.steps.length}` : "0"}</b><small>Steps</small></span>
            <span><b>{ob?.interests?.length || 0}</b><small>Topics</small></span>
          </div>
        </div>
        <section className="contrib-graph">
          <b style={{ fontSize: 14.5 }}>Contribution Activity</b>
          <span className="muted" style={{ fontSize: 13.5 }}> &nbsp;•&nbsp; No contribution data yet</span>
          <div className="graph-months">
            {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => <span key={m}>{m}</span>)}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ display: "grid", gridTemplateRows: "repeat(7,11px)", gap: 3, color: "var(--dim)", fontSize: 10.5, marginTop: 12 }}>
              <span>M</span><span /><span>W</span><span /><span>F</span><span /><span />
            </div>
            <div className="graph">{Array.from({ length: 52 * 7 }, (_, i) => <i key={i} />)}</div>
          </div>
          <div style={{ textAlign: "right", color: "var(--dim)", fontSize: 11.5, marginTop: 8 }}>Less &nbsp;<span className="legend-cells"><i /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /></span>&nbsp; More</div>
        </section>
      </div>

      <div className="two-col">
        <section className="card">
          <h2 className="with-ic" style={{ fontSize: 18, marginBottom: 16 }}><Sparkles size={18} color="#c084fc" /> Recommended Repositories for You</h2>
          <div className="chips" style={{ marginBottom: 18 }}>
            {["All", "AI & Machine Learning", "Web Development", "DevOps", "Python", "TypeScript"].map((c) => (
              <button key={c} type="button" onClick={() => setChip(c)} className={`chip${chip === c ? " on" : ""}`} style={{ padding: "5px 14px", fontSize: 13 }}>{c}</button>
            ))}
          </div>
          {recs.map((r, idx) => (
            <article key={r.name} className={`rec-card repo-card-link${idx === 0 ? " hot" : ""}`}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <div className="why">{why(r)}</div>
                  <h3><Avatar owner={r.name.split("/")[0]} size={26} />{r.name}</h3>
                  <p className="desc">{r.desc}</p>
                  <div className="meta-row" style={{ marginTop: 0 }}>
                    {r.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                    <span className="with-ic"><Star size={13} fill="currentColor" /> {r.stars}</span>
                    <span className="with-ic"><GitFork size={13} /> {r.forks}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
                  <StarButton repo={r.name} />
                  <button type="button" className="star-btn" onClick={() => toggleBm({ id: r.name, title: r.name })}>
                    {bookmarks.some((b) => b.id === r.name) ? "Bookmarked" : "Bookmark"}
                  </button>
                  <a className="star-btn forYouView" href={`https://github.com/${r.name}`} target="_blank" rel="noopener noreferrer">View</a>
                </div>
              </div>
            </article>
          ))}
          {recs.length === 0 && <p className="muted">No recommendations in this category yet.</p>}
          <Link className="btn ghost" style={{ width: "100%" }} href="/trending">View More Recommendations <ArrowRight size={14} /></Link>
        </section>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <aside className="card">
            <h3 className="with-ic" style={{ fontSize: 16.5, marginBottom: 8 }}><TrendingUp size={17} color="#a855f7" /> Your Learning Activity</h3>
            {learning.length === 0 ? (
              <p className="muted">No roadmap started yet. <Link href="/roadmaps" className="fy-link">Browse roadmaps</Link> or visit <Link href="/learning" className="fy-link">Learning</Link> to get a personalized recommendation.</p>
            ) : learning.map(({ rm, prog }) => (
              <div key={rm.id} className="activity-row">
                <div className="grow">
                  <b>{rm.title} Roadmap</b>
                  <p>{prog.done} of {rm.steps.length} steps completed · {prog.pct}%</p>
                  <div className="bar" style={{ height: 6 }}><i style={{ width: `${prog.pct}%` }} /></div>
                </div>
                <Link className="forYouStart" href={`/roadmaps/${rm.id}`}>{prog.done ? "Continue" : "Start"}</Link>
              </div>
            ))}
          </aside>
          <aside className="card side-list">
            <h3 className="with-ic" style={{ fontSize: 16.5, marginBottom: 8 }}><Bookmark size={17} color="#a855f7" /> Saved Bookmarks</h3>
            {bookmarks.length === 0
              ? <div className="item"><p>Save any repository to build your personal study list.</p><Link href="/trending" className="fy-link">Browse Trending <ArrowRight size={13} /></Link></div>
              : bookmarks.map((b) => (
                <div key={b.id} className="item fy-bm">
                  <span><b>{b.title}</b><p>Repository</p></span>
                  <button type="button" aria-label={`Remove bookmark ${b.title}`} onClick={() => toggleBm(b)}><X size={15} /></button>
                </div>
              ))}
          </aside>
          <aside className="card side-list">
            <h3 className="with-ic" style={{ fontSize: 16.5, marginBottom: 4 }}><Compass size={17} color="#a855f7" /> Quick Next Steps</h3>
            <p className="muted" style={{ fontSize: 13, marginBottom: 12 }}>Explore essential developer hubs.</p>
            <Link href="/roadmaps" className="forYouQuick"><Map size={16} /> 18 Role &amp; Skill Roadmaps <ArrowRight size={15} /></Link>
            <Link href="/ai-skills" className="forYouQuick"><Sparkles size={16} /> 8 AI Skill Tracks <ArrowRight size={15} /></Link>
            <Link href="/open-source" className="forYouQuick"><Heart size={16} /> Open Source Hub <ArrowRight size={15} /></Link>
          </aside>
        </div>
      </div>
    </Shell>
    </RequireAuth>
  );
}
