import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export const metadata = { title: "Projects | Thoufeek T." };

export default function ProjectsPage() {
  return (
    <section className="section-wrap page-section">
      <div className="page-intro"><p className="eyebrow">SOME THINGS I'VE BUILT</p><h1>My <span className="accent">projects.</span></h1><p className="lead">A selection of academic projects, experiments and applications I've worked on while learning and building.</p></div>
      <div className="project-grid project-grid-page">{projects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
      <p className="note">Note: Replace the demo repository and live-demo links in <code>lib/data.ts</code> with your actual project URLs before publishing.</p>
    </section>
  );
}
