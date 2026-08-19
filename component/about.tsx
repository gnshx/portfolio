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

export default function About() {
  return (
    <div>
      <h2 className="section-heading">About Me</h2>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="glass-card p-10 mt-8 space-y-6"
      >
        <motion.p variants={item} className="text-slate-100 leading-relaxed text-2xl md:text-3xl">
          Hi, I&apos;m{" "}
          <span className="text-white font-semibold">Nukala Devi Sai Ganesh</span>,
          a Computer Science undergraduate at{" "}
          <span className="text-accent-indigo font-semibold">IIT Bhilai</span> with a
          strong interest in software engineering, backend systems, and AI-driven
          applications.
        </motion.p>

        <motion.p variants={item} className="text-slate-200 leading-relaxed text-2xl md:text-3xl">
          I enjoy building practical, scalable software — from competitive programming
          analytics platforms and production-ready APIs to information retrieval systems
          and AI-powered tools. I&apos;m particularly interested in understanding how
          systems work under the hood and turning complex problems into reliable,
          maintainable solutions.
        </motion.p>

        <motion.p variants={item} className="text-slate-200 leading-relaxed text-2xl md:text-3xl">
          My technical interests include full-stack development, backend engineering,
          databases, distributed systems, and AI/information retrieval. I primarily work
          with TypeScript, JavaScript, Python, C++, Next.js, Node.js, PostgreSQL,
          MongoDB, and Redis.
        </motion.p>

        <motion.p variants={item} className="text-slate-200 leading-relaxed text-2xl md:text-3xl">
          Outside of development, I enjoy problem solving and competitive programming,
          and I have a strong academic background demonstrated through my performance in
          JEE Advanced, JEE Main, and TS/AP EAMCET.
        </motion.p>

        <motion.p variants={item} className="text-slate-200 leading-relaxed text-2xl md:text-3xl">
          I&apos;m currently looking for opportunities where I can learn from experienced
          engineers, work on challenging problems, and build software that makes a real
          impact.
        </motion.p>
      </motion.div>
    </div>
  );
}
