import Link from "next/link"; import { repositories, myLearning } from "@/lib/data"; import ProgressBar from "@/components/ProgressBar";
export default function MyLearning(){
  const active=[repositories[0],repositories[1]];
  return <div className="wrap"><h1 className="page-title">My learning</h1>
    <div className="stats">{[[myLearning.overall+"%","Overall progress"],[myLearning.milestones,"Milestones completed"],[myLearning.activeCount,"Active repositories"]].map(([v,l])=><div key={l}><strong className="stat-big">{v}</strong><span className="muted">{l}</span></div>)}</div>
    <h2 className="section-title">Active repositories</h2>
    <div className="grid2">{active.map((r,i)=><div className="card active-card" key={r.slug}><h3>{r.owner} / {r.name}</h3><p className="muted">Next: {r.nextLesson}</p><ProgressBar value={r.progress}/>
      <div className="list-head"><span>{r.progress}% complete</span><Link href="/lesson/usestate" className={"btn "+(i?"btn-black":"btn-outline")}>Continue</Link></div></div>)}</div>
    <div className="grid2 cols-gap">
      <section><h2 className="section-title">Recently visited</h2>{myLearning.recent.map(x=><div className="row" key={x.title}><div><p>{x.title}</p><p className="muted small">{x.repo}</p></div><span className="muted small">{x.when}</span></div>)}</section>
      <section><h2 className="section-title">Recommended next</h2>{myLearning.recommended.map(x=><div className="row" key={x.title}><div><p>{x.title}</p><p className="muted small">{x.repo}</p></div><span className="muted small">{x.time}</span></div>)}</section>
    </div>
    <h2 className="section-title">Completed milestones</h2>
    {myLearning.completed.map(x=><div className="row milestone" key={x.title}><span className="status-dot Completed"/><div><p>{x.title}</p><p className="muted small">{x.sub}</p></div><span className="green small">Completed</span></div>)}
  </div>;
}
