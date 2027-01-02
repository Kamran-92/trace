"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth, RequireAuth } from "@/components/Auth";
import { readSaved, toggleSaved } from "@/lib/saved";
import { readOnboarding } from "@/lib/onboarding";
import { interestChip } from "@/lib/personalize";
import { roadmapById } from "@/lib/roadmaps";
import { roadmapProgress } from "@/lib/progress";
import { Shell } from "@/components/Shell";
import Avatar from "@/components/Avatar";
import WelcomeGreeting from "@/components/WelcomeGreeting";
import { Sparkles, Star, GitFork, Bookmark, ArrowRight, X, Compass } from "lucide-react";

const RECS = [
  { name: "vllm-project/vllm", desc: "Fast, memory-efficient inference engine for LLMs.", tags: ["Python", "AI", "Inference"], stars: "100k", forks: "27.2k" },
  { name: "browser-use/browser-use", desc: "Stealth browser infrastructure for AI agents.", tags: ["Python", "AI", "Agents"], stars: "124.9k", forks: "14.1k" },
  { name: "crewAIInc/crewAI", desc: "Framework for orchestrating autonomous AI agents.", tags: ["Python", "AI", "Agents"], stars: "62.5k", forks: "9.7k" },
  { name: "modelcontextprotocol/servers", desc: "MCP servers connecting AI to tools and data.", tags: ["TypeScript", "AI", "MCP"], stars: "93.4k", forks: "12.1k" },
  { name: "pydantic/pydantic-ai", desc: "How Python does AI: agents, embeddings and every model, type-safe.", tags: ["Python", "AI", "Agents"], stars: "22k", forks: "3.7k" },
  { name: "vercel/ai", desc: "AI toolkit for TypeScript from the creators of Next.js.", tags: ["TypeScript", "Web Development", "AI SDK"], stars: "28.8k", forks: "6.2k" },
  { name: "supabase/supabase", desc: "Open-source Postgres platform for production backends.", tags: ["PostgreSQL", "Web Development"], stars: "116.8k", forks: "14.9k" },
  { name: "microsoft/semantic-kernel", desc: "Integrate cutting-edge LLM technology quickly into your apps.", tags: ["Python", "AI", "Agents"], stars: "28.9k", forks: "5k" },
  { name: "vercel/next.js", desc: "The React framework for full-stack web applications.", tags: ["TypeScript", "Web Development"], stars: "144.3k", forks: "32.2k" },
  { name: "shadcn-ui/ui", desc: "Accessible, customizable React components built with Tailwind.", tags: ["TypeScript", "Web Development"], stars: "132.3k", forks: "11.3k" },
  { name: "tailwindlabs/tailwindcss", desc: "Utility-first CSS framework for rapid modern interfaces.", tags: ["CSS", "Web Development"], stars: "99.5k", forks: "5.8k" },
  { name: "vitejs/vite", desc: "Next-generation frontend tooling for fast web builds.", tags: ["TypeScript", "Web Development"], stars: "85.2k", forks: "9.4k" },
  { name: "docker/compose", desc: "Define and run multi-container Docker applications.", tags: ["DevOps", "Docker"], stars: "39.8k", forks: "5.9k" },
  { name: "kubernetes/kubernetes", desc: "Production-grade container orchestration platform.", tags: ["DevOps", "Kubernetes"], stars: "128.1k", forks: "44.7k" },
  { name: "hashicorp/terraform", desc: "Infrastructure as code for any cloud provider.", tags: ["DevOps", "Terraform"], stars: "50.7k", forks: "10.6k" },
  { name: "grafana/grafana", desc: "Observability dashboards for metrics, logs and traces.", tags: ["DevOps", "Grafana"], stars: "78.7k", forks: "15k" },
];

