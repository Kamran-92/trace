"use client";
import { use, useEffect, useState } from "react"; import Link from "next/link";
import ProgressBar from "@/components/ProgressBar"; import StageIcon from "@/components/StageIcon";
export default function RepoPage({params}){
  const {slug}=use(params); const [data,setData]=useState(null); const [done,setDone]=useState(false);
  useEffect(()=>{ fetch("/api/repos/"+slug).then(r=>r.json()).then(setData); },[slug]);
  if(!data) return <div className="wrap"><p className="muted">Loading…</p></div>;
  if(data.error) return <div className="wrap"><h1 className="page-title">Not found</h1></div>;
  const {repo,roadmap,repoPath,stages}=data;
  const mark=async()=>{ await fetch("/api/progress",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({lessonId:"hooks",completed:true})}); setDone(true); };
  return <div className="wrap">
    <h1 className="page-title">{repo.owner} / {repo.name}</h1><p className="lead">{repo.longDescription}</p>
    <div className="stats">{[[repo.starsLabel,"Stars"],[repo.forks,"Forks"],[repo.contributors,"Contributors"],[repo.license,"License"]].map(([v,l])=><div key={l}><strong>{v}</strong><span className="muted">{l}</span></div>)}</div>
    <div className="list-head"><span>Overall progress</span><span>{repo.progress}%, {repo.completedLessons} of {repo.lessons} lessons</span></div>
    <ProgressBar value={repo.progress}/>
    <section className="continue-box"><div><p className="muted small">Continue learning</p><h2>{repo.nextLesson}</h2><p className="muted">How hooks work, lesson 2 of 4. About 12 minutes left.</p></div>
      <Link href="/lesson/usestate" className="btn btn-black">Resume lesson</Link></section>
    <h2 className="section-title">Stages</h2>
    <div className="stages stages3">{stages.map(s=><div className="stage" key={s.title}><StageIcon icon={s.icon}/><h3>{s.title}</h3><p className="muted">{s.sub}</p><ProgressBar value={s.progress}/><p className="small">{s.progress}%</p></div>)}</div>
    <h2 className="section-title">{repo.name==="react"?"React":repo.name} repo path</h2>
    <div className="repo-path">{repoPath.map(s=><div className="path-step" key={s.n}>
      <div className={"path-circle "+s.status}>{s.status==="completed"?"✓":s.status==="locked"?"🔒":s.n}</div>
      <p className="small muted">{s.n}</p><p>{s.title}</p>
      {s.status==="completed"&&<span className="pill green">✓ Completed</span>}
      {s.status==="current"&&<button className="btn btn-black btn-small" onClick={mark}>{done?"✓ Completed":"Mark complete"}</button>}
      {s.status==="locked"&&<span className="pill muted">Locked</span>}
    </div>)}</div>
    <h2 className="section-title">Roadmap</h2>
    <div className="roadmap-grid">{roadmap.map(col=><section key={col.level}>
      <div className="list-head"><h3>{col.level}</h3><span className="muted small">{col.done} of {col.total}</span></div>
      <ProgressBar value={col.progress}/>
      {col.items.map(it=><div className="road-item" key={it.title}><span className={"status-dot "+it.status}/><div><p className={it.status==="Locked"?"muted":""}>{it.title}</p><p className="muted small">{it.lessons} lessons</p></div><span className={it.status==="Completed"?"green small":"muted small"}>{it.status}</span></div>)}
    </section>)}</div>
  </div>;
}
