"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { IMG } from "@/lib/images";
import {
  ArrowLeft,
  Search,
  Star,
  Trophy,
  Palette,
  Clapperboard,
  Sparkles,
  Lightbulb,
  Image as ImageIcon,
  Settings,
  Music,
  Box,
} from "lucide-react";

const CATEGORIES = [
  {
    id: "ui-ux",
    chip: "UI/UX Design",
    title: "UI/UX Design",
    Icon: Palette,
    accent: "#38bdf8",
    repos: [
      { name: "best-ui-design", stars: "128k" },
      { name: "interface-ai", stars: "96k" },
      { name: "ui-components", stars: "82k" },
      { name: "ux-patterns", stars: "67k" },
      { name: "ui-templates", stars: "54k" },
      { name: "figma-to-code", stars: "48k" },
      { name: "design-systems-ai", stars: "42k" },
      { name: "ui-ux-mastery", stars: "36k" },
    ],
  },
  {
    id: "video",
    chip: "Video Generation",
    title: "AI Video Generation & Motion",
    Icon: Clapperboard,
    accent: "#c084fc",
    repos: [
      { name: "video-ai/best-video-generation-skills", stars: "112k" },
      { name: "ai-video-mastery/cinematic-video-skills", stars: "88k" },
      { name: "motion-diff/animate-diff-motion", stars: "74k" },
      { name: "gen-video/video-synthesis-tools", stars: "61k" },
      { name: "open-video/ai-motion-diffusion", stars: "49k" },
      { name: "video-gen/motion-synthesis", stars: "42k" },
      { name: "diff-video/ai-video-tools", stars: "39k" },
      { name: "motion-ai/video-generation-skills", stars: "35k" },
    ],
  },
  {
    id: "cleanup",
    chip: "Slop & Design Cleanup",
    title: "AI Slop Removal & Design Cleanup",
    Icon: Sparkles,
    accent: "#facc15",
    repos: [
      { name: "ai-ui/clean-slop-remover", stars: "42k" },
      { name: "design-cleaners/ai-refiner", stars: "25k" },
      { name: "object-remover/ai-inpaint-clean", stars: "23k" },
      { name: "bg-removal/deep-clean-canvas", stars: "18k" },
      { name: "design-cleanup/ai-magic-eraser", stars: "15k" },
      { name: "object-remover/smart-fill", stars: "14k" },
      { name: "ai-inpainting/photo-cleanup", stars: "12k" },
      { name: "background-eraser/clean-tools", stars: "10k" },
    ],
  },
  {
    id: "prompts",
    chip: "Prompt Engineering",
    title: "Prompt Engineering & Workflows",
    Icon: Lightbulb,
    accent: "#fde047",
    repos: [
      { name: "creative-ai/prompting-for-ui-ux-design", stars: "94k" },
      { name: "prompt-eng/designer-guides", stars: "65k" },
      { name: "prompt-master/workflow-orchestrator", stars: "52k" },
      { name: "prompt-flow/ui-agent-prompts", stars: "41k" },
      { name: "prompt-engineering/best-practices", stars: "33k" },
      { name: "chain-of-thought/prompt-builders", stars: "28k" },
      { name: "agentic-workflows/prompt-orchestra", stars: "25k" },
      { name: "llm-prompting/agent-templates", stars: "21k" },
    ],
  },
  {
    id: "graphics",
    chip: "Graphics & Branding",
    title: "Generative Graphics & Branding",
    Icon: ImageIcon,
    accent: "#fb923c",
    repos: [
      { name: "ai-graphics/vector-gen", stars: "72k" },
      { name: "diffusion-art/design-assets", stars: "54k" },
      { name: "brand-gen/ai-logo-branding", stars: "43k" },
      { name: "vector-gen/svg-diffusion-models", stars: "36k" },
      { name: "graphics-ai/synthetic-brand-assets", stars: "28k" },
      { name: "logo-diffusion/brand-identity", stars: "25k" },
      { name: "ai-branding/style-generators", stars: "21k" },
      { name: "neural-graphics/vector-art-gen", stars: "18k" },
    ],
  },
  {
    id: "prototyping",
    chip: "Prototyping & Code",
    title: "Prototyping & Front-End AI",
    Icon: Settings,
    accent: "#94a3b8",
    repos: [
      { name: "ai-prototypes/fast-ui", stars: "51k" },
      { name: "v0-open/component-builder", stars: "52k" },
      { name: "frontend-ai/code-to-design", stars: "44k" },
      { name: "ui-generator/react-tailwind-ai", stars: "26k" },
      { name: "ai-mockup/interactive-prototyping", stars: "20k" },
      { name: "design-to-code/ai-html-css", stars: "18k" },
      { name: "component-gen/shadcn-ai", stars: "15k" },
      { name: "rapid-prototyping/ai-wireframe", stars: "13k" },
    ],
  },
  {
    id: "audio",
    chip: "Audio & Voice",
    title: "Audio, Voice & Dubbing AI",
    Icon: Music,
    accent: "#818cf8",
    repos: [
      { name: "audio-ai/voice-synthesis-tools", stars: "48k" },
      { name: "speech-gen/soundtrack-ai", stars: "39k" },
      { name: "dubbing-ai/video-voice-sync", stars: "31k" },
      { name: "vocal-synth/ai-voice-cloning", stars: "24k" },
      { name: "audio-craft/sound-effects-gen", stars: "18k" },
      { name: "voice-clone/multi-lingual-dub", stars: "15k" },
      { name: "audio-enhancer/speech-cleaner", stars: "12k" },
      { name: "music-gen/ai-audio-synthesizer", stars: "11k" },
    ],
  },
  {
    id: "3d",
    chip: "3D & Animation",
    title: "3D Modeling & Animation AI",
    Icon: Box,
    accent: "#60a5fa",
    repos: [
      { name: "3d-gen/ai-mesh-animation", stars: "41k" },
      { name: "rig-ai/character-motion", stars: "33k" },
      { name: "3d-diffusion/generative-meshes", stars: "26k" },
      { name: "mesh-ai/text-to-3d-modeler", stars: "18k" },
      { name: "anim-3d/motion-rigging", stars: "18k" },
      { name: "splatting-3d/gaussian-splats", stars: "15k" },
      { name: "texture-gen/3d-mesh-painter", stars: "12k" },
      { name: "avatar-motion/3d-rig-tools", stars: "10k" },
    ],
  },
];

