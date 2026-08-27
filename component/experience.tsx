"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, Building2 } from "lucide-react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export default function Experience() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="section-heading">Experience</h2>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
          <Briefcase className="w-3.5 h-3.5" />
          Industry Internship
        </span>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="glass-card p-6 sm:p-8 relative overflow-hidden group hover:border-purple-500/30"
      >
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-indigo-500" />

        <div className="pl-3 sm:pl-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 pb-6 border-b border-white/[0.08]">
            <div>
              <h3 className="text-white font-extrabold text-2xl group-hover:text-purple-300 transition-colors">
                Software Engineering / QA Intern
              </h3>
              <div className="flex items-center gap-2 mt-2 text-purple-400 font-bold text-base">
                <Building2 className="w-5 h-5 text-purple-400" />
                <span>Dass Scientific Research Labs</span>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs text-slate-100 font-bold font-mono bg-white/[0.08] px-3.5 py-2 rounded-lg border border-white/[0.12] w-fit shrink-0">
              <Calendar className="w-4 h-4 text-purple-400" />
              Jun 2026 – Aug 2026
            </span>
          </div>

          <p className="text-slate-100 leading-relaxed text-base sm:text-lg mb-6">
            During my internship at Dass Scientific Research Labs, I worked on
            software testing and quality assurance across multiple applications,
            focusing on identifying defects, validating functionality, and
            improving application reliability.
          </p>

          <div>
            <p className="text-white text-xs font-bold uppercase tracking-wider mb-4 text-slate-300">
              Key Contributions & Work
            </p>
            <ul className="space-y-4">
              {[
                "Tested multiple software applications across different development workflows to identify functional issues and potential defects.",
                "Analyzed application behavior and reproduced reported issues to help the development team diagnose and resolve problems.",
                "Performed structured testing to validate application functionality against expected behavior and requirements.",
                "Collaborated with developers during the debugging and testing process to improve software reliability and overall application quality.",
                "Gained practical experience with software development workflows, debugging, defect identification, and quality assurance practices.",
              ].map((text, i) => (
                <motion.li
                  key={i}
                  variants={item}
                  className="flex items-start gap-3.5 text-slate-100 text-base sm:text-lg leading-relaxed font-medium"
                >
                  <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0 mt-1" />
                  <span>{text}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
