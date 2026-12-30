"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/Auth";
import { readOnboarding, saveOnboarding } from "@/lib/onboarding";
import { ROADMAPS, recommendRoadmap } from "@/lib/roadmaps";

const INTERESTS = ["Frontend / React", "Backend / APIs", "AI / Machine Learning", "Python", "DevOps / Cloud", "Data Analysis", "Android", "iOS", "Cybersecurity", "Git & GitHub"];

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
  const finish = (roadmapId) => { saveOnboarding(user.uid, { ...form, selectedRoadmap: roadmapId }); setState({ uid: user.uid, show: false }); };
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(5,5,12,.8)", zIndex: 200, display: "grid", placeItems: "center", padding: 16 }}>
      <div className="card" style={{ maxWidth: 560, width: "100%", padding: 28, maxHeight: "90vh", overflowY: "auto" }}>
        {!rec ? (<>
          <h2>Welcome to Trace</h2>
          <p className="page-sub">Tell us your goal and we will recommend a roadmap. Your progress starts at 0%.</p>
          <label>What do you currently do?
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} style={{ display: "block", width: "100%", margin: "6px 0 14px", padding: 10 }}>
              {["Student", "Beginner", "Developer", "Professional", "Other"].map((r) => <option key={r}>{r}</option>)}
            </select></label>
          <label>What do you want to become?
            <input value={form.become} onChange={(e) => setForm({ ...form, become: e.target.value })} placeholder="e.g. Frontend Developer" style={{ display: "block", width: "100%", margin: "6px 0 14px", padding: 10 }} /></label>
          <p>Which skills or technologies interest you?</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
            {INTERESTS.map((i) => <button key={i} type="button" className="chip" onClick={() => toggle(i)} style={{ opacity: form.interests.includes(i) ? 1 : .55 }}>{i}</button>)}
          </div>
          <label>What is your main learning goal?
            <input value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} placeholder="e.g. Get my first developer job" style={{ display: "block", width: "100%", margin: "6px 0 14px", padding: 10 }} /></label>
          <button className="btn" onClick={() => { const r = recommendRoadmap(form); setRec(r); setChoice(r.roadmap.id); }}>Recommend my roadmap</button>
        </>) : (<>
          <h2>Recommended: {rec.roadmap.title}</h2>
          <p className="page-sub">{rec.reason} It has {rec.roadmap.steps.length} steps and your progress starts at 0%.</p>
          <label>Accept this roadmap or choose another:
            <select value={choice} onChange={(e) => setChoice(e.target.value)} style={{ display: "block", width: "100%", margin: "6px 0 14px", padding: 10 }}>
              {ROADMAPS.map((r) => <option key={r.id} value={r.id}>{r.title}</option>)}
            </select></label>
          <button className="btn" onClick={() => finish(choice)}>Start this roadmap</button>
        </>)}
      </div>
    </div>
  );
}
