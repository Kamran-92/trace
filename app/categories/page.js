"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { IMG } from "@/lib/images";
import { Search, Brain, CodeXml, TrendingUp, Cloud, Smartphone, ShieldCheck, Gamepad2, Box, Heart, ArrowRight } from "lucide-react";

const CATS = [
  { group: "Data & AI", color: "#A78BFA", Icon: Brain, title: "AI & Machine Learning", desc: "Deep learning, neural networks, LLMs, computer vision, and NLP.", tags: ["PyTorch", "TensorFlow", "LLMs"] },
  { group: "Engineering", color: "#38BDF8", Icon: CodeXml, title: "Web Development", desc: "Frontend, backend, full-stack frameworks, APIs, and tooling.", tags: ["React", "Node.js", "Next.js"] },
  { group: "Data & AI", color: "#2DD4BF", Icon: TrendingUp, title: "Data Science", desc: "Data analysis, statistics, visualization, ETL, and predictive modeling.", tags: ["Python", "Pandas", "Data Viz"] },
  { group: "Infrastructure", color: "#38BDF8", Icon: Cloud, title: "DevOps & Cloud", desc: "CI/CD pipelines, containerization, orchestration, and infrastructure as code.", tags: ["Docker", "Kubernetes", "AWS"] },
  { group: "Engineering", color: "#F472B6", Icon: Smartphone, title: "Mobile Development", desc: "Native and cross-platform apps for iOS, Android, and wearable devices.", tags: ["Flutter", "React Native", "Swift"] },
  { group: "Infrastructure", color: "#34D399", Icon: ShieldCheck, title: "Cybersecurity", desc: "Penetration testing, network security, cryptography, and threat analysis.", tags: ["SecOps", "Pen Testing", "AppSec"] },
  { group: "Engineering", color: "#A78BFA", Icon: Gamepad2, title: "Game Development", desc: "Game engines, 3D graphics, physics, sound design, and interactive media.", tags: ["Unity", "Unreal Engine", "C++"] },
  { group: "Engineering", color: "#60A5FA", Icon: Box, title: "Blockchain & Web3", desc: "Decentralized apps, smart contracts, consensus protocols, and ledger tech.", tags: ["Solidity", "Ethereum", "Web3.js"] },
  { group: "Infrastructure", color: "#F472B6", Icon: Heart, title: "Open Source Tools", desc: "Community utilities, developer tools, libraries, and public good software.", tags: ["CLI", "Libraries", "DevTools"] },
];
const FILTERS = ["All", "Engineering", "Data & AI", "Infrastructure"];

export default function Categories() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const shown = useMemo(() => CATS.filter((c) =>
    (filter === "All" || c.group === filter) &&
    `${c.title} ${c.desc} ${c.tags.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [query, filter]);
  return (
    <Shell active="Categories">
    <div className="categories-page">
      <section className="categories-hero">
        <img className="categories-hero-img" src={IMG["hero-cutout"]} alt="Chibi cat with a laptop on a rocky peak under a huge full moon" />
        <div className="categories-hero-in">
          <h1>Explore Categories</h1>
          <p>Browse 9 curated developer domains covering tools, frameworks, and real projects.</p>
          <form className="categories-search" onSubmit={(e) => e.preventDefault()}>
            <Search size={17} aria-hidden="true" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search categories, topics, or tags..." aria-label="Search categories" />
            <button type="submit">Search</button>
          </form>
          <div className="categories-filters">
            {FILTERS.map((f) => (
              <button key={f} type="button" className={filter === f ? "on" : ""} onClick={() => setFilter(f)}>
                {f}{f === "All" && <span className="categories-count">9</span>}
              </button>
            ))}
          </div>
        </div>
      </section>
      <div className="categories-grid">
        {shown.map((c) => (
          <article key={c.title} className="categories-card">
            <span className="categories-icon" style={{ color: c.color }}><c.Icon size={22} strokeWidth={1.8} /></span>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
            <div className="categories-tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
            <Link className="categories-go" style={{ color: c.color }} href={`/explore?q=${encodeURIComponent(c.title)}`}>Explore Category <ArrowRight size={14} /></Link>
          </article>
        ))}
        {shown.length === 0 && <p className="categories-empty">No categories match “{query}”.</p>}
      </div>
    </div>
    </Shell>
  );
}
