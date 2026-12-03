import { Briefcase, Code2, ExternalLink, FileText, Guitar, PlayCircle, Smartphone } from "lucide-react";
import cartoonAvatar from "../assets/alex-cartoon-avatar.jpg";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-badge">
          <span className="pulse-dot" />
          <span>Computer Engineering Tech @ Algonquin • Ottawa, ON</span>
        </div>

        <h1>
          Hi, I&apos;m <span className="gradient-text">Alex Vu</span>
        </h1>

        <p className="hero-role">
          &gt; Software Developer &bull; Mobile &amp; Full-Stack Builder &bull; Acoustic Guitarist
        </p>

        <p className="hero-description">
          I engineer Android apps, full-stack cloud platforms, and AI-powered tools—including{" "}
          <strong>RiffAlong</strong> on Google Play—while sharing fingerstyle acoustic guitar covers
          on YouTube.
        </p>

        <div className="terminal-snippet">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="dot-red" />
              <span className="dot-yellow" />
              <span className="dot-green" />
            </div>
            <span>alex@ottawa: ~/portfolio</span>
          </div>
          <div className="terminal-body">
            <div>
              <span className="t-cmd">$</span> cat profile.json
            </div>
            <div>
              &#123; <span className="t-key">&quot;role&quot;</span>:{" "}
              <span className="t-str">&quot;Software Developer&quot;</span>,{" "}
              <span className="t-key">&quot;featured_app&quot;</span>:{" "}
              <span className="t-str">&quot;RiffAlong (Google Play)&quot;</span>,
            </div>
            <div>
              &nbsp;&nbsp;<span className="t-key">&quot;languages&quot;</span>:{" "}
              <span className="t-str">[&quot;Java&quot;, &quot;Kotlin&quot;, &quot;Python&quot;, &quot;C++&quot;, &quot;JS&quot;]</span>,{" "}
              <span className="t-key">&quot;bilingual&quot;</span>:{" "}
              <span className="t-str">&quot;EN / FR&quot;</span> &#125;
            </div>
          </div>
        </div>

        <div className="hero-buttons">
          <a href="#riffalong" className="btn primary">
            <Smartphone size={18} />
            Explore RiffAlong
          </a>
          <a href="#music" className="btn secondary">
            <Guitar size={18} />
            Watch Guitar Studio
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/Alexvu31"
            target="_blank"
            rel="noreferrer"
            className="social-pill"
          >
            <Code2 size={15} />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/alex-vu-595382102/"
            target="_blank"
            rel="noreferrer"
            className="social-pill"
          >
            <Briefcase size={15} />
            LinkedIn
          </a>
          <a
            href="https://www.youtube.com/@alexvu3781"
            target="_blank"
            rel="noreferrer"
            className="social-pill"
          >
            <PlayCircle size={15} />
            @alexvu3781
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=riff.along.app"
            target="_blank"
            rel="noreferrer"
            className="social-pill"
          >
            <ExternalLink size={15} />
            Google Play
          </a>
          <a
            href="/Alex-Vu-Resume.docx"
            download="Alex-Vu-Resume.docx"
            className="social-pill"
          >
            <FileText size={15} />
            Resume
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="avatar-frame">
          <img
            src={cartoonAvatar}
            alt="Alex Vu cartoon developer avatar with headphones and guitar"
            className="avatar-img"
          />
          <div className="avatar-floating-tag">
            <span className="pulse-dot" />
            <span>Code &amp; Acoustic Strings</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
