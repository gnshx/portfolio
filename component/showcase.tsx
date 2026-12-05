import Image from "next/image";
import Link from "next/link";
import { github, type Project } from "@/content/projects";

export function Diagram({ project }: { project: Project }) {
  return (
    <svg viewBox="0 0 420 164" role="img" aria-label={project.flow.join(" → ")} className="diagram">
      <defs>
        <pattern id={project.slug + "-grid"} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#39404e" />
        </pattern>
      </defs>
      <rect width="420" height="164" fill={`url(#${project.slug}-grid)`} />
      {project.flow.map((step, index) => {
        const x = 16 + index * 136;
        const words = step.split(" ");
        const split = Math.ceil(words.length / 2);
        return (
          <g key={step}>
            {index > 0 && <path d={`M ${x - 24} 82 h18 m-5 -5 l5 5 -5 5`} fill="none" stroke="#aab1ff" />}
            <rect x={x} y="52" width="116" height="60" rx="8" fill={index === 1 ? "#28294d" : "#151923"} stroke={index === 1 ? "#868df4" : "#4b5263"} />
            <text x={x + 58} y="78" fill="#f0f1fa" textAnchor="middle" fontSize="11">
              <tspan x={x + 58}>{words.slice(0, split).join(" ")}</tspan>
              <tspan x={x + 58} dy="15">{words.slice(split).join(" ")}</tspan>
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function Showcase({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-visual">
        {project.image ? <Image src={project.image.src} alt={project.image.alt} fill sizes="(max-width: 720px) 100vw, 550px" /> : <Diagram project={project} />}
      </div>
      <div className="project-body">
        <p className="eyebrow">{project.category}</p>
        <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        <div className="project-result"><strong>{project.metric}</strong><span>{project.metricLabel}</span></div>
        <div className="links">
          <Link href={`/projects/${project.slug}`} aria-label={`${project.title} case study`}>Case study <span aria-hidden="true">↗</span></Link>
          <a href={`${github}/${project.repo}`} aria-label={`${project.title} on GitHub`}>GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  );
}
