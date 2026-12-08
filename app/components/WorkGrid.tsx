"use client";

import { useState } from "react";
import type { Project } from "../content";
import { ProjectCard } from "./ProjectCard";

const areas: Record<string, string[]> = {
  "ai-compliance-evaluation-pipeline": ["LLMs", "Documents"],
  "procure-to-pay-agents": ["LLMs", "Agents", "Documents"],
  "market-one": ["LLMs", "Vision", "Search"],
  "voice-order-agent": ["LLMs", "Speech"],
  "solar-panel-placement": ["Vision"],
  "fineprint-contract-risk": ["LLMs", "Search", "Documents"]
};
const filters = ["All", "LLMs", "Agents", "Documents", "Search", "Speech", "Vision"];
const tints = ["tint-blue", "tint-amber", "tint-cyan"];

export function WorkGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((p) => filter === "All" || areas[p.slug]?.includes(filter));
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by area">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="cards" aria-live="polite">
        {shown.map((p, i) => <ProjectCard key={p.slug} project={p} tint={tints[i % 3]} />)}
      </div>
    </>
  );
}
