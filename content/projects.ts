export const github = "https://github.com/gnshx";
export const roles = ["SWE", "Backend", "Distributed Systems", "AI / GenAI", "ML Research", "Frontend", "Full Stack"] as const;
export type Role = typeof roles[number];

export type Project = {
  slug: string;
  title: string;
  repo: string;
  category: string;
  roles: Role[];
  summary: string;
  metric: string;
  metricLabel: string;
  flow: [string, string, string];
  sections: [string, string][];
  evidence: string;
  image?: { src: string; alt: string };
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "fairlab", title: "FairLab", repo: "FAIR-LAB", category: "Distributed systems",
    roles: ["SWE", "Backend", "Distributed Systems", "Full Stack"],
    summary: "Fairness-aware workstation reservations for an 84-seat campus computer lab.",
    metric: "0.6573 → 0.0215", metricLabel: "Gini coefficient under simulated bot contention",
    flow: ["Ranked seat requests", "Fairness scheduler", "PostgreSQL reservations"],
    image: { src: "/projects/fairlab.png", alt: "FairLab design mockup showing the workstation seat map and booking controls" },
    evidence: "119d408/README.md",
    sections: [
      ["Problem", "First-come-first-served booking can favor users with faster connections. FairLab supports immediate reservations in uncontested windows and ranked requests when demand exceeds capacity."],
      ["Engineering work", "The implementation combines a deterministic fairness scheduler with database-backed booking constraints. Wait history and allocation history inform the priority score, with deterministic tie-breaking for replayable decisions."],
      ["Consistency and recovery", "PostgreSQL constraints protect booking integrity across API replicas. The transactional outbox couples event creation to the booking commit, allowing delivery to retry independently. Role checks restrict administrative actions."],
      ["Evaluation", "The documented benchmark compares first-come-first-served and fairness-aware allocation across 50 seeds, 60 simulated students and 10 slots per cycle. With 15% low-latency bots, mean Gini drops from 0.6573 to 0.0215. Lower is more equal."],
      ["Limitations", "The reported fairness result comes from simulation. Production fairness, throughput under sustained load, and recovery during replica failures need separate measurement."],
    ],
  },
  {
    slug: "feedbackrag", title: "FeedbackRAG", repo: "Agentic-RAG-with-Multilevel-Feedback", category: "Applied AI research",
    roles: ["AI / GenAI", "ML Research", "Backend"],
    summary: "Adaptive retrieval that spends more compute when answer evidence is weak.",
    metric: "96 passed", metricLabel: "Tests in the documented verification run",
    flow: ["Question", "Evidence checks", "Answer or escalate"],
    image: { src: "/projects/feedbackrag.png", alt: "FeedbackRAG experiment plot comparing answer quality and inference cost" },
    evidence: "c66bd68/README.md",
    sections: [
      ["Problem", "A fixed retrieval budget can overpay for simple questions and leave multi-hop questions without enough evidence. The project investigates whether feedback can allocate compute more selectively."],
      ["Engineering work", "The routing architecture adapts multilevel feedback queues to retrieval. Evidence checks cover self-consistency, passage relevance, claim grounding and multi-hop completeness. A learned policy explores escalation from those signals."],
      ["Architecture and trade-offs", "Cheap tiers can stop early, while later tiers retrieve or verify more evidence. Selective routing saves work when confidence is informative, but inaccurate verification can stop a difficult query too early."],
      ["Evaluation", "The repository reports 96 passing verification tests and separates a 500-question simulated study from a live comparison on 100 HotpotQA questions. The live run documents its model, corpus and GPU configuration."],
      ["Limitations", "The live cohort and model choices bound the conclusions. Broader domain coverage and independent evidence grading would help establish whether the routing policy generalizes."],
    ],
  },
  {
    slug: "entity-resolution", title: "Amazon Entity Resolution", repo: "amazon-ml-2026", category: "Machine learning · Data engineering",
    roles: ["ML Research", "Backend", "SWE"],
    summary: "Business entity matching across 8.47 million reference records.",
    metric: "0.310 → 0.745", metricLabel: "Repository-reported leaderboard F₀.₅, V1 to V2",
    flow: ["Normalize records", "Block and rank", "Resolve one-to-one matches"],
    evidence: "b22b253/README.md",
    sections: [
      ["Problem", "Names and addresses vary across records, and all-pairs matching is impractical at this scale. The challenge prioritizes precision through F₀.₅."],
      ["Engineering work", "The pipeline normalizes business attributes, combines candidates from multiple blocking routes, scores candidate pairs and resolves matches using mutual-best one-to-one selection."],
      ["Architecture and trade-offs", "Blocking makes the search tractable while bounding the candidates available to the ranker. The later GPU implementation uses sparse matrix batches. Its runtime and validation results have their own configuration and scope."],
      ["Failure analysis and evaluation", "The project records how an overly restrictive threshold hurt V1, then reports a V2 leaderboard F₀.₅ of 0.745 versus V1’s 0.310. The evaluation also uses a standardized holdout and checks entity connectivity across validation folds."],
      ["Limitations", "The leaderboard scores describe submitted versions. Later local experiments use different validation inputs and should be read separately. The evidence establishes scores without establishing a final competition rank."],
    ],
  },
  {
    slug: "repomedic", title: "RepoMedic", repo: "Nebius-x-NVIDIA-Global-AI-Hackathon", category: "Agentic software engineering",
    roles: ["AI / GenAI", "SWE", "Backend"],
    summary: "Software repair gated on regression tests in an isolated execution environment.",
    metric: "241 / 241", metricLabel: "Tests passing in one documented repair case",
    flow: ["Issue and repository", "Candidate repair", "Isolated regression gate"],
    image: { src: "/projects/repomedic.jpg", alt: "RepoMedic project dashboard from the hackathon repository" },
    evidence: "eb8655b/README.md",
    sections: [
      ["Problem", "A plausible patch can still break repository behavior. The project explores how isolated execution and a regression gate can make coding-agent changes easier to review."],
      ["Engineering work", "The implementation connects issue intake, candidate patching, containerized tests and a GitHub review handoff. The gate requires test evidence before a proposed change advances."],
      ["Isolation and recovery", "Ephemeral containers isolate test execution from the host. Failed checks block the handoff and support bounded revision. A missing dependency or unreliable suite can prevent verification."],
      ["Evaluation", "The hackathon repository documents a repair case with 241 of 241 tests passing in its sandbox. This count refers to the evaluated target case."],
      ["Limitations", "Passing tests establishes behavior covered by those assertions. Larger evaluations across languages, dependency setups and issue types would establish broader repair reliability."],
    ],
  },
  {
    slug: "warrant", title: "Warrant", repo: "Amazon-Developer-Hackathon", category: "AI safety · Backend",
    roles: ["AI / GenAI", "Backend", "Distributed Systems", "SWE"],
    summary: "An approval gateway for AI agent actions with signed receipts and rollback.",
    metric: "11 / 11", metricLabel: "Safety invariants in the documented scorecard",
    flow: ["Proposed action", "Approval and policy", "Execution and receipt"],
    image: { src: "/projects/warrant.png", alt: "Warrant demo assistant console showing the approval workflow" },
    evidence: "d9ae469/README.md",
    sections: [
      ["Problem", "Agent actions such as reservations can have side effects even when users intended to approve a different action. Warrant places approval and policy at the action boundary."],
      ["Engineering work", "The gateway binds approval to a proposed action, uses idempotency to handle duplicate requests and records signed receipts in a tamper-evident audit history."],
      ["Recovery and trade-offs", "The multi-step executor uses compensating actions to unwind completed steps when a later step fails. Compensation depends on what the external provider supports and can itself fail."],
      ["Evaluation", "The project reports 11 of 11 safety invariants satisfied and 66 passing workspace tests. The gateway and receipt mechanisms run in the demo, which uses simulated providers and an Alexa+ client."],
      ["Limitations", "Production provider integration, real-device verification and an independent security audit remain future work."],
    ],
  },
  {
    slug: "codepulse", title: "CodePulse", repo: "CodePulse", category: "Full-stack product engineering",
    roles: ["Frontend", "Full Stack", "Backend", "SWE"],
    summary: "Competitive programming analytics built on asynchronous profile synchronization.",
    metric: "Live app", metricLabel: "Public landing page and product dashboard",
    flow: ["Platform adapters", "Background sync", "Persisted analytics"],
    evidence: "70665b1/README.md",
    image: { src: "/projects/codepulse.png", alt: "CodePulse dashboard screenshot with competitive programming activity and analytics" },
    demo: "https://code-pulse-ojlk.vercel.app/",
    sections: [
      ["Problem", "Activity and contest history live across multiple competitive programming platforms. CodePulse brings the data together for progress tracking and practice planning."],
      ["Engineering work", "Platform adapters normalize incoming data, asynchronous workflows synchronize it, and persisted read models feed dashboards and recommendations."],
      ["Architecture and trade-offs", "Background computation keeps external API calls off the interactive path. Persisted analytics make dashboard reads cheaper and allow a delay between a platform update and its appearance in the dashboard."],
      ["Failure recovery and verification", "The repository describes idempotent sync, concurrency controls, retryable workflows and cache fail-open behavior. The public landing page responded successfully during the portfolio audit."],
      ["Limitations", "The public demo verifies availability of the landing page. Account workflows and external API limits require authenticated testing. The repository provides no measured production traffic or latency for this portfolio."],
    ],
  },
];

export function evidenceUrl(project: Project) {
  return `${github}/${project.repo}/blob/${project.evidence}`;
}
