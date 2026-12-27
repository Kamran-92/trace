"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useAuth } from "@/components/Auth";
import { readProgress } from "@/lib/progress";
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
  const [pct, setPct] = useState(0);
  useEffect(() => {
    if (!user) { setPct(0); return; }
    const p = readProgress();
    const done = (p.completedLessons?.length || 0) + (p.completedSteps?.length || 0);
    setPct(Math.min(100, Math.round((done / 42) * 100)));
  }, [user]);
  const signedIn = !!user && !loading;
  const filter = (list) => list.filter(([t]) => t.toLowerCase().includes(query.trim().toLowerCase()));
  const role = useMemo(() => filter(ROLE), [query]);
  const skill = useMemo(() => filter(SKILL), [query]);

  const Card = ([title, nodes, Icon]) => {
    const active = signedIn && title === "AI Engineer" && pct > 0;
    return (
      <button key={title} type="button" onClick={() => setSelected(title)} className={`rm-card${active ? " rm-active" : ""}`}>
        <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
        <span className="rm-card-text">
          <span className="rm-card-title">{title}{active && <span className="rm-pct">• {pct}%</span>}</span>
          <span className="rm-card-sub">{active ? `${pct}% • ${nodes} Nodes` : `${nodes} Nodes`}</span>
        </span>
        <ArrowRight size={17} className="rm-arrow" aria-hidden="true" />
      </button>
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
          {signedIn && pct > 0 && (
            <a href="#roadmap-detail" onClick={() => setSelected("AI Engineer")} className="rm-resume">Active: AI Engineer {pct}% • Resume <ArrowRight size={15} /></a>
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
