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

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function Home() {
  return (
    <>
      <VantaGlobe />

      <div className="relative z-10">
        <Navbar />

        <main className="mx-auto max-w-5xl px-6 md:px-10 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-24"
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6">
              <span className="glow-text">NDS Ganesh</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 max-w-3xl leading-relaxed">
              CS undergraduate at{" "}
              <span className="text-accent-indigo font-medium">IIT Bhilai</span>{" "}
              building scalable software, backend systems, and AI-driven applications.
            </p>
          </motion.div>

          <motion.section
            id="about"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="mb-24"
          >
            <About />
          </motion.section>

          <motion.section
            id="education"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="mb-24"
          >
            <Education />
          </motion.section>

          <motion.section
            id="experience"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="mb-24"
          >
            <Experience />
          </motion.section>

          <motion.section
            id="skills"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="mb-24"
          >
            <Skill />
          </motion.section>

          <motion.section
            id="projects"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="mb-24"
          >
            <Project />
          </motion.section>

          <motion.section
            id="contact"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <Contact />
          </motion.section>
        </main>
      </div>
    </>
  );
}
