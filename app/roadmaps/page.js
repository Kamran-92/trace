"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useAuth } from "@/components/Auth";
import { roadmapProgress } from "@/lib/progress";
import { readOnboarding } from "@/lib/onboarding";
import { ROADMAPS, roadmapById } from "@/lib/roadmaps";
import { Brain, Monitor, Database, Layers, Infinity as InfinityIcon, BarChart3, Smartphone, Shield, CodeXml, Atom, FileCode2, Terminal, Network, Container, GitBranch, Search, ArrowRight } from "lucide-react";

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

export default function Roadmaps() {
  const { user, loading } = useAuth();
  const [query, setQuery] = useState("");
  const [pctState, setPctState] = useState({ uid: null, pct: 0, doneIds: [], selectedId: null });
  const refresh = () => {
    if (!user) { setPctState({ uid: null, pct: 0, doneIds: [], selectedId: null }); return; }
    const ob = readOnboarding(user.uid);
    const rm = roadmapById(ob?.selectedRoadmap);
    const prog = rm ? roadmapProgress(user.uid, rm) : { pct: 0 };
    setPctState({ uid: user.uid, pct: prog.pct, doneIds: [], selectedId: ob?.selectedRoadmap || null, recommendedId: ob?.recommendedRoadmap || null, reason: ob?.recommendationReason || "" });
  };
  useEffect(refresh, [user]);
  const pct = user && pctState.uid === user.uid ? pctState.pct : 0;
  const signedIn = !!user && !loading;
  const filter = (list) => list.filter(([t]) => t.toLowerCase().includes(query.trim().toLowerCase()));
  const role = useMemo(() => filter(ROLE), [query]);
  const skill = useMemo(() => filter(SKILL), [query]);

  const Card = ([title, nodes, Icon]) => {
    const rm = ROADMAPS.find((r) => r.title === title);
    const active = signedIn && pctState.selectedId === rm?.id;
    const recommended = signedIn && pctState.recommendedId === rm?.id;
    const total = rm ? rm.steps.length : nodes;
    return (
      <Link key={title} href={`/roadmaps/${rm?.id}`} className={`rm-card${active ? " rm-active" : ""}${recommended ? " rm-recommended" : ""}`}>
        <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
        <span className="rm-card-text">
          <span className="rm-card-title">{title}{recommended && <span className="rm-rec-badge">Recommended</span>}{active && <span className="rm-pct">• {pct}%</span>}</span>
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
            <Link href={`/roadmaps/${pctState.selectedId}`} className="rm-resume">Your roadmap: {pct}% • Resume <ArrowRight size={15} /></Link>
          )}
        </div>
      </div>

      {signedIn && pctState.recommendedId && roadmapById(pctState.recommendedId) && (
        <section className="rm-rec-banner">
          <div>
            <h2>Recommended for You</h2>
            <p><strong>{roadmapById(pctState.recommendedId).title}</strong> — {pctState.reason || "Matched to your onboarding answers."} All 18 roadmaps below remain open to choose from.</p>
          </div>
          <Link href={`/roadmaps/${pctState.recommendedId}`} className="btn">Open recommended roadmap <ArrowRight size={15} /></Link>
        </section>
      )}
      <h2 className="rm-section">ROLE-BASED ROADMAPS</h2>
      <div className="rm-grid">{role.map(Card)}</div>
      <h2 className="rm-section">SKILL-BASED ROADMAPS</h2>
      <div className="rm-grid">{skill.map(Card)}</div>
      {role.length === 0 && skill.length === 0 && <p className="rm-sub">No roadmaps match “{query}”.</p>}

    </Shell>
  );
}
