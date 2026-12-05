import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Engineering notes", alternates: { canonical: "/writing" } };

const notes = [
  ["Load balancing needs useful feedback", "The Go proxy combines active request counts, CPU telemetry and health probes to decide where to send traffic. A simple round-robin policy is a useful baseline when backends are similarly loaded. Load-aware decisions need fresh, reliable telemetry when work is uneven.", "https://github.com/gnshx/load-balancer"],
  ["Double booking is a data integrity problem", "An availability check alone leaves a race between checking and inserting. FairLab keeps integrity rules in PostgreSQL, where the reservation write can fail consistently even if two API replicas saw the same availability.", "/projects/fairlab"],
  ["Use evidence to budget retrieval", "A retrieval pipeline can use passage relevance and claim grounding to decide whether to stop, retrieve more, or revisit an answer. The policy is only as good as the signals it trusts, so evaluation needs both realistic queries and an accounting of the extra work.", "/projects/feedbackrag"],
  ["Candidate generation sets a ceiling on matching", "If blocking drops the true entity, no ranker can recover it. The entity resolution pipeline combines multiple blocking routes, then treats thresholding and one-to-one resolution as separate decisions to evaluate.", "/projects/entity-resolution"],
  ["A green test suite has a scope", "A repair workflow can isolate test execution and require passing checks before review. A green result provides useful evidence about covered behavior, while reviewer judgment still matters for gaps in the tests and the clarity of the patch.", "/projects/repomedic"],
  ["Duplicate requests and partial failures are different problems", "An idempotency record helps a gateway handle retries without repeating a side effect. When a later step fails after an earlier one succeeded, the executor needs an explicit compensation strategy and a way to report failures during compensation.", "/projects/warrant"],
];

export default function Page() {
  return (
    <main id="main" className="shell inner">
      <header className="inner-heading"><p className="eyebrow">Writing</p><h1>Engineering notes</h1><p>Short explanations of decisions documented in the project repositories.</p></header>
      <div className="detail-list">{notes.map(([title, body, href]) => <article className="plain-card" key={title}><h2>{title}</h2><p>{body}</p><Link className="text-link" href={href} aria-label={`Project source for ${title}`}>Project source ↗</Link></article>)}</div>
    </main>
  );
}
