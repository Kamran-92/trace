"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useAuth } from "@/components/Auth";
import { readProgress, roadmapProgress, setRoadmapStep } from "@/lib/progress";
import { readOnboarding, saveOnboarding } from "@/lib/onboarding";
import { ROADMAPS, roadmapById } from "@/lib/roadmaps";
import { Brain, Monitor, Database, Layers, Infinity as InfinityIcon, BarChart3, Smartphone, Shield, CodeXml, Atom, FileCode2, Terminal, Network, Container, GitBranch, Search, ArrowRight, Check, Lock, Star } from "lucide-react";

const ROLE = [
  ["AI Engineer", 42, Brain], ["Frontend", 36, Monitor], ["Backend", 40, Database],
  ["Full Stack", 48, Layers], ["DevOps", 32, InfinityIcon], ["Data Analyst", 28, BarChart3],
  ["Android", 34, Smartphone], ["iOS", 30, Smartphone], ["Cybersecurity", 38, Shield],
];
const SKILL = [
  ["Python", 24, CodeXml], ["React", 28, Atom], ["TypeScript", 22, FileCode2],
  ["Prompt Engineering", 18, Terminal], ["System Design", 24, Network], ["Docker & K8s", 26, Container],
  ["SQL", 20, Database], ["Git & GitHub", 16, GitBranch], ["LLMs & RAG", 22, Brain],
];
const PHASES = [
  { title: "1. Foundations", st: "Completed", nodes: ["Python Programming", "Git & Version Control", "Linear Algebra & Calculus"] },
  { title: "2. Machine Learning Core", st: "Completed", nodes: ["Data Preprocessing", "Supervised Learning", "Unsupervised Learning", "Model Architecture & Evaluation"] },
  { title: "3. Deep Learning & Neural Networks", st: "Active", nodes: ["Neural Networks Basics", "Transformers & Attention", "Natural Language Processing (NLP)", "Computer Vision & CNNs"] },
  { title: "4. Generative AI & LLMs", st: "Locked", nodes: ["Prompt Engineering", "LLM Fine-Tuning", "RAG & Vector Databases"] },
  { title: "5. MLOps & Model Deployment", st: "Locked", nodes: ["Model Serving & APIs", "CI/CD for ML", "Scale & Monitoring"] },
  { title: "6. Advanced AI Systems", st: "Locked", nodes: ["Reinforcement Learning (RLHF)", "Multimodal AI"] },
];

export default function Roadmaps() {
  const { user, loading } = useAuth();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("AI Engineer");
  const [pctState, setPctState] = useState({ uid: null, pct: 0, doneIds: [], selectedId: null });
  const refresh = () => {
    if (!user) { setPctState({ uid: null, pct: 0, doneIds: [], selectedId: null }); return; }
    const ob = readOnboarding(user.uid);
    const rm = roadmapById(ob?.selectedRoadmap) || ROADMAPS.find((r) => r.title === selected);
    const prog = roadmapProgress(user.uid, rm);
    setPctState({ uid: user.uid, pct: prog.pct, doneIds: readProgress(user.uid).roadmapSteps[rm.id] || [], selectedId: ob?.selectedRoadmap || null });
  };
  useEffect(refresh, [user, selected]);
  const pct = user && pctState.uid === user.uid ? pctState.pct : 0;
  const doneIds = user && pctState.uid === user.uid ? pctState.doneIds : [];
  const selectedRoadmap = ROADMAPS.find((r) => r.title === selected);
  const signedIn = !!user && !loading;
  const filter = (list) => list.filter(([t]) => t.toLowerCase().includes(query.trim().toLowerCase()));
  const role = useMemo(() => filter(ROLE), [query]);
  const skill = useMemo(() => filter(SKILL), [query]);

  const Card = ([title, nodes, Icon]) => {
    const rm = ROADMAPS.find((r) => r.title === title);
    const active = signedIn && pctState.selectedId === rm?.id;
    const total = rm ? rm.steps.length : nodes;
    return (
      <Link key={title} href={`/roadmaps/${rm?.id}`} className={`rm-card${active ? " rm-active" : ""}`}>
        <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
        <span className="rm-card-text">
          <span className="rm-card-title">{title}{active && <span className="rm-pct">• {pct}%</span>}</span>
          <span className="rm-card-sub">{active ? `${pct}% • ${total} Steps` : `${total} Steps`}</span>
        </span>
        <ArrowRight size={17} className="rm-arrow" aria-hidden="true" />
      </Link>
    );
  };

  return (
    <Shell active="Roadmaps">
      <div className="rm-head">
        <div>
          <h1 className="rm-title">Developer Roadmaps</h1>
          <p className="rm-sub">Step-by-step paths for every role and skill.</p>
        </div>
        <div className="rm-head-right">
          <label className="rm-search"><Search size={16} aria-hidden="true" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search roadmaps..." aria-label="Search roadmaps" /></label>
          {signedIn && pctState.selectedId && (
            <a href="#roadmap-detail" onClick={() => setSelected("AI Engineer")} className="rm-resume">Your roadmap: {pct}% • Resume <ArrowRight size={15} /></a>
          )}
        </div>
      </div>

      <h2 className="rm-section">ROLE-BASED ROADMAPS</h2>
      <div className="rm-grid">{role.map(Card)}</div>
      <h2 className="rm-section">SKILL-BASED ROADMAPS</h2>
      <div className="rm-grid">{skill.map(Card)}</div>
      {role.length === 0 && skill.length === 0 && <p className="rm-sub">No roadmaps match “{query}”.</p>}

      <section id="roadmap-detail" className="rm-detail">
        <h2>{selected} Roadmap</h2>
        {signedIn && selectedRoadmap && (
          <div className="rm-phase">
            <h3>Your steps — {roadmapProgress(user.uid, selectedRoadmap).done}/{selectedRoadmap.steps.length} completed ({roadmapProgress(user.uid, selectedRoadmap).pct}%)</h3>
            <div className="rm-nodes">{selectedRoadmap.steps.map((step) => (
              <button key={step.id} type="button" className="rm-node" onClick={() => { setRoadmapStep(user.uid, selectedRoadmap.id, step.id, !doneIds.includes(step.id)); refresh(); }}>
                {doneIds.includes(step.id) ? <Check size={12} /> : <Star size={12} />}{step.title}
              </button>
            ))}</div>
            {pctState.selectedId !== selectedRoadmap.id && (
              <button type="button" className="btn" onClick={() => { const ob = readOnboarding(user.uid) || {}; saveOnboarding(user.uid, { ...ob, selectedRoadmap: selectedRoadmap.id }); refresh(); }}>Select this roadmap</button>
            )}
          </div>
        )}
        {selected === "AI Engineer" ? PHASES.map((p) => (
          <div key={p.title} className="rm-phase">
            <h3>{p.title} <span>{p.st}</span></h3>
            <div className="rm-nodes">{p.nodes.map((n) => (
              <span key={n} className="rm-node">{p.st === "Locked" ? <Lock size={12} /> : p.st === "Active" ? <Star size={12} /> : <Check size={12} />}{n}</span>
            ))}</div>
          </div>
        )) : (
          <p className="rm-sub">Interactive milestones for {selected} open from the learning hub. <Link href="/learning">Start learning <ArrowRight size={14} /></Link></p>
        )}
      </section>
    </Shell>
  );
}
