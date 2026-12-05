import type { Metadata } from "next";

export const metadata: Metadata = { title: "Résumé", alternates: { canonical: "/resume" } };

const resumes = [
  ["Software Engineering", "Selected systems, software projects and engineering experience.", "software-engineering"],
  ["SDE Internship", "Résumé prepared for software development engineering internships.", "backend"],
  ["General Engineering", "Academic background, engineering experience and projects.", "general"],
];

export default function Page() {
  return (
    <main id="main" className="shell inner">
      <header className="inner-heading"><p className="eyebrow">Nukala Devi Sai Ganesh</p><h1>Résumé</h1><p>Computer Science and Engineering · IIT Bhilai · 2027</p></header>
      <div className="detail-list">{resumes.map(([title, description, slug]) => <article className="plain-card" key={slug}><h2>{title}</h2><p>{description}</p><a className="button" href={`/resume/${slug}.pdf`} download aria-label={`Download PDF for ${title} résumé`}>Download PDF ↓</a></article>)}</div>
    </main>
  );
}
