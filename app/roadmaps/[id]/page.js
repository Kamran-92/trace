"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useAuth } from "@/components/Auth";
import { roadmapById } from "@/lib/roadmaps";
import { readProgress, roadmapProgress, setRoadmapStep } from "@/lib/progress";
import { readOnboarding, saveOnboarding } from "@/lib/onboarding";
import { Check, ArrowLeft } from "lucide-react";

export default function RoadmapDetail({ params }) {
  const { id } = use(params);
  const roadmap = roadmapById(id);
  const { user } = useAuth();
  const [state, setState] = useState({ uid: null, doneIds: [], selected: false });
  const refresh = () => setState({
    uid: user?.uid || null,
    doneIds: user && roadmap ? readProgress(user.uid).roadmapSteps[roadmap.id] || [] : [],
    selected: user ? readOnboarding(user.uid)?.selectedRoadmap === id : false,
  });
  useEffect(refresh, [user, id]);
  if (!roadmap) return <Shell active="Roadmaps"><h1 className="page-title">Roadmap not found</h1><Link href="/roadmaps">Back to roadmaps</Link></Shell>;
  const doneIds = user && state.uid === user.uid ? state.doneIds : [];
  const prog = roadmapProgress(user?.uid, roadmap);
  const pct = user && state.uid === user.uid ? prog.pct : 0;
  return (
    <Shell active="Roadmaps">
      <Link href="/roadmaps" className="with-ic"><ArrowLeft size={15} /> All roadmaps</Link>
      <h1 className="rm-title" style={{ marginTop: 14 }}>{roadmap.title} Roadmap</h1>
      <p className="rm-sub">{roadmap.description}</p>
      <p className="rm-sub">{user ? `${prog.done}/${prog.total} steps completed (${pct}%) — ${prog.total - prog.done} remaining` : `${prog.total} steps. Sign in to track your progress.`}</p>
      <div className="bar" style={{ maxWidth: 520, margin: "12px 0 20px" }}><i style={{ width: `${pct}%` }} /></div>
      {user && !state.selected && (
        <button type="button" className="btn" onClick={() => { const ob = readOnboarding(user.uid) || {}; saveOnboarding(user.uid, { ...ob, selectedRoadmap: roadmap.id }); refresh(); }}>Select this roadmap</button>
      )}
      {user && state.selected && <p className="rm-sub">This is your selected roadmap.</p>}
      {(roadmap.phases || []).map((phase) => (
        <section key={phase.title} className="rm-phase" style={{ marginTop: 22 }}>
          <h3>{phase.title}{phase.prereq ? <span> — after {phase.prereq}</span> : null}</h3>
          <div className="rm-nodes" style={{ flexDirection: "column", alignItems: "stretch" }}>
            {phase.steps.map((step) => {
              const done = doneIds.includes(step.id);
              return (
                <button key={step.id} type="button" className="rm-node" style={{ justifyContent: "flex-start", textAlign: "left" }}
                  onClick={() => { if (!user) return; setRoadmapStep(user.uid, roadmap.id, step.id, !done); refresh(); }}>
                  {done ? <Check size={14} /> : <span style={{ width: 14 }} />}
                  <span><b>{step.title}</b>{step.desc ? <span style={{ display: "block", opacity: .75 }}>{step.desc}</span> : null}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      {roadmap.referenceUrl && <p className="rm-sub" style={{ marginTop: 24 }}>Further reference: <a href={roadmap.referenceUrl} target="_blank" rel="noopener noreferrer">roadmap.sh</a> (external)</p>}
    </Shell>
  );
}
