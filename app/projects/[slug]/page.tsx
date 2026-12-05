import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Diagram } from "@/component/showcase";
import { evidenceUrl, github, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) return {};
  return {
    title: project.title, description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: project.title, description: project.summary, url: `/projects/${slug}`, images: [project.image?.src ?? "/projects/social.png"] },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return (
    <main id="main" className="shell inner case-study">
      <Link className="text-link" href="/projects">← Project archive</Link>
      <header className="inner-heading">
        <p className="eyebrow">{project.category}</p>
        <h1>{project.title}</h1><p>{project.summary}</p>
        <div className="actions">
          <a className="button primary" href={`${github}/${project.repo}`}>View source ↗</a>
          <a className="button" href={evidenceUrl(project)}>Evidence at reviewed commit ↗</a>
          {project.demo && <a className="button" href={project.demo}>Live app ↗</a>}
        </div>
      </header>
      <div className="case-layout">
        <article className="case-content">
          {project.sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
        </article>
        <aside>
          <div className="plain-card">
            <p className="eyebrow">Project evidence</p><p className="case-metric">{project.metric}</p><p>{project.metricLabel}</p>
            {slug === "fairlab" && (
              <figure className="benchmark">
                <figcaption>Mean Gini under simulated bot contention. Lower is more equal.</figcaption>
                <div><label htmlFor="fcfs">First come, first served · 0.6573</label><meter id="fcfs" max="1" value={0.6573}>0.6573</meter></div>
                <div><label htmlFor="fair">Fairness-aware · 0.0215</label><meter id="fair" max="1" value={0.0215}>0.0215</meter></div>
              </figure>
            )}
          </div>
          <figure className="plain-card architecture"><figcaption className="eyebrow">Architecture overview</figcaption><Diagram project={project} /></figure>
        </aside>
      </div>
    </main>
  );
}
