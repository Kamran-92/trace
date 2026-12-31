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
import { Sparkles, Star, GitFork, TrendingUp, Bookmark, ArrowRight, X } from "lucide-react";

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
    <div className="fy-page">
      <div className="fy-top">
        <div>
          <WelcomeGreeting />
          <p className="muted">Repositories and learning picked from your interests and progress.</p>
        </div>
        <section className="card fy-contrib">
          <b>Contribution Activity</b>
          <p className="muted">No contribution data yet. GitHub contribution syncing is not connected, so nothing is shown here rather than a fabricated graph.</p>
        </section>
      </div>

      <div className="fy-grid">
        <section className="card fy-card">
          <h2 className="with-ic"><Sparkles size={18} color="#c084fc" /> Recommended Repositories for You</h2>
          <div className="chips fy-chips">
            {["All", "AI & Machine Learning", "Web Development", "DevOps", "Python", "TypeScript"].map((c) => (
              <button key={c} type="button" onClick={() => setChip(c)} className={`chip${chip === c ? " on" : ""}`}>{c}</button>
            ))}
          </div>
          {recs.map((r) => (
            <article key={r.name} className="rec-card fy-rec">
              <div className="fy-rec-head">
                <div>
                  <div className="why">{why(r)}</div>
                  <h3><Avatar owner={r.name.split("/")[0]} size={26} />{r.name}</h3>
                  <p className="desc">{r.desc}</p>
                  <div className="meta-row">
                    {r.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                    <span className="with-ic"><Star size={13} fill="currentColor" /> {r.stars}</span>
                    <span className="with-ic"><GitFork size={13} /> {r.forks}</span>
                  </div>
                </div>
                <div className="fy-rec-actions">
                  <StarButton repo={r.name} />
                  <button type="button" className="star-btn" onClick={() => toggleBm({ id: r.name, title: r.name })}>
                    {bookmarks.some((b) => b.id === r.name) ? "Bookmarked" : "Bookmark"}
                  </button>
                  <a className="star-btn" href={`https://github.com/${r.name}`} target="_blank" rel="noopener noreferrer">View</a>
                </div>
              </div>
            </article>
          ))}
          {recs.length === 0 && <p className="muted">No recommendations in this category yet.</p>}
          <Link className="btn ghost fy-more" href="/trending">View More Recommendations <ArrowRight size={14} /></Link>
        </section>

        <div className="fy-side">
          <aside className="card fy-card">
            <h3 className="with-ic"><TrendingUp size={17} color="#a855f7" /> Your Learning Activity</h3>
            {learning.length === 0 ? (
              <p className="muted">No roadmap started yet. <Link href="/roadmaps" className="fy-link">Browse roadmaps</Link> or visit <Link href="/learning" className="fy-link">Learning</Link> to get a personalized recommendation.</p>
            ) : learning.map(({ rm, prog }) => (
              <div key={rm.id} className="activity-row">
                <div className="grow">
                  <b>{rm.title} Roadmap</b>
                  <p>{prog.done} of {rm.steps.length} steps completed · {prog.pct}%</p>
                  <div className="bar"><i style={{ width: `${prog.pct}%` }} /></div>
                </div>
                <Link className="star-btn" href={`/roadmaps/${rm.id}`}>{prog.done ? "Continue" : "Start"}</Link>
              </div>
            ))}
          </aside>
          <aside className="card fy-card side-list">
            <h3 className="with-ic"><Bookmark size={17} color="#a855f7" /> Saved Bookmarks</h3>
            {bookmarks.length === 0
              ? <div className="item"><p>No bookmarks yet. Use Bookmark on a recommended repository.</p></div>
              : bookmarks.map((b) => (
                <div key={b.id} className="item fy-bm">
                  <span><b>{b.title}</b><p>Repository</p></span>
                  <button type="button" aria-label={`Remove bookmark ${b.title}`} onClick={() => toggleBm(b)}><X size={15} /></button>
                </div>
              ))}
          </aside>
        </div>
      </div>
    </div>
    </Shell>
    </RequireAuth>
  );
}
