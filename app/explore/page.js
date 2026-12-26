"use client";
import { useEffect, useMemo, useState } from "react";
import { AppShell, RepoCard } from "@/components/Shell";
import { repositories } from "@/lib/data";
import { Search, Compass } from "lucide-react";

const LANGS = ["JavaScript", "TypeScript", "C", "Go", "Python"];
const DIFFS = ["Beginner friendly", "Intermediate", "Advanced"];

export default function Explore() {
  const [q, setQ] = useState("");
  const [langs, setLangs] = useState([]);
  const [diffs, setDiffs] = useState([]);
  const [roadmapOnly, setRoadmapOnly] = useState(false);
  const [sort, setSort] = useState("stars");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("q");
    if (p) setQ(p);
  }, []);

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

  return (
    <AppShell active="Explore">
      <h1 className="page-title with-ic"><Compass size={30} color="#a855f7" /> Explore repositories</h1>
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
            <span>{results.length} repositories</span>
            <label>Sort:{" "}
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort repositories">
                <option value="stars">most stars</option>
                <option value="lessons">most lessons</option>
                <option value="name">name</option>
              </select>
            </label>
          </div>
          {results.length ? (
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
