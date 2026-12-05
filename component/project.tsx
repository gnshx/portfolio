"use client";

import { motion } from "framer-motion";
import { FolderGit2, CheckCircle2, Layers } from "lucide-react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

const projects = [
  {
    title: "FairLab",
    subtitle: "Concurrent Reservation and Fair Scheduling",
    description: "A fairness-aware scheduling system for IIT Bhilai’s 84-workstation computer lab.",
    repo: "https://github.com/gnshx/FAIR-LAB",
    tech: ["TypeScript", "Node.js", "PostgreSQL", "WebSockets"],
    highlights: ["Database constraints protect reservation integrity across API replicas.", "A transactional outbox records booking events for asynchronous delivery.", "In a 50-seed simulation with low-latency bots, the mean Gini coefficient fell from 0.6573 to 0.0215."],
    accent: "from-indigo-500 to-blue-500",
    borderAccent: "hover:border-indigo-500/35",
    badgeColor: "text-indigo-300 bg-indigo-500/15 border-indigo-500/30",
  },
  {
    title: "FeedbackRAG",
    subtitle: "Adaptive Retrieval and Evidence Verification",
    description: "A retrieval-augmented generation system that escalates difficult questions when available evidence is weak.",
    repo: "https://github.com/gnshx/Agentic-RAG-with-Multilevel-Feedback",
    tech: ["Python", "FastAPI", "Hybrid Retrieval", "Pytest"],
    highlights: ["Routing uses relevance, grounding and multi-hop completeness signals.", "The repository documents a live comparison on 100 HotpotQA questions and a separate simulated study.", "The documented verification run reports 96 passing tests."],
    accent: "from-cyan-500 to-teal-500",
    borderAccent: "hover:border-cyan-500/35",
    badgeColor: "text-cyan-300 bg-cyan-500/15 border-cyan-500/30",
  },
  {
    title: "Amazon Entity Resolution",
    subtitle: "Amazon ML Challenge 2026",
    description: "A business entity matching pipeline built for 8.47 million reference records.",
    repo: "https://github.com/gnshx/amazon-ml-2026",
    tech: ["Python", "PyTorch", "Sparse Matrices", "Entity Matching"],
    highlights: ["Multi-route blocking narrows candidate pairs before scoring.", "Mutual-best matching resolves one-to-one assignments.", "The repository reports leaderboard F₀.₅ rising from 0.310 in V1 to 0.745 in V2."],
    accent: "from-purple-500 to-violet-500",
    borderAccent: "hover:border-purple-500/35",
    badgeColor: "text-purple-300 bg-purple-500/15 border-purple-500/30",
  },
  {
    title: "RepoMedic",
    subtitle: "Test-Gated Software Repair",
    description: "A hackathon project that evaluates candidate patches in isolated containers before GitHub review.",
    repo: "https://github.com/gnshx/Nebius-x-NVIDIA-Global-AI-Hackathon",
    tech: ["Python", "Docker", "Pytest", "GitHub"],
    highlights: ["The regression gate requires passing checks before handoff.", "The documented target repair case passed 241 of 241 tests."],
    accent: "from-pink-500 to-rose-500",
    borderAccent: "hover:border-pink-500/35",
    badgeColor: "text-pink-300 bg-pink-500/15 border-pink-500/30",
  },
  {
    title: "Warrant",
    subtitle: "Approval Gateway for AI Agent Actions",
    description: "An action gateway that connects user approval to a proposed action and records signed receipts.",
    repo: "https://github.com/gnshx/Amazon-Developer-Hackathon",
    tech: ["TypeScript", "Node.js", "AWS Bedrock", "SQLite"],
    highlights: ["Idempotency prevents duplicate side effects, and compensation handles partial workflow failures.", "The demo scorecard reports 11 of 11 invariants satisfied with simulated providers."],
    accent: "from-indigo-500 to-blue-500",
    borderAccent: "hover:border-indigo-500/35",
    badgeColor: "text-indigo-300 bg-indigo-500/15 border-indigo-500/30",
  },
  {
    title: "CodePulse",
    subtitle: "Competitive Programming Analytics",
    description: "A dashboard that combines activity across coding platforms for progress tracking and practice planning.",
    repo: "https://github.com/gnshx/CodePulse",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Inngest"],
    highlights: ["Background jobs synchronize platform profiles with retries and concurrency controls.", "Persisted analytics keep external platform requests off the dashboard’s interactive path."],
    accent: "from-cyan-500 to-teal-500",
    borderAccent: "hover:border-cyan-500/35",
    badgeColor: "text-cyan-300 bg-cyan-500/15 border-cyan-500/30",
  },
];

export default function Project() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="section-heading">Selected Projects</h2>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          <FolderGit2 className="w-3.5 h-3.5" />
          Featured Engineering
        </span>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-6"
      >
        {projects.map((proj) => (
          <motion.div
            key={proj.title}
            variants={item}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className={`glass-card p-6 sm:p-8 relative overflow-hidden group ${proj.borderAccent}`}
          >
            {/* Soft Ambient Card Gradient */}
            <div className={`absolute top-0 right-0 w-80 h-80 bg-gradient-to-br ${proj.accent} opacity-0 group-hover:opacity-[0.04] blur-3xl transition-opacity duration-500 pointer-events-none`} />

            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <FolderGit2 className="w-6 h-6 text-indigo-400" />
                    <h3 className="text-white font-extrabold text-2xl group-hover:text-indigo-300 transition-colors">
                      <a href={proj.repo} className="hover:underline underline-offset-4">{proj.title}</a>
                    </h3>
                  </div>
                  <p className="text-indigo-300 text-sm sm:text-base font-semibold">{proj.subtitle}</p>
                </div>

                <span className={`inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-md border w-fit font-bold ${proj.badgeColor}`}>
                  <Layers className="w-3.5 h-3.5" />
                  Engineering Project
                </span>
              </div>

              <p className="text-slate-100 text-base sm:text-lg leading-relaxed mb-5">
                {proj.description}
              </p>

              <div className="mb-5 p-5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <p className="text-slate-200 text-sm font-bold uppercase tracking-wider mb-3">
                  Key Features & Architecture
                </p>
                <ul className="space-y-3">
                  {proj.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-slate-100 text-sm sm:text-base leading-relaxed font-medium">
                      <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-1" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {proj.tech.map((t) => (
                  <span key={t} className="tech-badge text-xs px-2.5 py-1">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
