"use client";

import { motion } from "framer-motion";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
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
  { exam: "JEE Advanced", rank: "All India Rank ~5,426" },
  { exam: "JEE Main", rank: "All India Rank ~5,606 · 99.54 percentile" },
  { exam: "TS/AP EAMCET", rank: "Rank ~600" },
];

export default function Education() {
  return (
    <div>
      <h2 className="section-heading">Education</h2>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-8 space-y-6"
      >
        {educationData.map((edu) => (
          <motion.div
            key={edu.institution}
            variants={item}
            className="glass-card p-6 relative overflow-hidden"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent-indigo to-accent-cyan" />
            <div className="pl-4">
              <h3 className="text-white font-semibold text-lg">{edu.institution}</h3>
              <p className="text-accent-indigo text-sm font-medium mt-1">{edu.degree}</p>
              <p className="text-slate-400 text-sm mt-1">{edu.period}</p>
              {edu.details.map((d) => (
                <p key={d} className="text-slate-300 text-sm mt-2">{d}</p>
              ))}
              {edu.courses && (
                <div className="mt-4">
                  <p className="text-slate-200 text-sm font-medium mb-2">
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.courses.map((c) => (
                      <span key={c} className="tech-badge">{c}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8"
      >
        <h3 className="text-white font-semibold text-base mb-4">
          Academic Achievements
        </h3>
        <div className="grid gap-3">
          {achievements.map((a) => (
            <div
              key={a.exam}
              className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]"
            >
              <span className="text-white text-sm font-medium">{a.exam}</span>
              <span className="text-white text-sm">{a.rank}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
