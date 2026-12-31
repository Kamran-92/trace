"use client";
import { useEffect, useMemo, useState } from "react";
import { AppShell, RepoCard } from "@/components/Shell";
import { repositories } from "@/lib/data";
import { Search, Compass, Star, GitFork } from "lucide-react";
import Avatar from "@/components/Avatar";
import Link from "next/link";
import { CATEGORY_REPOS } from "@/lib/categoryRepos";

const LANGS = ["JavaScript", "TypeScript", "C", "Go", "Python"];
const DIFFS = ["Beginner friendly", "Intermediate", "Advanced"];

export default function Explore() {
  const [q, setQ] = useState("");
  const [langs, setLangs] = useState([]);
  const [diffs, setDiffs] = useState([]);
  const [roadmapOnly, setRoadmapOnly] = useState(false);
  const [sort, setSort] = useState("stars");
  const [live, setLive] = useState(null);
  const [liveState, setLiveState] = useState("loading");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("q");
    if (p) setQ(p);
  }, []);

  useEffect(() => {
    const term = q.trim();
    if (!term) { setLive(null); setLiveState("idle"); return; }
    setLiveState("loading");
    const t = setTimeout(async () => {
      try {
        const lang = langs.length === 1 ? `&language=${encodeURIComponent(langs[0])}` : "";
        const res = await fetch(`/api/github/trending?q=${encodeURIComponent(term)}${lang}&per_page=6`);
        const data = await res.json();
        if (data.source === "github") { setLive(data.repos); setLiveState("live"); }
        else { setLive(null); setLiveState("fallback"); }
      } catch { setLive(null); setLiveState("fallback"); }
    }, 450);
    return () => clearTimeout(t);
  }, [q, langs]);

  const toggle = (list, set, v) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const results = useMemo(() => {
    let r = repositories.filter((repo) => {
      const text = `${repo.owner} ${repo.name} ${repo.description} ${repo.language}`.toLowerCase();
      if (q && !text.includes(q.toLowerCase())) return false;
      if (langs.length && !langs.includes(repo.language)) return false;
      if (diffs.length && !diffs.includes(repo.difficulty)) return false;
      if (roadmapOnly && !repo.hasRoadmap) return false;
      return true;
    });
    if (sort === "stars") r = [...r].sort((a, b) => b.stars - a.stars);
    if (sort === "lessons") r = [...r].sort((a, b) => b.lessons - a.lessons);
    if (sort === "name") r = [...r].sort((a, b) => a.name.localeCompare(b.name));
    return r;
  }, [q, langs, diffs, roadmapOnly, sort]);

  const showLive = live && !diffs.length && !roadmapOnly;
  const liveResults = useMemo(() => {
    if (!live) return [];
    let r = live.filter((repo) => !langs.length || langs.includes(repo.language));
    if (sort === "stars") r = [...r].sort((a, b) => b.stars - a.stars);
    if (sort === "name") r = [...r].sort((a, b) => a.name.localeCompare(b.name));
    return r;
  }, [live, langs, sort]);

  return (
    <AppShell active="Explore">
      <h1 className="page-title with-ic"><Compass size={30} color="#a855f7" /> Explore repositories</h1>
      {CATEGORY_REPOS[q.trim()] && <p className="page-sub">{CATEGORY_REPOS[q.trim()].summary}{CATEGORY_REPOS[q.trim()].roadmap && <> <Link href={`/roadmaps/${CATEGORY_REPOS[q.trim()].roadmap}`}>View {q.trim()} Roadmap →</Link></>}</p>}
      <div className="explore-search-wrap"><Search size={18} /><input className="explore-search" placeholder="Search by name or topic" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      <div className="explore-grid">
        <aside className="filters">
          <h3>Language</h3>
          {LANGS.map((l) => (
            <label key={l}><input type="checkbox" checked={langs.includes(l)} onChange={() => toggle(langs, setLangs, l)} /> {l}</label>
          ))}
          <h3>Difficulty</h3>
          {DIFFS.map((d) => (
            <label key={d}><input type="checkbox" checked={diffs.includes(d)} onChange={() => toggle(diffs, setDiffs, d)} /> {d}</label>
          ))}
          <h3>Learning</h3>
          <label><input type="checkbox" checked={roadmapOnly} onChange={(e) => setRoadmapOnly(e.target.checked)} /> Has a roadmap</label>
        </aside>
        <section>
          <div className="results-head">
            <span>{liveState === "loading" && q.trim() ? "Searching repositories…" : <>{showLive ? liveResults.length : results.length} repositories {liveState === "live" && showLive ? <span className="live-badge"><i /> Live from GitHub</span> : ""}</>}</span>
            <label>Sort:{" "}
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort repositories">
                <option value="stars">most stars</option>
                <option value="lessons">most lessons</option>
                <option value="name">name</option>
              </select>
            </label>
          </div>
          {liveState === "loading" && q.trim() ? (
            <div className="explore-cards">{[0,1,2,3].map((i) => <div key={i} className="explore-skeleton" aria-hidden="true" />)}</div>
          ) : showLive ? (
            liveResults.length ? (
              <div className="explore-cards">
                {liveResults.map((r) => (
                  <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" className="card repo-card">
                    <div className="repo-card-head"><Avatar owner={r.owner} src={r.avatar} size={38} /><h3>{r.owner} / {r.name}</h3></div>
                    <p className="desc">{r.description}</p>
                    <div className="repo-meta">
                      <span><span className="dot" style={{ background: r.langColor }} />{r.language}</span>
                      <span className="with-ic"><Star size={14} fill="currentColor" /> {r.starsLabel}</span>
                      <span className="with-ic"><GitFork size={14} /> {r.forksLabel}</span>
                    </div>
                    <div className="repo-foot"><span>{r.role || "Open on GitHub"}</span><span className="lessons">{r.topics.join(" · ")}</span></div>
                  </a>
                ))}
              </div>
            ) : <div className="empty">No GitHub repositories match. Try clearing a filter.</div>
          ) : results.length ? (
            <div className="explore-cards">
              {results.map((r) => <RepoCard key={r.slug} repo={r} />)}
            </div>
          ) : (
            <div className="empty">No repositories match. Try clearing a filter.</div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
