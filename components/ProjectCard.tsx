import type { Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className={`project-art ${project.theme}`}><span className="project-number">{project.number}</span><span className="project-symbol">{project.symbol}</span><span className="project-art-label">{project.category}</span></div>
      <div className="project-content"><div className="project-title-row"><h3>{project.title}</h3><span className="project-arrow">↗</span></div><p>{project.description}</p><div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="project-links"><a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo ↗</a>}</div></div>
    </article>
  );
}
