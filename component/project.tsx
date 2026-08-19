"use client";

import { motion } from "framer-motion";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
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
    accent: "from-accent-indigo to-blue-500",
    borderAccent: "hover:border-accent-indigo/30",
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
    accent: "from-accent-cyan to-teal-500",
    borderAccent: "hover:border-accent-cyan/30",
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
    accent: "from-accent-violet to-purple-500",
    borderAccent: "hover:border-accent-violet/30",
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
    accent: "from-accent-pink to-rose-500",
    borderAccent: "hover:border-accent-pink/30",
  },
];

export default function Project() {
  return (
    <div>
      <h2 className="section-heading">Projects</h2>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-6 mt-8"
      >
        {projects.map((proj) => (
          <motion.div
            key={proj.title}
            variants={item}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className={`glass-card p-8 relative overflow-hidden group ${proj.borderAccent}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${proj.accent} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />

            <div className="relative">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-white font-semibold text-lg">{proj.title}</h3>
                  <p className="text-slate-400 text-sm">{proj.subtitle}</p>
                </div>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-5">
                {proj.description}
              </p>

              <div className="mb-5">
                <p className="text-slate-200 text-sm font-medium mb-2">Key Features</p>
                <ul className="space-y-2">
                  {proj.highlights.map((h, i) => (
                    <li key={i} className="flex gap-3 text-slate-300 text-sm leading-relaxed">
                      <span className={`mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${proj.accent} shrink-0`} />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {proj.tech.map((t) => (
                  <span key={t} className="tech-badge text-xs">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