export default function ForYou() {
  const { user } = useAuth();
  const [chip, setChip] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [data, setData] = useState({ uid: null, bookmarks: [], ob: null });
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    const ob = user ? readOnboarding(user.uid) : null;
    setData({ uid: user?.uid || null, bookmarks: user ? readSaved(user.uid, "bookmarks") : [], ob });
    if (!touched) setChip(interestChip(ob));
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps
  const ready = user && data.uid === user.uid;
  const bookmarks = ready ? data.bookmarks : [];
  const ob = ready ? data.ob : null;
  const filtered = RECS.filter((r) => chip === "All" || r.tags.join(" ").toLowerCase().includes(chip.split(" ")[0].toLowerCase()) || (chip === "Web Development" && (r.tags.includes("React") || r.tags.includes("Web Development"))));
  const recs = showAll ? filtered : filtered.slice(0, 4);
  const active = roadmapById(ob?.selectedRoadmap) || roadmapById(ob?.recommendedRoadmap);
  const prog = active && user ? roadmapProgress(user.uid, active) : null;
  const toggleBm = (item) => user && setData((d) => ({ ...d, bookmarks: toggleSaved(user.uid, "bookmarks", item) }));

  return (
    <RequireAuth>
    <Shell active="For You">
    <div className="fy-page">
      <section className="fy-banner">
        <div>
          <WelcomeGreeting />
          <div className="fy-stats">
            <span>{active ? `${active.title} Roadmap · ${prog.done} / ${active.steps.length} steps` : "No roadmap selected yet"}</span>
            <span>{bookmarks.length} Bookmarks</span>
            <span>{ob?.interests?.length || 0} Topics</span>
          </div>
        </div>
        {active && <Link className="btn fy-continue" href={`/roadmaps/${active.id}`}>Continue {active.title} <ArrowRight size={15} /></Link>}
      </section>

      <h2 className="with-ic fy-rec-title"><Sparkles size={18} color="#c084fc" /> Recommended Repositories for You</h2>
      <div className="chips" style={{ marginBottom: 18 }}>
        {["All", "AI & Machine Learning", "Web Development", "DevOps", "Python", "TypeScript"].map((c) => (
          <button key={c} type="button" onClick={() => { setTouched(true); setChip(c); setShowAll(false); }} className={`chip${chip === c ? " on" : ""}`} style={{ padding: "5px 14px", fontSize: 13 }}>{c}</button>
        ))}
      </div>
      <div className="fy-grid">
        {recs.map((r) => (
          <article key={r.name} className="fy-card">
            <div className="fy-card-head">
              <h3><Avatar owner={r.name.split("/")[0]} size={26} />{r.name}</h3>
              <span className="fy-card-actions">
                <button type="button" className="star-btn" aria-label="Bookmark repository" title="Bookmark" onClick={() => toggleBm({ id: r.name, title: r.name })}>
                  <Bookmark size={15} fill={bookmarks.some((b) => b.id === r.name) ? "currentColor" : "none"} />
                </button>
                <a className="star-btn forYouView" href={`https://github.com/${r.name}`} target="_blank" rel="noopener noreferrer">View</a>
              </span>
            </div>
            <p className="desc">{r.desc}</p>
            <div className="meta-row" style={{ marginTop: 0 }}>
              {[r.tags[0], r.tags[r.tags.length - 1]].filter((t, i, a) => a.indexOf(t) === i).map((t) => <span key={t} className="tag">{t}</span>)}
              <span className="with-ic" style={{ marginLeft: "auto" }}><Star size={13} fill="currentColor" /> {r.stars}</span>
            </div>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <p className="muted">No recommendations in this category yet.</p>}
      {filtered.length > 4 && !showAll && (
        <button type="button" className="fy-more" onClick={() => setShowAll(true)}>View More Recommendations <ArrowRight size={14} /></button>
      )}

      <div className="fy-bottom">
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
          <h3 className="with-ic" style={{ fontSize: 16.5, marginBottom: 8 }}><Compass size={17} color="#a855f7" /> Quick Next Steps</h3>
          <Link href="/roadmaps" className="forYouQuick">Role &amp; Skill Roadmaps <ArrowRight size={15} /></Link>
          <Link href="/ai-skills" className="forYouQuick">AI Skill Tracks <ArrowRight size={15} /></Link>
        </aside>
      </div>
    </div>
    </Shell>
    </RequireAuth>
  );
}
