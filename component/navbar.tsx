"use client";
import { useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight, Copy, Check } from "lucide-react";

function toggleTheme() {
  const root = document.documentElement;
  const next = getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* Session-only when storage is disabled. */
  }
}
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <strong>NG</strong>NDS Ganesh
        </a>
        <nav id="navigation" className={open ? "open" : ""}>
          {[
            "Projects",
            "About",
            "Education",
            "Experience",
            "Skills",
            "Contact",
          ].map((s) => (
            <a
              key={s}
              href={"#" + s.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {s}
            </a>
          ))}
        </nav>
        <div className="controls">
          <button
            onClick={toggleTheme}
            aria-label="Switch color theme"
            title="Switch color theme"
          >
            <Sun className="sun" />
            <Moon className="moon" />
          </button>
          <a href="#contact" className="outline">
            Get in Touch <ArrowUpRight />
          </a>
          <button
            className="menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState("Copy email");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("Copied");
    } catch {
      setState("Select the email to copy it");
    }
    setTimeout(() => setState("Copy email"), 2400);
  }
  return (
    <button onClick={copy} aria-live="polite">
      {state === "Copied" ? <Check /> : <Copy />}
      {state}
    </button>
  );
}
