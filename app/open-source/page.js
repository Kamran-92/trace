"use client";
import { useState } from "react";
import Link from "next/link";
import { RequireAuth } from "@/components/Auth";
import { Shell } from "@/components/Shell";
import { IMG } from "@/lib/images";
import Avatar from "@/components/Avatar";
import { Search, CirclePlus, ArrowRight } from "lucide-react";

const ISSUES = [
  { name: "microsoft / semantic-kernel", desc: "#2148 Fix markdown parsing in ChatCompletion prompt · 83.2k stars · 24 comments", lang: "C#", cats: ["Machine Learning"] },
  { name: "huggingface / transformers", desc: "#28410 Update docstrings for ViT-MAE feature extractor · 171k stars · 18 comments", lang: "Python", cats: ["Machine Learning", "Python", "Documentation"] },
  { name: "vercel / next.js", desc: "#58321 Fix router-link prefetch edge case in dev mode · 133k stars · 32 comments", lang: "TypeScript", cats: ["Web Dev", "JavaScript"] },
  { name: "docker / compose", desc: "#10943 Add validation warning for duplicate service names · 74.1k stars · 14 comments", lang: "Go", cats: ["Web Dev"], noHelp: true },
  { name: "python / cpython", desc: "#112903 Add unit test for concurrent.futures shutdown · 54.2k stars · 9 comments", lang: "Python", cats: ["Python", "Documentation"] },
];
const FILTERS = ["All", "Web Dev", "Machine Learning", "Python", "JavaScript", "Documentation"];

export default function OpenSource() {
  const [filter, setFilter] = useState("All");
  const shown = ISSUES.filter((i) => filter === "All" || i.cats.includes(filter));
  return (
    <RequireAuth>
    <Shell active="Open Source">
    <div className="os-page">
      <section className="os-hero">
        <img className="os-hero-img" src={IMG["hero-cutout"]} alt="Chibi cat with a laptop on a rocky peak under a huge full moon" />
        <div className="os-hero-in">
          <h1>Build. Contribute. Grow.</h1>
          <p>Discover beginner-friendly GitHub issues, explore open-source projects, and make your first contribution.</p>
          <div className="os-ctas">
            <Link href="#issues" className="os-cta-primary"><Search size={15} aria-hidden="true" /> Find Good First Issues</Link>
            <Link href="/explore" className="os-cta-ghost">Browse Projects</Link>
          </div>
        </div>
      </section>

      <section className="card os-issues" id="issues">
        <div className="panel-head"><h2><CirclePlus size={19} color="#a855f7" /> Beginner-Friendly Issues</h2><Link className="see-all" href="/explore">See all <ArrowRight size={13} /></Link></div>
        <div className="os-filters">
          {FILTERS.map((t) => (
            <button key={t} type="button" className={filter === t ? "on" : ""} onClick={() => setFilter(t)}>{t}</button>
          ))}
        </div>
        {shown.map((i) => (
          <a key={i.name} className="issue-row repo-link os-issue" href={`https://github.com/${i.name.replaceAll(" ", "")}/issues/${i.desc.match(/#(\d+)/)[1]}`} target="_blank" rel="noopener noreferrer">
            <Avatar owner={i.name.split(" ")[0]} size={34} />
            <span className="os-issue-copy"><span className="name">{i.name}</span><br /><span className="desc">{i.desc}</span></span>
            <span className="tags">
              <span className="lbl-good">good first issue</span>
              {!i.noHelp && <span className="lbl-help">help wanted</span>}
              <span className="tag">{i.lang}</span>
            </span>
            <ArrowRight size={15} className="os-arrow" aria-hidden="true" />
          </a>
        ))}
        {shown.length === 0 && <p className="muted">No issues in this category yet.</p>}
      </section>
    </div>
    </Shell>
    </RequireAuth>
  );
}
