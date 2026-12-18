import Link from "next/link";
export default function Footer() {
  const github = process.env.NEXT_PUBLIC_GITHUB || "https://github.com/your-username";
  const linkedin = process.env.NEXT_PUBLIC_LINKEDIN || "https://www.linkedin.com/in/your-profile";
  return <footer className="footer"><div className="section-wrap footer-inner"><Link className="brand" href="/">thoufeek<span>.</span></Link><p>Designed & built with curiosity. © {new Date().getFullYear()} Thoufeek T.</p><div className="footer-links"><a href={github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div></footer>;
}
