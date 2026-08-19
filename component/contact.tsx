"use client";

import { motion } from "framer-motion";

const links = [
  {
    label: "Email",
    href: "mailto:devisaiganeshn@gmail.com",
    display: "devisaiganeshn@gmail.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 4L12 13L2 4" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/gnshx",
    display: "gnshx",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/devi-sai-ganesh-nukala-186a45365/",
    display: "Devi Sai Ganesh Nukala",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <div>
      <h2 className="section-heading">Contact</h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card p-8 mt-8"
      >
        <p className="text-slate-300 text-sm mb-6 leading-relaxed">
          Feel free to reach out — I&apos;m always open to discussing new
          projects, creative ideas, or opportunities to be part of something
          great.
        </p>

        <div className="space-y-3">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.label !== "Email" ? "_blank" : undefined}
              rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ x: 4 }}
              className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all duration-200 group"
            >
              <span className="text-slate-400 group-hover:text-accent-indigo transition-colors">
                {link.icon}
              </span>
              <div>
                <p className="text-white text-sm font-medium">{link.label}</p>
                <p className="text-slate-400 text-xs">{link.display}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>

      <div className="mt-12 pt-8 border-t border-white/5 text-center">
        <p className="text-slate-500 text-xs">
          Built with Next.js, Tailwind CSS & Framer Motion
        </p>
      </div>
    </div>
  );
}
