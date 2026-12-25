"use client";
import { use, useEffect, useState } from "react"; import Link from "next/link";
export default function LessonPage({params}){
  const {slug}=use(params); const [lesson,setLesson]=useState(null); const [done,setDone]=useState(false);
  useEffect(()=>{ fetch("/api/lessons/"+slug).then(r=>r.json()).then(d=>setLesson(d.lesson)); },[slug]);
  if(!lesson) return <div className="wrap"><p className="muted">Loading…</p></div>;
  const mark=async()=>{ await fetch("/api/progress",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({lessonId:slug,completed:true})}); setDone(true); };
  return <div className="lesson-layout">
    <aside className="lesson-side"><h4>{lesson.module}</h4>
      {lesson.sidebar.map(s=><div className="side-item" key={s.title}><span className={"status-dot "+s.status}/><div><p className={s.status==="Locked"?"muted":""}>{s.title}</p><p className="muted small">{s.time}</p></div><span className={s.status==="Completed"?"green small":"muted small"}>{s.status}</span></div>)}
    </aside>
    <article className="lesson-main"><h1>{lesson.title}</h1><p className="muted">{lesson.meta}</p>
      <p className="lesson-text" id="state">{lesson.intro}</p>
      <pre className="code">{lesson.code}</pre>
      <h2 id="linked">{lesson.heading}</h2><p className="lesson-text">{lesson.body}</p>
      <div className="card source" id="source"><p className="muted small">Source reference</p><code>{lesson.sourcePath}</code><p className="muted">{lesson.sourceNote}</p></div>
      <div className="lesson-foot"><Link href="/repo/react" className="btn btn-outline">Previous: {lesson.previous}</Link>
        <button className="btn btn-black" onClick={mark}>{done?"✓ Completed":"Mark complete and continue"}</button></div>
    </article>
    <aside className="toc"><h4>On this page</h4>{lesson.toc.map((t,i)=><a key={t} href="#" className={i===0?"toc-active":""}>{t}</a>)}</aside>
  </div>;
}
