import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Research & competitions", alternates: { canonical: "/research" } };

const work = [
  ["Google Gemma 4 Developer Agent", "Competition manuscript", "A pre-registered comparison of editing interfaces for small coding models. The manuscript reports limited resolution gains across the evaluated variants.", "https://www.youtube.com/watch?v=mBXJRrMYLsQ"],
  ["FeedbackRAG", "Research manuscript and experiments", "Adaptive routing for retrieval-augmented generation, with separate simulated and live multi-hop evaluations.", "/projects/feedbackrag"],
  ["Amazon ML Challenge 2026", "Competition entry", "Large-scale business entity matching. The case study traces the reported leaderboard scores and separate local validation.", "/projects/entity-resolution"],
  ["Enveda CASMI 2026", "Competition research", "Molecular candidate ranking from mass spectra. The repository documents candidate retrieval, model comparisons, ablations and failure analysis.", "https://github.com/gnshx/Enveda-CASMI-2026---Molecule-ID-From-Mass-Spectra"],
  ["RepoMedic", "Nebius × NVIDIA hackathon", "A software repair workflow that requires test evidence before review.", "/projects/repomedic"],
  ["Warrant", "Amazon Developer Hackathon", "An approval gateway for agent actions, with a documented safety evaluation.", "/projects/warrant"],
];

export default function Page() {
  return (
    <main id="main" className="shell inner">
      <header className="inner-heading"><p className="eyebrow">Applied AI</p><h1>Research &amp; competitions</h1><p>Experiment design, benchmarks, and the engineering behind the results.</p></header>
      <div className="detail-list">{work.map(([title, type, summary, href]) => <article className="plain-card" key={title}><p className="eyebrow">{type}</p><h2>{title}</h2><p>{summary}</p><Link className="text-link" href={href}>Read about {title} ↗</Link></article>)}</div>
    </main>
  );
}
