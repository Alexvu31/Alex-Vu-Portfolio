import { Mail } from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-kicker">
            <Mail size={14} />
            Let&apos;s Connect
          </span>
          <h2>Contact Me</h2>
          <p className="section-subtitle">
            Based in Ottawa, ON (bilingual EN/FR). Always open to software engineering roles,
            collaborations, or chatting about guitar and music tech.
          </p>
        </div>

        <div className="contact-links">
          <a href="mailto:alexvu31@hotmail.com" className="contact-card">
            <span>Personal Email</span>
            <strong>alexvu31@hotmail.com</strong>
          </a>

          <a href="mailto:Vu000118@algonquinlive.com" className="contact-card">
            <span>College Email</span>
            <strong>Vu000118@algonquinlive.com</strong>
          </a>

          <a
            href="https://github.com/Alexvu31"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span>GitHub</span>
            <strong>github.com/Alexvu31</strong>
          </a>

          <a
            href="https://www.linkedin.com/in/alex-vu-595382102/"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span>LinkedIn</span>
            <strong>Connect on LinkedIn</strong>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
