"use client";

import { motion } from "framer-motion";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

const skillCategories = [
  {
    title: "Languages",
    skills: ["C++", "Python", "JavaScript", "TypeScript", "SQL", "C"],
    color: "from-accent-indigo to-blue-500",
  },
  {
    title: "Frontend Development",
    skills: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
    color: "from-accent-cyan to-teal-500",
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "Authentication", "Authorization"],
    color: "from-accent-violet to-purple-500",
  },
  {
    title: "Databases & Data Layer",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Mongoose"],
    color: "from-accent-pink to-rose-500",
  },
  {
    title: "AI & Information Retrieval",
    skills: ["BM25", "Dense Retrieval", "Sentence Transformers", "RAG", "Embeddings", "Semantic Search"],
    color: "from-amber-500 to-orange-500",
  },
  {
    title: "Systems & Tools",
    skills: ["Git", "GitHub", "Docker", "Linux", "Postman", "Vercel", "Render", "Upstash", "Inngest"],
    color: "from-emerald-500 to-green-500",
  },
];

export default function Skill() {
  return (
    <div>
      <h2 className="section-heading">Skills</h2>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8"
      >
        {skillCategories.map((cat) => (
          <motion.div
            key={cat.title}
            variants={item}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="glass-card p-6 group cursor-default"
          >
            <div className={`w-8 h-1 rounded-full bg-gradient-to-r ${cat.color} mb-4 opacity-60 group-hover:opacity-100 transition-opacity`} />
            <h3 className="text-white font-semibold text-sm mb-3">{cat.title}</h3>
            <div className="flex flex-wrap gap-1.5">
              {cat.skills.map((s) => (
                <span key={s} className="tech-badge text-xs">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
