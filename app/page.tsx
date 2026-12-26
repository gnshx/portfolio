import { ArrowUpRight, Layers, Network, Terminal } from "lucide-react";
import Navbar, { CopyEmail } from "@/component/navbar";
import {
  projects,
  educationData,
  achievements,
  skillCategories,
} from "@/component/content";

const email = "devisaiganeshn@gmail.com";
const highlights = [
  {
    icon: Terminal,
    label: "Institution",
    value: "IIT Bhilai ’27",
    href: "#education",
  },
  {
    icon: Layers,
    label: "Distributed systems",
    value: "MiniDynamo",
    href: "#minidynamo",
  },
  {
    icon: Network,
    label: "ML infrastructure",
    value: "InferenceForge",
    href: "#inferenceforge",
  },
];

export default function Home() {
  return (
    <div id="top">
      <Navbar />
      <main className="wrap">
        <div className="hero">
          <div className="intro">
            <p className="status">
              Available for software engineering opportunities
            </p>
            <h1>NDS Ganesh</h1>
            <p className="lead">
              Computer Science undergraduate at{" "}
              <a href="#education">IIT Bhilai</a> building distributed storage
              systems, inference servers and AI tools.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                View Projects <ArrowUpRight />
              </a>
              <a className="outline" href="#contact">
                Get in Touch
              </a>
            </div>
          </div>
          <div className="globe" aria-hidden="true">
            <div className="orbit">
              <i />
              <i />
            </div>
          </div>
        </div>
        <div className="strip">
          {highlights.map(({ icon: Icon, label, value, href }) => (
            <a href={href} key={label}>
              <Icon />
              <span>
                <small>{label}</small>
                {value}
              </span>
            </a>
          ))}
        </div>
        <section id="projects">
          <h2>Selected projects</h2>
          <div className="projects">
            {projects.map((p, i) => (
              <article
                key={p.title}
                id={p.title.toLowerCase().replaceAll(" ", "-")}
              >
                <div className="eyebrow">
                  {String(i + 1).padStart(2, "0")} / {p.subtitle}
                </div>
                <h3>
                  <a href={p.repo}>
                    {p.title} <ArrowUpRight />
                  </a>
                </h3>
                <p>{p.description}</p>
                <ul>
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="tags">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="links">
                  <a href={p.repo}>
                    Repository <ArrowUpRight />
                  </a>
                  {p.evidence && (
                    <a href={p.repo + "/tree/main/" + p.evidence}>
                      {p.linkText} <ArrowUpRight />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="split">
          <h2>About me</h2>
          <div>
            <p>
              I’m Nukala Devi Sai Ganesh, a Computer Science student at IIT
              Bhilai graduating in 2027. I work primarily in Go, Python and
              TypeScript.
            </p>
            <p>
              I like testing what happens when a system is under pressure. For
              MiniDynamo, I stopped the leader after a write and checked what
              the next leader could read. For InferenceForge, I measured how
              long short prompts waited behind longer generations.
            </p>
            <p>
              Outside systems work, I enjoy competitive programming. I built{" "}
              <a href="#codepulse">CodePulse</a> to understand where my practice
              time goes.
            </p>
          </div>
        </section>
        <section id="education" className="split">
          <h2>Education</h2>
          <div>
            {educationData.map((e) => (
              <div key={e.institution} className="entry">
                <small>{e.period}</small>
                <h3>{e.institution}</h3>
                <p>{e.degree}</p>
                {e.details.map((d) => (
                  <p key={d}>{d}</p>
                ))}
                {e.courses && (
                  <details>
                    <summary>Relevant coursework</summary>
                    <p>{e.courses.join(" · ")}</p>
                  </details>
                )}
              </div>
            ))}
            <details>
              <summary>Academic achievements</summary>
              {achievements.map((a) => (
                <p key={a.exam}>
                  {a.exam} · {a.rank}
                </p>
              ))}
            </details>
          </div>
        </section>
        <section id="experience" className="split">
          <h2>Experience</h2>
          <div>
            <small>Jun 2026 – Aug 2026</small>
            <h3>Software Engineering / QA Intern</h3>
            <strong>Dass Scientific Research Labs</strong>
            <p>
              I tested applications against functional requirements, reproduced
              reported defects and worked with developers to isolate the causes
              of unexpected behavior.
            </p>
          </div>
        </section>
        <section id="skills" className="split">
          <h2>Skills</h2>
          <div>
            {skillCategories.map((c) => (
              <div className="entry" key={c.title}>
                <strong>{c.title}</strong>
                <p>{c.skills.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="contact">
          <h2>Get in touch</h2>
          <div className="links">
            <a href={"mailto:" + email}>{email}</a>
            <CopyEmail email={email} />
            <a href="https://github.com/gnshx">
              GitHub <ArrowUpRight />
            </a>
            <a href="https://www.linkedin.com/in/devi-sai-ganesh-nukala-186a45365/">
              LinkedIn <ArrowUpRight />
            </a>
          </div>
        </section>
        <footer>
          © NDS Ganesh <a href="#top">Back to top ↑</a>
        </footer>
      </main>
    </div>
  );
}
