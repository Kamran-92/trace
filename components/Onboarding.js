"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/Auth";
import { readOnboarding, saveOnboarding } from "@/lib/onboarding";
import { recommendRoadmap } from "@/lib/roadmaps";
import { GraduationCap, Sparkles } from "lucide-react";

const LEARNING_GOALS = ["Become a Web Developer", "Become a Software Engineer", "Learn Frontend Development", "Learn Backend Development", "Learn Full Stack Development", "Learn AI / Machine Learning", "Improve My Programming Skills"];
const AI_GOALS = [
  ["Learn AI Tools", "Prompt Engineering & Workflows"],
  ["Learn Prompt Engineering", "Prompt Engineering & Workflows"],
  ["Explore AI Development", "Prototyping & Front-End AI"],
  ["Create AI Images and Videos", "AI Video Generation & Motion"],
  ["Learn AI UI/UX and Design", "UI/UX Design"],
  ["Build AI-powered Projects", "Prototyping & Front-End AI"],
  ["Explore AI Automation", "Prompt Engineering & Workflows"],
];

// Rendered once in Shell: shows immediately after first sign-in until completed or skipped.
export default function Onboarding() {
  const { user, loading } = useAuth();
  const [state, setState] = useState({ uid: null, show: false });
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState("");
  const [level, setLevel] = useState("");
  const [goal, setGoal] = useState("");
  const [result, setResult] = useState(null);
  useEffect(() => {
    if (loading || !user) { setState({ uid: null, show: false }); return; }
    setState({ uid: user.uid, show: !readOnboarding(user.uid) });
  }, [user, loading]);
  if (!user || state.uid !== user.uid || !state.show) return null;
  const cancel = () => setState({ uid: user.uid, show: false });
  const chooseGoal = (g) => {
    setGoal(g);
    if (direction === "learning") {
      const r = recommendRoadmap({ become: g, goal: g, interests: [] });
      setResult({ kind: "roadmap", id: r.roadmap.id, title: r.roadmap.title, href: `/roadmaps/${r.roadmap.id}`, reason: `${r.reason} Matched to your goal “${g}” at ${level} level. Progress starts at 0%.` });
    } else {
      const cat = AI_GOALS.find(([label]) => label === g)[1];
      setResult({ kind: "ai", id: cat, title: cat, href: "/ai-skills", reason: `Matched to your goal “${g}” at ${level} level, from Trace's existing AI Skills categories.` });
    }
    setStep(3);
  };
  const finish = () => {
    saveOnboarding(user.uid, {
      direction, level, goal,
      recommendedRoadmap: result.kind === "roadmap" ? result.id : null,
      selectedRoadmap: result.kind === "roadmap" ? result.id : null,
      recommendedAiCategory: result.kind === "ai" ? result.id : null,
      recommendationReason: result.reason,
    });
    setState({ uid: user.uid, show: false });
  };
  return (
    <div className="ob-overlay" role="dialog" aria-modal="true" aria-label="Set up your learning path">
      <div className="card ob-card">
        <button type="button" className="ob-close" onClick={cancel} aria-label="Skip onboarding">×</button>
        <div className="ob-progress" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className={step > i || step === 3 ? "on" : step === i ? "on" : ""} />)}</div>
        {step === 0 && (<>
          <h2 className="ob-title">What do you want to explore?</h2>
          <div className="ob-options">
            <button type="button" className="ob-option" onClick={() => { setDirection("learning"); setStep(1); }}><GraduationCap size={26} /><strong>Learning &amp; Roadmaps</strong><span>Learn programming, development skills and follow structured career roadmaps.</span></button>
            <button type="button" className="ob-option" onClick={() => { setDirection("ai"); setStep(1); }}><Sparkles size={26} /><strong>AI Skills &amp; Creators</strong><span>Explore AI tools, prompting, AI development and creative AI skills.</span></button>
          </div>
        </>)}
        {step === 1 && (<>
          <h2 className="ob-title">What is your current level?</h2>
          <div className="ob-options">
            {["Beginner", "Intermediate", "Advanced"].map((l) => <button key={l} type="button" className="ob-option" onClick={() => { setLevel(l); setStep(2); }}><strong>{l}</strong></button>)}
          </div>
        </>)}
        {step === 2 && (<>
          <h2 className="ob-title">What is your main goal?</h2>
          <div className="ob-options">
            {(direction === "learning" ? LEARNING_GOALS : AI_GOALS.map(([g]) => g)).map((g) => <button key={g} type="button" className="ob-option" onClick={() => chooseGoal(g)}><strong>{g}</strong></button>)}
          </div>
        </>)}
        {step === 3 && result && (<>
          <span className="hub-badge">Recommended for You</span>
          <h2 className="ob-title">{result.title}</h2>
          <p className="page-sub ob-sub">{result.reason}</p>
          <div className="ob-actions">
            <Link href={result.href} className="btn" onClick={finish}>{result.kind === "roadmap" ? "Open recommended roadmap" : "Explore AI Skills"}</Link>
            <button type="button" className="btn ghost" onClick={finish}>Done</button>
          </div>
        </>)}
        <div className="ob-actions">
          {step > 0 && step < 3 && <button type="button" className="btn ghost" onClick={() => setStep(step - 1)}>Back</button>}
          <button type="button" className="btn ghost" onClick={cancel}>Skip for now</button>
        </div>
      </div>
    </div>
  );
}
