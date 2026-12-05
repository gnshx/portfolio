import Link from "next/link";
import { projects } from "@/content/projects";
import { Showcase } from "@/component/showcase";

export default function Home() {
  return (
    <main id="main" className="shell">
      <section className="hero" aria-labelledby="intro">
        <div>
          <p className="eyebrow intro-name"><span /> Nukala Devi Sai Ganesh <span className="intro-school"> / IIT Bhilai ’27</span></p>
          <h1 id="intro">Building reliable systems <em>and applied AI.</em></h1>
          <p className="hero-copy">Computer science at IIT Bhilai. I work on concurrent backend systems, retrieval pipelines, and software agents that can show their work.</p>
          <div className="actions">
            <a className="button primary" href="#work">Explore my work <span aria-hidden="true">↘</span></a>
            <a className="button" href="/resume/software-engineering.pdf" download>Download résumé <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="hero-panel">
          <p className="eyebrow"><span className="status-dot" /> Project evidence</p>
          <Link href="/projects/fairlab"><strong>84</strong><span>Workstations in FairLab’s lab layout</span><i aria-hidden="true">↗</i></Link>
          <Link href="/projects/entity-resolution"><strong>8.47M</strong><span>Reference entities in Amazon ML Challenge</span><i aria-hidden="true">↗</i></Link>
          <Link href="/projects/feedbackrag"><strong>96</strong><span>Passing tests in FeedbackRAG’s reported run</span><i aria-hidden="true">↗</i></Link>
        </div>
      </section>

      <section id="work" className="section">
        <div className="section-head">
          <div><p className="eyebrow">Portfolio</p><h2>Selected engineering work</h2></div>
          <Link className="button" href="/projects">Project archive <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="project-grid">{projects.map(project => <Showcase key={project.slug} project={project} />)}</div>
      </section>

      <section className="section split" id="experience">
        <div><p className="eyebrow">Experience</p><h2>Software quality in practice</h2></div>
        <article className="plain-card">
          <p className="eyebrow">Jun–Aug 2026</p>
          <h3>Software Engineering / QA Intern</h3>
          <p>Dass Scientific Research Labs</p>
          <ul>
            <li>Tested application workflows against functional requirements.</li>
            <li>Reproduced reported defects and documented observed behavior for diagnosis.</li>
            <li>Worked with developers during debugging and validation.</li>
          </ul>
        </article>
      </section>

      <section className="section split">
        <div><p className="eyebrow">Research</p><h2>Applied ML &amp; evaluation</h2></div>
        <div className="plain-card">
          <p>Adaptive retrieval, large-scale entity matching, and candidate ranking from mass spectra. The research notes link to experiment records and explain the scope of reported results.</p>
          <Link className="text-link" href="/research">Explore research and competitions ↗</Link>
        </div>
      </section>

      <section className="section split">
        <div><p className="eyebrow">Capabilities</p><h2>Engineering by example</h2></div>
        <div className="plain-card links-list">
          <Link href="/projects/fairlab">Concurrency and data integrity <span>FairLab ↗</span></Link>
          <Link href="/projects/feedbackrag">Retrieval and model evaluation <span>FeedbackRAG ↗</span></Link>
          <Link href="/projects/warrant">Approval, reliability and auditability <span>Warrant ↗</span></Link>
          <Link href="/projects/codepulse">Asynchronous full-stack systems <span>CodePulse ↗</span></Link>
        </div>
      </section>

      <section className="section split" id="writing">
        <div><p className="eyebrow">Writing</p><h2>Engineering notes</h2></div>
        <div className="plain-card"><p>Notes on reservation integrity, retrieval budgets, and the limits of test-verified repairs.</p><Link className="text-link" href="/writing">Read the notes ↗</Link></div>
      </section>

      <section id="about" className="section split">
        <div><p className="eyebrow">About</p><h2>IIT Bhilai</h2></div>
        <div className="plain-card"><h3>B.Tech. in Computer Science and Engineering</h3><p>2023–2027 · Expected May 2027</p><p>Coursework includes operating systems, databases, distributed algorithms and natural language processing.</p><p>JEE Advanced AIR approximately 5,426 · JEE Main 99.54 percentile</p></div>
      </section>

      <section id="contact" className="section split">
        <div><p className="eyebrow">Contact</p><h2>Get in touch</h2></div>
        <div className="actions">
          <a className="button primary" href="mailto:devisaiganeshn@gmail.com">Email ↗</a>
          <a className="button" href="https://github.com/gnshx">GitHub ↗</a>
          <a className="button" href="https://www.linkedin.com/in/devi-sai-ganesh-nukala-186a45365/">LinkedIn ↗</a>
          <Link className="button" href="/resume">Résumé ↗</Link>
        </div>
      </section>
    </main>
  );
}
