import Link from "next/link";

export const metadata = { title: "About | Thoufeek T." };

export default function AboutPage() {
  return (
    <section className="section-wrap page-section">
      <div className="page-intro"><p className="eyebrow">A LITTLE INTRODUCTION</p><h1>About <span className="accent">me.</span></h1><p className="lead">A curious Computer Science student who loves learning, building and solving problems with technology.</p></div>
      <div className="about-layout">
        <div className="about-main">
          <h2>My journey</h2>
          <p>I am a third-year B.Tech Computer Science student at Carmel College of Engineering and Technology, Alappuzha. I am interested in technology, software development and the ways intelligent systems can solve real-world problems.</p>
          <p>My learning journey includes full-stack web development, UI/UX design and machine learning. I enjoy working on practical projects, learning new tools and improving my problem-solving skills through hands-on experience.</p>
          <p>My current career focus is Machine Learning. I am working towards strengthening my foundations in Python, mathematics, data handling and machine learning algorithms while continuing to build software projects.</p>
          <h2 className="sub-heading">Education</h2>
          <div className="timeline-item"><span className="timeline-dot" /><div><span className="small-label">CURRENT · B.TECH</span><h3>Computer Science and Engineering</h3><p>Carmel College of Engineering and Technology, Alappuzha</p></div></div>
          <h2 className="sub-heading">Experience</h2>
          <div className="timeline-item"><span className="timeline-dot" /><div><span className="small-label">1 MONTH</span><h3>Full Stack Development Intern</h3><p>ICT Academy of Kerala</p></div></div>
          <div className="timeline-item"><span className="timeline-dot" /><div><span className="small-label">1 WEEK</span><h3>UI/UX and Web Development Intern</h3><p>Retechnox Technologies LLP</p></div></div>
        </div>
        <aside className="about-aside"><div className="aside-card"><span className="feature-icon">✦</span><h3>What drives me</h3><p>Curiosity, continuous learning, meaningful projects and the opportunity to make technology useful for people.</p><div className="tag-list"><span>Problem solving</span><span>Learning</span><span>Teamwork</span><span>Creativity</span></div></div><div className="aside-card"><h3>Currently focusing on</h3><ul className="check-list"><li>Python programming</li><li>Mathematics for ML</li><li>Machine learning algorithms</li><li>Data preprocessing</li><li>Building practical projects</li></ul></div></aside>
      </div>
      <div className="bottom-link"><Link className="button button-primary" href="/projects">Explore my projects ↗</Link></div>
    </section>
  );
}
