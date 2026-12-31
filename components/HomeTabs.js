"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const TABS = ["Trending Repos", "Roadmaps", "AI Skills", "Open Source"];
const SEE_ALL = { "Trending Repos": "/trending", Roadmaps: "/roadmaps", "AI Skills": "/ai-skills", "Open Source": "/open-source" };

export default function HomeTabs({ trendingRows, roadmaps, aiSkills, openSource }) {
  const [tab, setTab] = useState("Trending Repos");
  const rows = { Roadmaps: roadmaps, "AI Skills": aiSkills, "Open Source": openSource }[tab];
  return (
    <section className="card home-panel">
      <div className="home-tabs-head">
        <div className="home-tabs" role="tablist">
          {TABS.map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        <Link className="see-all" href={SEE_ALL[tab]}>See all <ArrowRight size={13} /></Link>
      </div>
      {tab === "Trending Repos" ? trendingRows : rows.map((r, i) => (
        <Link key={r.title} href={r.href} className="trend-row repo-link home-tab-row">
          <span className="rank">{i + 1}</span>
          <span className="home-tab-copy"><span className="name">{r.title}</span><br /><span className="desc">{r.desc}</span></span>
          <span className="nums"><span>{r.meta}</span></span>
          <ArrowRight size={15} className="home-row-arrow" aria-hidden="true" />
        </Link>
      ))}
    </section>
  );
}
