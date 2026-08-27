"use client";

import { motion } from "framer-motion";
import { User, Cpu, Code2, Target } from "lucide-react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function About() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="section-heading">About Me</h2>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          <User className="w-3.5 h-3.5" />
          Background & Focus
        </span>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="glass-card p-6 sm:p-8 space-y-6 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-3xl pointer-events-none rounded-full" />

        <motion.p variants={item} className="text-slate-200 leading-relaxed text-base sm:text-lg">
          Hi, I&apos;m{" "}
          <span className="text-white font-semibold">Nukala Devi Sai Ganesh</span>,
          a Computer Science undergraduate at{" "}
          <span className="text-indigo-300 font-semibold underline decoration-indigo-500/30 underline-offset-4">IIT Bhilai</span> with a
          strong interest in software engineering, backend systems, and AI-driven
          applications.
        </motion.p>

        <motion.p variants={item} className="text-slate-300 leading-relaxed text-base sm:text-lg">
          I enjoy building practical, scalable software — from competitive programming
          analytics platforms and production-ready APIs to information retrieval systems
          and AI-powered tools. I&apos;m particularly interested in understanding how
          systems work under the hood and turning complex problems into reliable,
          maintainable solutions.
        </motion.p>

        <motion.div variants={item} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-3">
          <Cpu className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
          <p className="text-slate-300 leading-relaxed text-base">
            My technical interests include full-stack development, backend engineering,
            databases, distributed systems, and AI/information retrieval. I primarily work
            with TypeScript, JavaScript, Python, C++, Next.js, Node.js, PostgreSQL,
            MongoDB, and Redis.
          </p>
        </motion.div>

        <motion.p variants={item} className="text-slate-300 leading-relaxed text-base sm:text-lg">
          Outside of development, I enjoy problem solving and competitive programming,
          and I have a strong academic background demonstrated through my performance in
          JEE Advanced, JEE Main, and TS/AP EAMCET.
        </motion.p>

        <motion.div variants={item} className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/15 flex items-start gap-3">
          <Target className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <p className="text-slate-200 leading-relaxed text-base font-medium">
            I&apos;m currently looking for opportunities where I can learn from experienced
            engineers, work on challenging problems, and build software that makes a real
            impact.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
