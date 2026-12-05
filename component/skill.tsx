"use client";

import { motion } from "framer-motion";
import { Code, Layout, Server, Database, Sparkles, Wrench } from "lucide-react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

const skillCategories = [
  {
    title: "Languages",
    icon: Code,
    skills: ["C++", "Python", "JavaScript", "TypeScript", "SQL", "Go"],
    accent: "text-indigo-400",
    barColor: "from-indigo-500 to-blue-500",
  },
  {
    title: "Frontend Development",
    icon: Layout,
    skills: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
    accent: "text-cyan-400",
    barColor: "from-cyan-500 to-teal-500",
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "WebSockets", "Idempotency"],
    accent: "text-purple-400",
    barColor: "from-purple-500 to-violet-500",
  },
  {
    title: "Databases & Data Layer",
    icon: Database,
    skills: ["PostgreSQL", "Redis", "Prisma", "Transactions", "Database Constraints"],
    accent: "text-pink-400",
    barColor: "from-pink-500 to-rose-500",
  },
  {
    title: "AI & Information Retrieval",
    icon: Sparkles,
    skills: ["Hybrid Retrieval", "RAG", "Entity Resolution", "PyTorch", "Model Evaluation"],
    accent: "text-amber-400",
    barColor: "from-amber-500 to-orange-500",
  },
  {
    title: "Systems & Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "Docker", "Linux", "Postman", "Vercel", "Render", "Upstash", "Inngest"],
    accent: "text-emerald-400",
    barColor: "from-emerald-500 to-green-500",
  },
];

export default function Skill() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="section-heading">Skills</h2>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          <Code className="w-3.5 h-3.5" />
          Technical Stack
        </span>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4.5"
      >
        {skillCategories.map((cat) => {
          const IconComponent = cat.icon;
          return (
            <motion.div
              key={cat.title}
              variants={item}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="glass-card p-6 group relative overflow-hidden"
            >
              <div className={`h-1 w-full bg-gradient-to-r ${cat.barColor} absolute top-0 left-0 opacity-60 group-hover:opacity-100 transition-opacity`} />
              
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2.5 rounded-lg bg-white/[0.06] border border-white/[0.1] ${cat.accent}`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="text-white font-extrabold text-base tracking-tight">{cat.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <span key={s} className="tech-badge text-xs px-2.5 py-1">
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
