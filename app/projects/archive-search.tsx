"use client";

import Link from "next/link";
import { useState } from "react";
import { filterArchive } from "@/content/archive";
import { github, roles, type Role } from "@/content/projects";

export function ArchiveSearch() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState<Role | "">("");
  const matches = filterArchive(query, role);

  return (
    <>
      <div className="filters">
        <label>Search projects<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="e.g. retrieval or Go" /></label>
        <label>Filter by role<select value={role} onChange={event => setRole(event.target.value as Role | "")}><option value="">All roles</option>{roles.map(item => <option key={item}>{item}</option>)}</select></label>
      </div>
      <p className="result-count" role="status">{matches.length} {matches.length === 1 ? "project" : "projects"}</p>
      {matches.length === 0 && <p>Try a different keyword or role.</p>}
      <ul className="archive-list">{matches.map(item => (
        <li key={item.repo}>
          <div><h2>{item.title}</h2><p>{item.summary}</p><p className="eyebrow">{item.roles.join(" · ")}</p></div>
          <div className="links">{item.slug && <Link href={`/projects/${item.slug}`}>Case study ↗</Link>}<a href={`${github}/${item.repo}`} aria-label={`${item.title} on GitHub`}>GitHub ↗</a></div>
        </li>
      ))}</ul>
    </>
  );
}
