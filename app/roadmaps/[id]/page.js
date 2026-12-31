"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useAuth } from "@/components/Auth";
import { roadmapById } from "@/lib/roadmaps";
import { readProgress, roadmapProgress, setRoadmapStep } from "@/lib/progress";
import { readOnboarding, saveOnboarding } from "@/lib/onboarding";
import { Check, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export default function RoadmapDetail({ params }) {
  const { id } = use(params);
  const roadmap = roadmapById(id);
  const { user } = useAuth();
  const [state, setState] = useState({ uid: null, doneIds: [], selected: false });
  const [activeStage, setActiveStage] = useState(0);
  const refresh = () => setState({
    uid: user?.uid || null,
    doneIds: user && roadmap ? readProgress(user.uid).roadmapSteps[roadmap.id] || [] : [],
    selected: user ? readOnboarding(user.uid)?.selectedRoadmap === id : false,
  });
  useEffect(refresh, [user, id]);
  useEffect(() => {
    const sections = document.querySelectorAll(".rd-stage");
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveStage(Number(e.target.dataset.stage)); }),
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [id]);
  if (!roadmap) return <Shell active="Roadmaps"><h1 className="page-title">Roadmap not found</h1><Link href="/roadmaps">Back to roadmaps</Link></Shell>;
  const doneIds = user && state.uid === user.uid ? state.doneIds : [];
  const prog = roadmapProgress(user?.uid, roadmap);
  const done = user && state.uid === user.uid ? prog.done : 0;
  const pct = user && state.uid === user.uid ? prog.pct : 0;
  const phases = roadmap.phases || [];
  return (
    <Shell active="Roadmaps">
      <div className="rd-layout">
        <div className="rd-main">
          <Link href="/roadmaps" className="rd-back"><ArrowLeft size={15} /> All roadmaps</Link>
          <h1 className="rd-title">{roadmap.title} Roadmap</h1>
          <p className="rd-sub">{roadmap.description}</p>
          {!user && <p className="rd-sub rd-signin-note">{prog.total} steps. Sign in to track your progress.</p>}
          <div className="rd-timeline">
            {phases.map((phase, i) => {
              const stageDone = phase.steps.filter((s) => doneIds.includes(s.id)).length;
              const complete = stageDone === phase.steps.length && phase.steps.length > 0;
              return (
                <section key={phase.title} id={`stage-${i + 1}`} data-stage={i} className="rd-stage">
                  <div className="rd-stage-head">
                    <span className={`rd-marker${complete || activeStage === i ? " on" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                    <h2>{phase.title}</h2>
                    {phase.prereq
                      ? <span className="rd-pill muted">after {phase.prereq}</span>
                      : <span className="rd-pill">{phase.steps.length} steps</span>}
                  </div>
                  <div className="rd-steps">
                    {phase.steps.map((step) => {
                      const isDone = doneIds.includes(step.id);
                      return (
                        <button key={step.id} type="button" className={`rd-step${isDone ? " done" : ""}`}
                          onClick={() => { if (!user) return; setRoadmapStep(user.uid, roadmap.id, step.id, !isDone); refresh(); }}>
                          <span className="rd-check">{isDone && <Check size={12} strokeWidth={3} />}</span>
                          <span className="rd-step-copy"><b>{step.title}</b>{step.desc && <span>{step.desc}</span>}</span>
                          {user && <ArrowRight size={16} className="rd-arrow" />}
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
        <aside className="rd-rail">
          <p className="rd-eyebrow">Roadmap progress</p>
          <div className="rd-counter"><b>{done} / {prog.total} steps</b><span>{prog.total - done} remaining</span></div>
          <div className="rd-bar"><i style={{ width: `${pct}%` }} /></div>
          {user && !state.selected && (
            <button type="button" className="rd-cta" onClick={() => { const ob = readOnboarding(user.uid) || {}; saveOnboarding(user.uid, { ...ob, selectedRoadmap: roadmap.id }); refresh(); }}>Select this roadmap</button>
          )}
          {user && state.selected && <p className="rd-selected">This is your selected roadmap.</p>}
          <div className="rd-divider" />
          <p className="rd-eyebrow">Jump to stage</p>
          <nav className="rd-jump">
            {phases.map((phase, i) => {
              const stageDone = phase.steps.filter((s) => doneIds.includes(s.id)).length;
              return (
                <a key={phase.title} href={`#stage-${i + 1}`} className={activeStage === i ? "on" : ""}>
                  <span className="rd-jump-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rd-jump-title">{phase.title}</span>
                  <span className="rd-jump-ratio">{stageDone}/{phase.steps.length}</span>
                </a>
              );
            })}
          </nav>
          {roadmap.referenceUrl && (
            <>
              <div className="rd-divider" />
              <a className="rd-ref" href={roadmap.referenceUrl} target="_blank" rel="noopener noreferrer">roadmap.sh (external) <ArrowUpRight size={14} /></a>
            </>
          )}
        </aside>
      </div>
    </Shell>
  );
}
