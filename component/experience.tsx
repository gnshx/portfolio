"use client";

import { motion } from "framer-motion";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Experience() {
  return (
    <div>
      <h2 className="section-heading">Experience</h2>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="glass-card p-8 mt-8 relative overflow-hidden"
      >
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent-violet to-accent-pink" />

        <div className="pl-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
            <div>
              <h3 className="text-white font-semibold text-lg">
                Software Engineering / QA Intern
              </h3>
              <p className="text-accent-violet text-sm font-medium">
                Dass Scientific Research Labs
              </p>
            </div>
            <span className="text-slate-400 text-sm whitespace-nowrap">
              Jun 2026 – Aug 2026
            </span>
          </div>

          <p className="text-slate-300 leading-relaxed text-sm mb-6">
            During my internship at Dass Scientific Research Labs, I worked on
            software testing and quality assurance across multiple applications,
            focusing on identifying defects, validating functionality, and
            improving application reliability.
          </p>

          <div>
            <p className="text-slate-200 text-sm font-medium mb-3">
              What I worked on
            </p>
            <ul className="space-y-3">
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
                  className="flex gap-3 text-slate-300 text-sm leading-relaxed"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-violet shrink-0" />
                  {text}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
