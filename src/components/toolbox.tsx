"use client";

import { useState } from "react";
import { Braces, CodeXml, Database, Gauge, Layers3, Plug, Server, Shield, Terminal, Wrench } from "lucide-react";
import { explorationTools, professionalTools, skillCategories } from "@/data/skills";
import { TechnologyBadge } from "./technology";

const icons = [Braces, CodeXml, Server, Database, Layers3, Terminal, Gauge, Shield, Plug, Wrench];
const filters = [{ id: "all", label: "All" }, ...skillCategories] as const;
type Filter = (typeof filters)[number]["id"];
const experienceGroups = [
  { label: "Professional work", includes: (tool: string) => professionalTools.has(tool) },
  { label: "Hands-on exploration", includes: (tool: string) => explorationTools.has(tool) },
  { label: "To confirm", includes: (tool: string) => !professionalTools.has(tool) && !explorationTools.has(tool) },
];

export function Toolbox() {
  const [filter, setFilter] = useState<Filter>("all");
  const categories = skillCategories.filter(({ id }) => filter === "all" || id === filter);

  return <>
    <div className="skill-filters" role="group" aria-label="Filter technologies">
      {filters.map(({ id, label }) => <button type="button" className="button filter" aria-pressed={filter === id} onClick={() => setFilter(id)} key={id}>{label}</button>)}
    </div>
    <p className="sr-only" role="status">{categories.length} {categories.length === 1 ? "category" : "categories"} shown</p>
    <div className="toolbox-grid" key={filter}>
      {categories.map((category) => {
        const Icon = icons[skillCategories.indexOf(category)];
        return <article className="card skill-card" key={category.id}>
          <h3><span className="skill-icon"><Icon size={20} aria-hidden="true" /></span>{category.title}</h3>
          {experienceGroups.map(({ label, includes }) => {
            const tools = category.tools.filter(includes);
            return tools.length > 0 && <div className="skill-group" key={label}>
              <h4>{label}</h4>
              <div className="badge-list">{tools.map((name) => <TechnologyBadge key={name} name={name} detail={label} />)}</div>
            </div>;
          })}
        </article>;
      })}
    </div>
  </>;
}
