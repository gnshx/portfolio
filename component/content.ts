export const projects = [
  {
    title: "MiniDynamo",
    subtitle: "Distributed key-value storage",
    description:
      "I built a Go storage engine with a write-ahead log, checksummed SSTables and compaction, then replicated it across three nodes using HashiCorp Raft.",
    repo: "https://github.com/gnshx/MiniDynamo",
    tech: ["Go", "Raft", "LSM-tree", "Prometheus"],
    highlights: [
      "After I killed the leader, its successor returned the acknowledged value in a strong read.",
      "Cluster tests cover minority partitions, snapshot recovery and follower catch-up.",
    ],
    evidence: "internal/cluster",
    linkText: "Cluster tests",
  },
  {
    title: "InferenceForge",
    subtitle: "LLM inference scheduling",
    description:
      "I built a continuous batching scheduler that admits new requests between decode steps and tracks KV cache usage for each sequence.",
    repo: "https://github.com/gnshx/InferenceForge",
    tech: ["Python", "PyTorch", "FastAPI", "CUDA"],
    highlights: [
      "On a Tesla T4, SLO-aware scheduling reduced interactive P95 time to first token from 15.15 s to 4.43 s versus FIFO.",
      "Throughput rose 22.1% across three 32-request trials with Qwen2.5-3B and a batch limit of four.",
    ],
    evidence: "docs/EXPERIMENTS.md",
    linkText: "GPU benchmarks",
  },
  {
    title: "FairLab",
    subtitle: "Concurrent Reservation and Fair Scheduling",
    description:
      "A fairness-aware scheduling system for IIT Bhilai’s 84-workstation computer lab.",
    repo: "https://github.com/gnshx/FAIR-LAB",
    tech: ["TypeScript", "Node.js", "PostgreSQL", "WebSockets"],
    highlights: [
      "Database constraints protect reservation integrity across API replicas.",
      "A transactional outbox records booking events for asynchronous delivery.",
      "In a 50-seed simulation with low-latency bots, the mean Gini coefficient fell from 0.6573 to 0.0215.",
    ],
  },
  {
    title: "FeedbackRAG",
    subtitle: "Adaptive Retrieval and Evidence Verification",
    description:
      "A retrieval-augmented generation system that escalates difficult questions when available evidence is weak.",
    repo: "https://github.com/gnshx/Agentic-RAG-with-Multilevel-Feedback",
    tech: ["Python", "FastAPI", "Hybrid Retrieval", "Pytest"],
    highlights: [
      "Routing uses relevance, grounding and multi-hop completeness signals.",
      "The repository documents a live comparison on 100 HotpotQA questions and a separate simulated study.",
      "The documented verification run reports 96 passing tests.",
    ],
  },
  {
    title: "Amazon Entity Resolution",
    subtitle: "Amazon ML Challenge 2026",
    description:
      "A business entity matching pipeline built for 8.47 million reference records.",
    repo: "https://github.com/gnshx/amazon-ml-2026",
    tech: ["Python", "PyTorch", "Sparse Matrices", "Entity Matching"],
    highlights: [
      "Multi-route blocking narrows candidate pairs before scoring.",
      "Mutual-best matching resolves one-to-one assignments.",
      "The repository reports leaderboard F₀.₅ rising from 0.310 in V1 to 0.745 in V2.",
    ],
  },
  {
    title: "RepoMedic",
    subtitle: "Test-Gated Software Repair",
    description:
      "A hackathon project that evaluates candidate patches in isolated containers before GitHub review.",
    repo: "https://github.com/gnshx/Nebius-x-NVIDIA-Global-AI-Hackathon",
    tech: ["Python", "Docker", "Pytest", "GitHub"],
    highlights: [
      "The regression gate requires passing checks before handoff.",
      "The documented target repair case passed 241 of 241 tests.",
    ],
  },
  {
    title: "Warrant",
    subtitle: "Approval Gateway for AI Agent Actions",
    description:
      "An action gateway that connects user approval to a proposed action and records signed receipts.",
    repo: "https://github.com/gnshx/Amazon-Developer-Hackathon",
    tech: ["TypeScript", "Node.js", "AWS Bedrock", "SQLite"],
    highlights: [
      "Idempotency prevents duplicate side effects, and compensation handles partial workflow failures.",
      "The demo scorecard reports 11 of 11 invariants satisfied with simulated providers.",
    ],
  },
  {
    title: "CodePulse",
    subtitle: "Competitive Programming Analytics",
    description:
      "A dashboard that combines activity across coding platforms for progress tracking and practice planning.",
    repo: "https://github.com/gnshx/CodePulse",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Inngest"],
    highlights: [
      "Background jobs synchronize platform profiles with retries and concurrency controls.",
      "Persisted analytics keep external platform requests off the dashboard’s interactive path.",
    ],
  },
];

export const educationData = [
  {
    institution: "Indian Institute of Technology Bhilai",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    period: "2023 – 2027 · Expected May 2027",
    details: ["CGPA: 6.8 / 10"],
    courses: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Database Management Systems",
      "Computer Organization & Architecture",
      "Computer Networks",
      "Computer System Design",
      "Natural Language Processing",
      "Distributed Algorithms",
      "Artificial Intelligence",
    ],
  },
  {
    institution: "Sri Chaitanya Junior College",
    degree: "Intermediate — MPC",
    period: "2021 – 2023",
    details: ["Percentage: 97.7%"],
  },
  {
    institution: "Sri Chaitanya School",
    degree: "Secondary School Certificate — Class X",
    period: "2021",
    details: [],
  },
];

export const achievements = [
  { exam: "JEE Advanced", rank: "All India Rank ~5,426", badge: "AIR ~5,426" },
  {
    exam: "JEE Main",
    rank: "All India Rank ~5,606 · 99.54 percentile",
    badge: "99.54 %ile",
  },
  { exam: "TS/AP EAMCET", rank: "Rank ~600", badge: "Top 600" },
];

export const skillCategories = [
  {
    title: "Languages",
    skills: ["C++", "Python", "JavaScript", "TypeScript", "SQL", "Go"],
  },
  {
    title: "Frontend Development",
    skills: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "WebSockets",
      "Idempotency",
    ],
  },
  {
    title: "Databases & Data Layer",
    skills: [
      "PostgreSQL",
      "Redis",
      "Prisma",
      "Transactions",
      "Database Constraints",
    ],
  },
  {
    title: "AI & Information Retrieval",
    skills: [
      "Hybrid Retrieval",
      "RAG",
      "Entity Resolution",
      "PyTorch",
      "Model Evaluation",
    ],
  },
  {
    title: "Systems & Tools",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Linux",
      "Postman",
      "Vercel",
      "Render",
      "Upstash",
      "Inngest",
    ],
  },
];
