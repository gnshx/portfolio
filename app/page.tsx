"use client";

import { motion } from "framer-motion";
import VantaGlobe from "@/component/vanta-globe";
import Navbar from "@/component/navbar";
import About from "@/component/about";
import Education from "@/component/education";
import Experience from "@/component/experience";
import Skill from "@/component/skill";
import Project from "@/component/project";
import Contact from "@/component/contact";
import { Code2, Sparkles, Terminal, Award } from "lucide-react";

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Home() {
  return (
    <>
      <VantaGlobe />

      <div className="relative z-10 min-h-screen">
        <Navbar />

        <main className="mx-auto max-w-5xl px-5 sm:px-8 pt-32 sm:pt-40 pb-24 space-y-24 sm:space-y-32">
          {/* HERO SECTION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Ambient Hero Glow */}
            <div className="absolute -top-20 left-1/4 w-96 h-96 bg-indigo-500/10 blur-[120px] pointer-events-none rounded-full" />
            <div className="absolute -top-10 right-1/4 w-80 h-80 bg-cyan-500/10 blur-[100px] pointer-events-none rounded-full" />

            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-6 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Software Engineering Opportunities</span>
            </motion.div>

            <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight mb-6 leading-[1.08]">
              <span className="gradient-title">NDS Ganesh</span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-slate-300 max-w-3xl leading-relaxed font-normal mb-8">
              Computer Science undergraduate at{" "}
              <span className="text-indigo-400 font-semibold underline decoration-indigo-500/40 underline-offset-4">
                IIT Bhilai
              </span>{" "}
              building concurrent backend systems, retrieval pipelines, and test-verified AI tools.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-14">
              <a href="#projects" className="btn-primary">
                <Code2 className="w-4 h-4" />
                View Projects
              </a>
              <a href="#contact" className="btn-secondary">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                Get in Touch
              </a>
            </div>

            {/* Quick Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 border-t border-white/5">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center gap-3.5">
                <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Terminal className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Institution</p>
                  <p className="text-sm text-white font-semibold">IIT Bhilai &apos;27</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center gap-3.5">
                <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Systems</p>
                  <p className="text-sm text-white font-semibold">FairLab scheduling</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center gap-3.5">
                <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Applied AI</p>
                  <p className="text-sm text-white font-semibold">FeedbackRAG retrieval</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ABOUT SECTION */}
          <motion.section
            id="about"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <About />
          </motion.section>

          {/* EDUCATION SECTION */}
          <motion.section
            id="education"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <Education />
          </motion.section>

          {/* EXPERIENCE SECTION */}
          <motion.section
            id="experience"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <Experience />
          </motion.section>

          {/* SKILLS SECTION */}
          <motion.section
            id="skills"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <Skill />
          </motion.section>

          {/* PROJECTS SECTION */}
          <motion.section
            id="projects"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <Project />
          </motion.section>

          {/* CONTACT SECTION */}
          <motion.section
            id="contact"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <Contact />
          </motion.section>
        </main>
      </div>
    </>
  );
}