export default function AiSkillsHub() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATEGORIES.filter((cat) => selected === "all" || cat.id === selected)
      .map((cat) => {
        if (!q) return cat;
        const catMatches =
          cat.title.toLowerCase().includes(q) ||
          cat.chip.toLowerCase().includes(q);
        const matchingRepos = cat.repos.filter((r) =>
          r.name.toLowerCase().includes(q)
        );
        if (catMatches) return cat;
        if (matchingRepos.length > 0) return { ...cat, repos: matchingRepos };
        return null;
      })
      .filter(Boolean);
  }, [query, selected]);

  return (
    <div className="aiskills-page">
      <section className="hero aiskills-hero">
        <img
          className="hero-img"
          src={IMG["hero-cat"]}
          alt="Chibi cat with a laptop on a rocky peak under a huge full moon"
        />
        <div className="hero-in aiskills-hero-in">
          <div className="aiskills-crumb">
            <span>
              <Link href="/explore">Explore</Link> / AI Skills Hub /{" "}
              <b>Categories</b>
            </span>
            <Link href="/" className="aiskills-back">
              <ArrowLeft size={13} aria-hidden="true" />
              Back to Home
            </Link>
          </div>
          <h1>Explore AI Skills Hub</h1>
          <p>
            Curated open-source repositories, tools, and learning paths for AI
            creators, designers, and video editors.
          </p>
          <div className="aiskills-meta">
            <span>8 Main Categories</span>
            <Star size={12} fill="currentColor" aria-hidden="true" />
            <span>64 curated entries</span>
            <Star size={12} fill="currentColor" aria-hidden="true" />
            <span>For UI/UX, Video Gen, Slop Removal &amp; Creative AI</span>
          </div>
      <div className="aiskills-search-wrap">
        <Search size={17} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search AI skill categories, repos, tools, or techniques..."
          aria-label="Search AI skill categories, repos, tools, or techniques"
        />
      </div>

      <div className="aiskills-chips" role="tablist" aria-label="AI skill categories">
        <button
          type="button"
          className={`chip${selected === "all" ? " on" : ""}`}
          onClick={() => setSelected("all")}
        >
          All Categories
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`chip${selected === cat.id ? " on" : ""}`}
            onClick={() => setSelected(cat.id)}
          >
            <cat.Icon size={14} color={selected === cat.id ? "#fff" : cat.accent} aria-hidden="true" />
            {cat.chip}
          </button>
        ))}
      </div>
        </div>
      </section>

      {filtered.length > 0 ? (
        <div className="aiskills-grid">
          {filtered.map((cat) => (
            <article key={cat.id} className="aiskills-card">
              <h2>
                <span className="aiskills-card-ic" style={{ color: cat.accent }}>
                  <cat.Icon size={18} strokeWidth={2} aria-hidden="true" />
                </span>
                {cat.title}
              </h2>
              <div className="aiskills-card-sub">
                <Trophy size={12} aria-hidden="true" />
                <span>TOP 8 REPOSITORIES IN THIS CATEGORY</span>
              </div>
              <ul className="aiskills-repo-list">
                {cat.repos.map((repo) => (
                  <li key={repo.name}>
                    <a
                      href={`https://github.com/search?q=${encodeURIComponent(repo.name)}&type=repositories`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="aiskills-repo-name">{repo.name}</span>
                      <span className="aiskills-repo-stars" title="Approximate, unverified star count">~
                        <Star size={12} fill="currentColor" aria-hidden="true" />
                        {repo.stars}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty aiskills-empty">
          No AI skill categories or repositories match &ldquo;{query}&rdquo;.
        </div>
      )}

      <div className="aiskills-cta">
        <p>
          Can&apos;t find what you&apos;re looking for? Request a Skill Category
          or Contribute a Repo.
        </p>
        <div className="aiskills-cta-actions">
          <Link href="/categories" className="btn ghost small">
            Request Category
          </Link>
          <Link href="/explore" className="btn small">
            Submit Repository
          </Link>
        </div>
      </div>
    </div>
  );
}
