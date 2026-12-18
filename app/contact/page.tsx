import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact | Thoufeek T." };

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_EMAIL || "your.email@example.com";
  const github = process.env.NEXT_PUBLIC_GITHUB || "https://github.com/your-username";
  const linkedin = process.env.NEXT_PUBLIC_LINKEDIN || "https://www.linkedin.com/in/your-profile";
  return (
    <section className="section-wrap page-section">
      <div className="page-intro"><p className="eyebrow">LET'S CONNECT</p><h1>Get in <span className="accent">touch.</span></h1><p className="lead">Have an opportunity, collaboration or just want to say hello? I'd be happy to hear from you.</p></div>
      <div className="contact-layout">
        <div className="contact-info"><h2>Let's talk.</h2><p className="muted-text">I'm open to connecting with developers, designers, mentors and people working on interesting ideas.</p>
          <a className="contact-method" href={`mailto:${email}`}><span>✉</span><div><small>EMAIL</small><strong>{email}</strong></div><b>↗</b></a>
          <a className="contact-method" href={github} target="_blank" rel="noreferrer"><span>⌘</span><div><small>GITHUB</small><strong>View my repositories</strong></div><b>↗</b></a>
          <a className="contact-method" href={linkedin} target="_blank" rel="noreferrer"><span>in</span><div><small>LINKEDIN</small><strong>Connect professionally</strong></div><b>↗</b></a>
        </div>
        <ContactForm email={email} />
      </div>
    </section>
  );
}
