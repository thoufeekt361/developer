import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</p>
          <p className="intro-line">Hello, I'm</p>
          <h1>Thoufeek <span className="accent">T.</span></h1>
          <h2>Computer Science Student <br /><span className="muted"> & Aspiring ML Engineer</span></h2>
          <p className="hero-description">
            I build thoughtful digital experiences and explore the power of data and machine learning.
            I enjoy turning ideas into useful, user-friendly products.
          </p>
          <div className="button-row">
            <Link className="button button-primary" href="/projects">Explore my work <span>↗</span></Link>
            <Link className="button button-secondary" href="/contact">Contact me</Link>
          </div>
          <div className="hero-meta">
            <span>📍 Kerala, India</span><span>🎓 B.Tech Computer Science</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow" />
          <div className="profile-card">
            <div className="profile-top"><span className="mini-dot red" /><span className="mini-dot yellow" /><span className="mini-dot green" /><span className="code-label">developer.profile</span></div>
            <div className="avatar-placeholder">T<span>.</span></div>
            <p className="code-muted">const developer = {"{"}</p>
            <p className="code-line"><span>name:</span> "Thoufeek T.",</p>
            <p className="code-line"><span>focus:</span> "Machine Learning",</p>
            <p className="code-line"><span>building:</span> "Web & ML projects",</p>
            <p className="code-line"><span>learning:</span> "Every day"</p>
            <p className="code-muted">{"}"}</p>
            <div className="profile-bottom"><span className="pulse" /> Always learning. Always building.</div>
          </div>
          <div className="floating-tag tag-one">Python</div>
          <div className="floating-tag tag-two">Next.js</div>
          <div className="floating-tag tag-three">Machine Learning</div>
        </div>
      </section>

      <section className="stats-strip section-wrap">
        <div><strong>05+</strong><span>Projects & experiments</span></div>
        <div><strong>02</strong><span>Internship experiences</span></div>
        <div><strong>∞</strong><span>Curiosity to learn</span></div>
      </section>

      <section className="section-wrap section-block">
        <div className="section-heading">
          <div><p className="eyebrow">WHAT I DO</p><h2>Turning curiosity into <span className="accent">creation.</span></h2></div>
          <Link className="text-link" href="/about">More about me ↗</Link>
        </div>
        <div className="feature-grid">
          <article className="feature-card"><span className="feature-icon">⌘</span><h3>Web Development</h3><p>Building responsive, accessible interfaces and full-stack applications with modern web technologies.</p></article>
          <article className="feature-card"><span className="feature-icon">◈</span><h3>Machine Learning</h3><p>Exploring data preprocessing, model development and evaluation to solve practical problems.</p></article>
          <article className="feature-card"><span className="feature-icon">✳</span><h3>UI/UX Design</h3><p>Creating clean, intuitive user experiences with attention to usability and visual details.</p></article>
        </div>
      </section>

      <section className="section-wrap section-block">
        <div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Featured <span className="accent">projects.</span></h2></div><Link className="text-link" href="/projects">View all projects ↗</Link></div>
        <div className="project-grid">{projects.slice(0, 3).map((project) => <ProjectCard key={project.title} project={project} />)}</div>
      </section>
      <section className="cta section-wrap"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let's build something <span className="accent">meaningful.</span></h2><Link className="button button-primary" href="/contact">Get in touch ↗</Link></section>
    </>
  );
}
