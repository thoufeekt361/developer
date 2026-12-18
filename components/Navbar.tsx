"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [{ href: "/", label: "Home" }, { href: "/about", label: "About" }, { href: "/projects", label: "Projects" }, { href: "/skills", label: "Skills" }, { href: "/contact", label: "Contact" }];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav section-wrap">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>thoufeek<span>.</span></Link>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
        <div className={`nav-links ${open ? "nav-open" : ""}`}>
          {links.map((link) => <Link key={link.href} href={link.href} className={pathname === link.href ? "nav-active" : ""} onClick={() => setOpen(false)}>{link.label}</Link>)}
          <Link className="nav-cta" href="/contact" onClick={() => setOpen(false)}>Let's talk ↗</Link>
        </div>
      </nav>
    </header>
  );
}
