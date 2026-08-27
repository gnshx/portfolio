"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, Calendar } from "lucide-react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

const educationData = [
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

const achievements = [
  { exam: "JEE Advanced", rank: "All India Rank ~5,426", badge: "AIR ~5,426" },
  { exam: "JEE Main", rank: "All India Rank ~5,606 · 99.54 percentile", badge: "99.54 %ile" },
  { exam: "TS/AP EAMCET", rank: "Rank ~600", badge: "Top 600" },
];

export default function Education() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="section-heading">Education</h2>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
          <GraduationCap className="w-3.5 h-3.5" />
          Academic Journey
        </span>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-6"
      >
        {educationData.map((edu) => (
          <motion.div
            key={edu.institution}
            variants={item}
            className="glass-card p-6 sm:p-7 relative overflow-hidden group hover:border-indigo-500/30"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500" />
            <div className="pl-3 sm:pl-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                <h3 className="text-white font-extrabold text-xl group-hover:text-indigo-300 transition-colors">
                  {edu.institution}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-100 font-mono bg-white/[0.06] px-3 py-1 rounded-md border border-white/[0.1] w-fit">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  {edu.period}
                </span>
              </div>

              <p className="text-indigo-300 text-base font-bold mb-2">
                {edu.degree}
              </p>

              {edu.details.map((d) => (
                <p key={d} className="text-slate-100 text-base font-semibold">
                  {d}
                </p>
              ))}

              {edu.courses && (
                <div className="mt-5 pt-4 border-t border-white/[0.08]">
                  <p className="text-white text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-indigo-400" />
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.courses.map((c) => (
                      <span key={c} className="tech-badge text-xs px-2.5 py-1">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* ACHIEVEMENTS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-10"
      >
        <div className="flex items-center gap-2.5 mb-4">
          <Award className="w-5 h-5 text-indigo-400" />
          <h3 className="text-white font-bold text-lg">
            Academic Achievements
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {achievements.map((a) => (
            <motion.div
              key={a.exam}
              whileHover={{ y: -2 }}
              className="p-5 rounded-xl bg-[#0d1020]/90 border border-white/[0.1] hover:border-indigo-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-mono text-slate-300 font-semibold">{a.exam}</span>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                    {a.badge}
                  </span>
                </div>
                <p className="text-white text-base sm:text-lg font-bold">{a.rank}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
