"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useAuth } from "@/components/Auth";
import { roadmapById } from "@/lib/roadmaps";
import { readProgress, roadmapProgress, setRoadmapStep } from "@/lib/progress";
import { readOnboarding, saveOnboarding } from "@/lib/onboarding";
import { videoForTopic } from "@/lib/topicVideos";
import { Check, ArrowLeft, Play } from "lucide-react";

const HEADLINES = {
  "ai-engineer": "AI Engineer: Python, ML & LLMs", frontend: "Frontend: HTML, CSS, JS & React",
  backend: "Backend: APIs, Databases & Auth", "full-stack": "Full Stack: Frontend to Deployment",
  devops: "DevOps: CI/CD, Cloud & Kubernetes", "data-analyst": "Data Analyst: SQL, Python & Dashboards",
  android: "Android: Kotlin & Jetpack Compose", ios: "iOS: Swift & SwiftUI",
  cybersecurity: "Cybersecurity: Networks, Web & Defense", python: "Python: Core to Real Projects",
  react: "React: Components, Hooks & Next.js", typescript: "TypeScript: Types for Real Apps",
  "prompt-engineering": "Prompt Engineering: LLMs & Workflows", "system-design": "System Design: Scale & Architecture",
  "docker-k8s": "Docker & Kubernetes: Containers in Production", sql: "SQL: Queries, Joins & Design",
  "git-github": "Git & GitHub: Branches, PRs & CI", "llms-rag": "LLMs & RAG: Embeddings to Agents",
};
const TOPIC_TITLES = {
  "Python programming": "Python: functions, classes & libraries",
  "Git & version control": "Git: branches, commits & PRs",
  "Linear algebra & calculus essentials": "Linear algebra & calculus for ML",
  "Probability & statistics": "Probability, distributions & tests",
};
export default function RoadmapDetail({ params }) {
  const { id } = use(params);
  const roadmap = roadmapById(id);
  const { user } = useAuth();
  const [state, setState] = useState({ uid: null, doneIds: [], selected: false });
  const [sel, setSel] = useState(null);
  const [stageIdx, setStageIdx] = useState(0);
  const refresh = () => setState({
    uid: user?.uid || null,
    doneIds: user && roadmap ? readProgress(user.uid).roadmapSteps[roadmap.id] || [] : [],
    selected: user ? readOnboarding(user.uid)?.selectedRoadmap === id : false,
  });
  useEffect(refresh, [user, id]);
  if (!roadmap) return <Shell active="Roadmaps"><h1 className="page-title">Roadmap not found</h1><Link href="/roadmaps">Back to roadmaps</Link></Shell>;
  const doneIds = user && state.uid === user.uid ? state.doneIds : [];
  const prog = roadmapProgress(user?.uid, roadmap);
  const done = user && state.uid === user.uid ? prog.done : 0;
  const pct = user && state.uid === user.uid ? prog.pct : 0;
  const phases = roadmap.phases || [];
  const selected = sel || (phases[0] && { phase: phases[0], phaseIdx: 0, step: phases[0].steps[0] });
  const video = selected ? videoForTopic(selected.step.title) : null;
  const toggle = () => { if (!user || !selected) return; setRoadmapStep(user.uid, roadmap.id, selected.step.id, !doneIds.includes(selected.step.id)); refresh(); };
  return (
    <Shell active="Roadmaps">
      <Link href="/roadmaps" className="rd-back"><ArrowLeft size={15} /> All roadmaps</Link>
      <div className="nm-head">
        <div><h1 className="rd-title">{HEADLINES[roadmap.id] || `${roadmap.title} Roadmap`}</h1>
        {!user && <p className="rd-sub">{prog.total} steps. Sign in to track your progress.</p>}</div>
        <aside className="nm-progress">
          <p className="rd-eyebrow">Roadmap progress</p>
          <div className="rd-counter"><b>{done} / {prog.total} steps</b><span>{prog.total - done} remaining</span></div>
          <div className="rd-bar"><i style={{ width: `${pct}%` }} /></div>
          {user && !state.selected && <button type="button" className="rd-cta" onClick={() => { const ob = readOnboarding(user.uid) || {}; saveOnboarding(user.uid, { ...ob, selectedRoadmap: roadmap.id }); refresh(); }}>Select this roadmap</button>}
          {user && state.selected && <p className="rd-selected">This is your selected roadmap.</p>}
        </aside>
      </div>
      <div className="st-rail">
        {phases.map((phase, i) => (
          <span key={phase.title} className="st-rail-item">
            <button type="button" className={`st-pill${i === stageIdx ? " active" : ""}`} onClick={() => { setStageIdx(i); setSel({ phase, phaseIdx: i, step: phase.steps[0] }); }}>
              <span>{String(i + 1).padStart(2, "0")}</span>{phase.title}
            </button>
            {i < phases.length - 1 && <span className="st-arrow">→</span>}
          </span>
        ))}
      </div>
      {phases[stageIdx] && (
        <>
          <h2 className="st-heading">Stage {String(stageIdx + 1).padStart(2, "0")} · {phases[stageIdx].title}</h2>
          <p className="st-sub">{phases[stageIdx].steps.length} topics</p>
          <div className="st-grid">
            {phases[stageIdx].steps.map((step) => {
              const isDone = doneIds.includes(step.id);
              const isSel = selected && selected.step.id === step.id;
              const v = videoForTopic(step.title);
              return (
                <button key={step.id} type="button" className={`st-card${isSel ? " sel" : ""}`} onClick={() => setSel({ phase: phases[stageIdx], phaseIdx: stageIdx, step })}>
                  <span className="st-card-top">
                    <span className={`nm-ic${isDone ? " done" : isSel ? " sel" : ""}`}>{isDone ? <Check size={13} strokeWidth={3} /> : <Play size={11} />}</span>
                    <b>{TOPIC_TITLES[step.title] || step.title}</b><span className="nm-dur">{v.duration}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}
      {selected && video && (
        <div className="nm-bar">
          <p><span>{String(selected.phaseIdx + 1).padStart(2, "0")}</span> <b>{selected.phase.title}</b> · <b>{selected.step.title}</b> · {video.duration} · {video.videoChannel}</p>
          <div className="nm-actions">
            <button type="button" className="btn ghost" onClick={toggle} disabled={!user}>{doneIds.includes(selected.step.id) ? "✓ Completed" : "☐ Mark complete"}</button>
            <a className="btn" href={video.videoUrl} target="_blank" rel="noopener noreferrer">Watch Lesson →</a>
          </div>
        </div>
      )}
    </Shell>
  );
}
