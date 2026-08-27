"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, ExternalLink, Send } from "lucide-react";

const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const links = [
  {
    label: "Email",
    href: "mailto:devisaiganeshn@gmail.com",
    display: "devisaiganeshn@gmail.com",
    isEmail: true,
    icon: Mail,
  },
  {
    label: "GitHub",
    href: "https://github.com/gnshx",
    display: "gnshx",
    isEmail: false,
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/devi-sai-ganesh-nukala-186a45365/",
    display: "Devi Sai Ganesh Nukala",
    isEmail: false,
    icon: LinkedinIcon,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText("devisaiganeshn@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="section-heading">Contact</h2>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
          <Send className="w-3.5 h-3.5" />
          Get In Touch
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="glass-card p-6 sm:p-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/5 blur-3xl pointer-events-none rounded-full" />

        <p className="text-slate-300 text-base leading-relaxed mb-8 max-w-2xl">
          Feel free to reach out — I&apos;m always open to discussing new
          projects, creative ideas, or opportunities to be part of something
          great.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {links.map((link, i) => {
            const IconComponent = link.icon;
            return (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -3 }}
                className="group relative"
              >
                <a
                  href={link.href}
                  target={!link.isEmail ? "_blank" : undefined}
                  rel={!link.isEmail ? "noopener noreferrer" : undefined}
                  className="flex flex-col justify-between p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] hover:border-indigo-500/30 transition-all duration-200 h-full"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 group-hover:scale-105 transition-transform">
                        <IconComponent className="w-4 h-4" />
                      </div>

                      {link.isEmail ? (
                        <button
                          onClick={handleCopyEmail}
                          title="Copy Email"
                          className="p-1.5 rounded-md bg-white/[0.04] hover:bg-indigo-500/20 text-slate-400 hover:text-indigo-300 transition-colors"
                        >
                          {copied ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      ) : (
                        <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                      )}
                    </div>

                    <p className="text-white text-sm font-bold tracking-tight mb-0.5">
                      {link.label}
                    </p>
                    <p className="text-slate-400 text-xs truncate font-mono">
                      {link.display}
                    </p>
                  </div>

                  {link.isEmail && copied && (
                    <span className="text-[10px] text-emerald-400 font-mono mt-2 flex items-center gap-1">
                      <Check className="w-3 h-3" /> Copied to clipboard!
                    </span>
                  )}
                </a>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      <div className="mt-16 pt-8 border-t border-white/5 text-center">
        <p className="text-slate-500 text-xs font-mono">
          Built with Next.js, Tailwind CSS & Framer Motion
        </p>
      </div>
    </div>
  );
}
