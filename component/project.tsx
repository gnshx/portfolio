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
    title: "CodePulse",
    subtitle: "Competitive Programming Intelligence Platform",
    description:
      "Aggregates coding activity from multiple platforms and transforms raw submissions into meaningful analytics, topic-mastery insights, personalized recommendations, and AI-powered coaching.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Inngest"],
    highlights: [
      "Event-driven synchronization pipeline using Inngest with async background jobs, retries, and controlled concurrency",
      "PostgreSQL as primary source of truth with Prisma for type-safe database access",
      "Redis read-through caching and persisted read models for efficient analytics",
    ],
    accent: "from-indigo-500 to-blue-500",
    borderAccent: "hover:border-indigo-500/35",
    badgeColor: "text-indigo-300 bg-indigo-500/15 border-indigo-500/30",
  },
  {
    title: "Table Retrieval System",
    subtitle: "Hybrid Database Schema Retrieval for Text-to-SQL",
    description:
      "A retrieval system designed to identify and rank the most relevant database tables from natural-language queries for Text-to-SQL systems.",
    tech: ["Python", "BM25", "Sentence Transformers", "NetworkX", "Pytest"],
    highlights: [
      "Hybrid retrieval pipeline combining BM25 lexical retrieval and dense semantic embeddings",
      "Reciprocal Rank Fusion (RRF) to combine multiple retrieval signals",
      "Achieved 86.7% precision, 84.3% recall, 84.0% F1, and 0.850 MRR",
    ],
    accent: "from-cyan-500 to-teal-500",
    borderAccent: "hover:border-cyan-500/35",
    badgeColor: "text-cyan-300 bg-cyan-500/15 border-cyan-500/30",
  },
  {
    title: "Subscription Tracker API",
    subtitle: "Production-Ready Subscription Management Backend",
    description:
      "A REST API for managing recurring subscriptions with secure authentication, user-scoped authorization, automated renewal reminders, and API protection.",
    tech: ["Node.js", "Express.js", "MongoDB", "JWT", "Upstash", "Nodemailer", "Arcjet"],
    highlights: [
      "Secure authentication using JWT and bcrypt password hashing",
      "Automated renewal reminders at 7, 5, 2, and 1 days before renewal",
      "Upstash Workflows for asynchronous scheduling and background processing",
    ],
    accent: "from-purple-500 to-violet-500",
    borderAccent: "hover:border-purple-500/35",
    badgeColor: "text-purple-300 bg-purple-500/15 border-purple-500/30",
  },
  {
    title: "AI-Powered ATS Resume Evaluator",
    subtitle: "AI Resume Analysis Platform",
    description:
      "An AI-powered platform that evaluates resumes against job descriptions and provides ATS compatibility scores, skill-gap analysis, and actionable improvement suggestions.",
    tech: ["React", "TypeScript", "Puter.js", "Zustand", "PDF.js", "Tailwind CSS"],
    highlights: [
      "Resume-to-job-description comparison and AI-powered evaluation workflows",
      "Drag-and-drop PDF upload with PDF.js processing pipeline",
      "ATS compatibility scoring, skill-gap analysis, and personalized feedback",
    ],
    accent: "from-pink-500 to-rose-500",
    borderAccent: "hover:border-pink-500/35",
    badgeColor: "text-pink-300 bg-pink-500/15 border-pink-500/30",
  },
];

export default function Project() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="section-heading">Projects</h2>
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
                      {proj.title}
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
