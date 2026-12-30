"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/Auth";
import { readSaved, toggleSaved } from "@/lib/saved";
import { RequireAuth } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { StarButton } from "@/components/Widgets";
import Avatar from "@/components/Avatar";
import WelcomeGreeting from "@/components/WelcomeGreeting";
import { Sparkles, Star, GitFork, User, TrendingUp, Bookmark, Users, ArrowRight } from "lucide-react";

const RECS = [
  { why: "Based on your interest in AI & Machine Learning", name: "microsoft/semantic-kernel", desc: "Build AI agents with ease using LLMs and semantic prompt templates.", tags: ["Python", "AI", "Agents"], stars: "83.2k", forks: "12.4k", hot: true, note: "Sarah Jenkins and 2 others starred this" },
  { why: "Based on your interest in Web Development", name: "vercel/ai-sdk", desc: "The Vercel AI SDK is a toolkit for building AI-powered web applications in React, Svelte, and Vue.", tags: ["TypeScript", "React", "AI SDK"], stars: "28.4k", forks: "3.2k" },
  { why: "Because you starred similar AI repositories", name: "langchain-ai/langchain", desc: "Building applications with LLMs through composability and chaining.", tags: ["Python", "LLMs", "AI"], stars: "88.3k", forks: "14.1k" },
  { why: "Trending in your DevOps & Cloud network", name: "supabase/supabase", desc: "The open source Firebase alternative. Build production-ready backends.", tags: ["PostgreSQL", "TypeScript", "Go"], stars: "65.2k", forks: "7.1k" },
];
const ACTIVITY = [
  { title: "Next.js & AI Integration Course", sub: "Not started yet", pct: 0, btn: "Start" },
  { title: "System Design Roadmap", sub: "Not started yet", pct: 0, btn: "Start" },
  { title: "Docker & Kubernetes Basics", sub: "Not started yet", pct: 0, btn: "Start" },
];

export default function ForYou() {
  const { user } = useAuth();
  const [chip, setChip] = useState("All");
  const [bm, setBm] = useState({ uid: null, list: [] });
  useEffect(() => { setBm({ uid: user?.uid || null, list: user ? readSaved(user.uid, "bookmarks") : [] }); }, [user]);
  const bookmarks = user && bm.uid === user.uid ? bm.list : [];
  const recs = RECS.filter((r) => chip === "All" || r.tags.join(" ").toLowerCase().includes(chip.split(" ")[0].toLowerCase()) || (chip === "Web Development" && r.tags.includes("React")));
  const cells = Array.from({ length: 52 * 7 }, (_, i) => {
    const v = 0;
    return v > 0.82 ? "l4" : v > 0.62 ? "l3" : v > 0.42 ? "l2" : v > 0.24 ? "l1" : "";
  });
  return (
    <RequireAuth>
    <Shell active="For You">
      <div className="foryou-top">
        <div>
          <WelcomeGreeting />
          <p className="muted">Here’s what’s happening across your network and recommended for you today.</p>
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
            <div className="graph">{cells.map((c, i) => <i key={i} className={c} />)}</div>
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
          {recs.map((r) => (
            <article key={r.name} className={`rec-card repo-card-link${r.hot ? " hot" : ""}`}>
              <a className="repo-stretch" href={`https://github.com/${r.name}`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${r.name} on GitHub`} />
              <div style={{ display: "flex", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <div className="why">{r.why}</div>
                  <h3><Avatar owner={r.name.split("/")[0]} size={26} />{r.name}</h3>
                  <p className="desc">{r.desc}</p>
                  <div className="meta-row" style={{ marginTop: 0 }}>
                    {r.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                    <span className="with-ic"><Star size={13} fill="currentColor" /> {r.stars}</span><span className="with-ic"><GitFork size={13} /> {r.forks}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
                  <StarButton repo={r.name} /><button type="button" className="star-btn" onClick={() => user && setBm({ uid: user.uid, list: toggleSaved(user.uid, "bookmarks", { id: r.name, title: r.name }) })}>{bookmarks.some((b) => b.id === r.name) ? "Bookmarked" : "Bookmark"}</button>
                  {r.hot && <a className="star-btn" href={`https://github.com/${r.name}`} target="_blank" rel="noopener noreferrer">View</a>}
                </div>
              </div>
              {r.note && <div className="muted" style={{ textAlign: "right", fontSize: 12.5, marginTop: 10 }}><User size={13} /> {r.note}</div>}
            </article>
          ))}
          <Link className="btn ghost" style={{ width: "100%" }} href="/trending">View More Recommendations <ArrowRight size={14} /></Link>
        </section>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <aside className="card">
            <h3 className="with-ic" style={{ fontSize: 16.5, marginBottom: 8 }}><TrendingUp size={17} color="#a855f7" /> Your Learning Activity</h3>
            {ACTIVITY.map((a) => (
              <div key={a.title} className="activity-row">
                <div className="grow">
                  <b>{a.title}</b><p>{a.sub}</p>
                  <div className="bar" style={{ height: 6 }}><i style={{ width: `${a.pct}%` }} /></div>
                </div>
                <Link className="star-btn" href="/learning">{a.btn}</Link>
              </div>
            ))}
          </aside>
          <aside className="card side-list">
            <h3 className="with-ic" style={{ fontSize: 16.5, marginBottom: 8 }}><Bookmark size={17} color="#a855f7" /> Saved Bookmarks</h3>
            {bookmarks.length === 0 ? <div className="item"><p>No bookmarks yet. Use Bookmark on a recommended repository.</p></div>
              : bookmarks.map((b) => <div key={b.id} className="item"><b>{b.title}</b><p>Repository</p></div>)}
          </aside>
          <aside className="card side-list">
            <h3 className="with-ic" style={{ fontSize: 16.5, marginBottom: 8 }}><Users size={17} color="#a855f7" /> Trending in Your Network</h3>
            <div className="item"><p><b style={{ color: "#fff" }}>Sarah Jenkins</b> and 3 others starred <b style={{ color: "#c4b5fd" }}>langchain-ai/langchain</b></p></div>
            <div className="item"><p><b style={{ color: "#fff" }}>David Chen</b> contributed to <b style={{ color: "#c4b5fd" }}>vercel/next.js</b></p></div>
            <div className="item"><p>Trending repo: <b style={{ color: "#c4b5fd" }}>ollama/ollama</b> (+1.2k stars today)</p></div>
            <div className="item"><p><b style={{ color: "#fff" }}>Alex Rivera</b> opened a pull request in <b style={{ color: "#c4b5fd" }}>supabase/supabase</b></p></div>
            <div className="item"><p>Active topics: <b style={{ color: "#c4b5fd" }}>LLMs, React Server Components, Rust</b></p></div>
          </aside>
        </div>
      </div>
    </Shell>
    </RequireAuth>
  );
}
