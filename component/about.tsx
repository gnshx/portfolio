"use client";

import { motion } from "framer-motion";
import { User, Cpu, Code2, Target } from "lucide-react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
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

        <motion.p variants={item} className="text-slate-100 leading-relaxed text-lg sm:text-xl">
          Hi, I&apos;m{" "}
          <span className="text-white font-bold">Nukala Devi Sai Ganesh</span>,
          a Computer Science undergraduate at{" "}
          <span className="text-indigo-300 font-bold underline decoration-indigo-500/40 underline-offset-4">IIT Bhilai</span> with a
          strong interest in software engineering, backend systems, and AI-driven
          applications.
        </motion.p>

        <motion.p variants={item} className="text-slate-100 leading-relaxed text-lg sm:text-xl">
          I enjoy building practical, scalable software — from competitive programming
          analytics platforms and production-ready APIs to information retrieval systems
          and AI-powered tools. I&apos;m particularly interested in understanding how
          systems work under the hood and turning complex problems into reliable,
          maintainable solutions.
        </motion.p>

        <motion.div variants={item} className="p-5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-start gap-4">
          <Cpu className="w-6 h-6 text-indigo-400 shrink-0 mt-0.5" />
          <p className="text-slate-100 leading-relaxed text-lg">
            My technical interests include full-stack development, backend engineering,
            databases, distributed systems, and AI/information retrieval. I primarily work
            with TypeScript, JavaScript, Python, C++, Next.js, Node.js, PostgreSQL,
            MongoDB, and Redis.
          </p>
        </motion.div>

        <motion.p variants={item} className="text-slate-100 leading-relaxed text-lg sm:text-xl">
          Outside of development, I enjoy problem solving and competitive programming,
          and I have a strong academic background demonstrated through my performance in
          JEE Advanced, JEE Main, and TS/AP EAMCET.
        </motion.p>

        <motion.div variants={item} className="p-5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-start gap-4">
          <Target className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5" />
          <p className="text-white leading-relaxed text-lg font-semibold">
            I&apos;m currently looking for opportunities where I can learn from experienced
            engineers, work on challenging problems, and build software that makes a real
            impact.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
