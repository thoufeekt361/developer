"use client";
import { FormEvent, useState } from "react";

export default function ContactForm({ email }: { email: string }) {
  const [sent, setSent] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const sender = String(data.get("senderEmail") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${sender}\n\n${message}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
  }
  return <form className="contact-form" onSubmit={handleSubmit}><h2>Send a message</h2><label>Your name<input name="name" placeholder="Enter your name" required /></label><label>Your email<input name="senderEmail" type="email" placeholder="you@example.com" required /></label><label>Your message<textarea name="message" rows={5} placeholder="Tell me a little about your idea..." required /></label><button className="button button-primary" type="submit">Send message ↗</button>{sent && <p className="form-note">Your email app should open with your message. If it doesn't, email me directly.</p>}<p className="form-note">This form uses your device's email application. No message is stored on a server.</p></form>;
}
