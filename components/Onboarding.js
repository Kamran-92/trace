"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/Auth";
import { readOnboarding, saveOnboarding } from "@/lib/onboarding";
import { ROADMAPS, recommendRoadmap } from "@/lib/roadmaps";

const INTERESTS = ["Frontend / React", "Backend / APIs", "AI / Machine Learning", "Python", "DevOps / Cloud", "Data Analysis", "Android", "iOS", "Cybersecurity", "Git & GitHub"];

// Rendered only on /learning: never triggered by sign-in or global shell.
export default function Onboarding() {
  const { user, loading } = useAuth();
  const [state, setState] = useState({ uid: null, show: false });
  const [form, setForm] = useState({ role: "Student", become: "", interests: [], goal: "" });
  const [rec, setRec] = useState(null);
  const [choice, setChoice] = useState("");
  useEffect(() => {
    if (loading || !user) { setState({ uid: null, show: false }); return; }
    setState({ uid: user.uid, show: !readOnboarding(user.uid) });
  }, [user, loading]);
  if (!user || state.uid !== user.uid || !state.show) return null;
  const toggle = (i) => setForm((f) => ({ ...f, interests: f.interests.includes(i) ? f.interests.filter((x) => x !== i) : [...f.interests, i] }));
  const finish = (roadmapId) => { saveOnboarding(user.uid, { ...form, recommendedRoadmap: rec.roadmap.id, recommendationReason: rec.reason, selectedRoadmap: roadmapId }); setState({ uid: user.uid, show: false }); };
  const cancel = () => setState({ uid: user.uid, show: false }); // not saved: shows again next /learning visit
  return (
    <div className="ob-overlay" role="dialog" aria-modal="true" aria-label="Set up your learning path">
      <div className="card ob-card">
        <button type="button" className="ob-close" onClick={cancel} aria-label="Skip onboarding">×</button>
        {!rec ? (<>
          <span className="hub-badge">Your learning path</span>
          <h2 className="ob-title">Welcome to Trace</h2>
          <p className="page-sub ob-sub">Tell us your goal and we will recommend a roadmap. Your progress starts at 0%.</p>
          <label className="ob-field">What do you currently do?
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              {["Student", "Beginner", "Developer", "Professional", "Other"].map((r) => <option key={r}>{r}</option>)}
            </select></label>
          <label className="ob-field">What do you want to become?
            <input value={form.become} onChange={(e) => setForm({ ...form, become: e.target.value })} placeholder="e.g. Frontend Developer" /></label>
          <p className="ob-label">Which skills or technologies interest you?</p>
          <div className="ob-chips">
            {INTERESTS.map((i) => <button key={i} type="button" aria-pressed={form.interests.includes(i)} className={`chip ob-chip${form.interests.includes(i) ? " selected" : ""}`} onClick={() => toggle(i)}>{i}</button>)}
          </div>
          <label className="ob-field">What is your main learning goal?
            <input value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} placeholder="e.g. Get my first developer job" /></label>
          <div className="ob-actions">
            <Link href="/roadmaps" className="btn ghost">Skip for now</Link>
            <button type="button" className="btn" onClick={() => { const r = recommendRoadmap(form); setRec(r); setChoice(r.roadmap.id); }}>Recommend my roadmap</button>
          </div>
        </>) : (<>
          <span className="hub-badge">Recommended for You</span>
          <h2 className="ob-title">{rec.roadmap.title}</h2>
          <p className="page-sub ob-sub">{rec.reason} It has {rec.roadmap.steps.length} steps and your progress starts at 0%.</p>
          <label className="ob-field">Accept this roadmap or choose another:
            <select value={choice} onChange={(e) => setChoice(e.target.value)}>
              {ROADMAPS.map((r) => <option key={r.id} value={r.id}>{r.title}</option>)}
            </select></label>
          <div className="ob-actions">
            <Link href="/roadmaps" className="btn ghost">Skip for now</Link>
            <button type="button" className="btn" onClick={() => finish(choice)}>Start this roadmap</button>
          </div>
        </>)}
      </div>
    </div>
  );
}
