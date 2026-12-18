import { skillGroups } from "@/lib/data";

export const metadata = { title: "Skills | Thoufeek T." };

export default function SkillsPage() {
  const mulearnUrl = process.env.NEXT_PUBLIC_MULEARN_PROFILE || "https://mulearn.org/";
  return (
    <section className="section-wrap page-section">
      <div className="page-intro"><p className="eyebrow">TOOLS OF MY TRADE</p><h1>Skills & <span className="accent">technologies.</span></h1><p className="lead">Technologies I have worked with and concepts I am continuously learning.</p></div>
      <div className="skills-grid">
        {skillGroups.map((group) => <article className="skill-card" key={group.title}><div className="skill-card-head"><span className="feature-icon">{group.icon}</span><h2>{group.title}</h2></div><div className="tag-list skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}
      </div>
      <section className="mulearn-section">
        <div><p className="eyebrow">COMMUNITY PROFILE</p><h2>My <span className="accent">μLearn</span> profile</h2><p className="muted-text">Explore my learning activity and community profile on μLearn.</p><a className="button button-primary" href={mulearnUrl} target="_blank" rel="noreferrer">Visit μLearn profile ↗</a></div>
        <div className="mulearn-embed"><div className="embed-top"><span className="mini-dot red" /><span className="mini-dot yellow" /><span className="mini-dot green" /><span className="code-label">μLearn profile card</span></div><div className="embed-content"><div className="mulearn-mark">μ</div><h3>μLearn Community</h3><p>Add your official μLearn profile card embed here.</p><a href={mulearnUrl} target="_blank" rel="noreferrer">Open profile ↗</a><p className="embed-help">To embed the actual card, replace this placeholder with the iframe/embed code provided by your μLearn profile.</p></div></div>
      </section>
    </section>
  );
}
