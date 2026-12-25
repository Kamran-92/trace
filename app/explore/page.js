"use client";
import { Suspense, useEffect, useState } from "react"; import { useSearchParams } from "next/navigation";
import RepoCard from "@/components/RepoCard";
const LANGS=["JavaScript","TypeScript","C","Go","Python"];
const DIFFS=["Beginner friendly","Intermediate","Advanced"];
function ExploreInner(){
  const params=useSearchParams();
  const [q,setQ]=useState(params.get("q")||""); const [langs,setLangs]=useState([]); const [diffs,setDiffs]=useState([]); const [repos,setRepos]=useState([]);
  const toggle=(list,set,v)=>set(list.includes(v)?list.filter(x=>x!==v):[...list,v]);
  useEffect(()=>{ // calls the Next.js backend: GET /api/repos
    const p=new URLSearchParams({search:q,language:langs.join(","),difficulty:diffs.join(",")});
    fetch("/api/repos?"+p).then(r=>r.json()).then(d=>setRepos(d.repositories));
  },[q,langs,diffs]);
  return <div className="wrap"><h1 className="page-title">Explore repositories</h1>
    <input className="search-input" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by name or topic"/>
    <div className="explore-layout">
      <aside className="filters">
        <h4>Language</h4>{LANGS.map(l=><label key={l}><input type="checkbox" checked={langs.includes(l)} onChange={()=>toggle(langs,setLangs,l)}/> {l}</label>)}
        <h4>Difficulty</h4>{DIFFS.map(d=><label key={d}><input type="checkbox" checked={diffs.includes(d)} onChange={()=>toggle(diffs,setDiffs,d)}/> {d}</label>)}
        <h4>Learning</h4><label><input type="checkbox" defaultChecked={false}/> Has a roadmap</label>
      </aside>
      <section><div className="list-head"><span className="muted">{repos.length} repositories</span><span>Sort: most stars</span></div>
        <div className="grid3 explore-grid">{repos.map(r=><RepoCard key={r.slug} repo={r}/>)}</div>
        {!repos.length && <p className="muted">No repositories match. Try clearing a filter.</p>}
      </section>
    </div></div>;
}
export default function Explore(){ return <Suspense><ExploreInner/></Suspense>; }
