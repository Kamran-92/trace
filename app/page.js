"use client";
import { useState } from "react"; import Link from "next/link"; import { useRouter } from "next/navigation";
import { repositories, roadmapStages } from "@/lib/data"; import RepoCard from "@/components/RepoCard"; import ProgressBar from "@/components/ProgressBar"; import StageIcon from "@/components/StageIcon";
export default function Home(){
  const [q,setQ]=useState(""); const router=useRouter();
  const popular=[repositories[0],repositories[1],repositories[2]];
  const recent=[repositories[3],repositories[4],repositories[5]];
  return <div className="wrap">
    <section className="hero">
      <div><h1>Famous codebases,<br/>clearly mapped.</h1>
      <p className="lead">Follow a structured path through real repositories, from your first file to your first pull request.</p>
      <form className="searchbox" onSubmit={e=>{e.preventDefault();router.push("/explore?q="+encodeURIComponent(q));}}>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search a repository or concept"/>
        <button className="btn btn-black">Search</button></form>
      <p className="popular">Popular:&nbsp; {["React","Next.js","Linux","Docker","Python"].map(x=><Link key={x} href={"/explore?q="+x}>{x}</Link>)}</p></div>
      <aside className="card progress-card"><div className="big">46%</div><p>Overall progress</p><ProgressBar value={46}/>
        <p className="muted small">11 of 24 React lessons completed</p><Link className="underline" href="/lesson/usestate">Keep going →</Link></aside>
    </section>
    <h2 className="section-title">Popular repositories</h2>
    <div className="grid3">{popular.map(r=><RepoCard key={r.slug} repo={r}/>)}</div>
    <h2 className="section-title">Your React roadmap</h2>
    <div className="stages stages4">{roadmapStages.map(s=><div className="stage" key={s.title}><StageIcon icon={s.icon}/><h3>{s.title}</h3><p className="muted">{s.sub}</p><ProgressBar value={s.progress}/><p className="small">{s.progress}%</p></div>)}</div>
    <h2 className="section-title">Recently added</h2>
    <div className="grid3">{recent.map(r=><RepoCard key={r.slug} repo={r}/>)}</div>
  </div>;
}
