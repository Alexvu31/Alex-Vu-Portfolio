import { GraduationCap } from "lucide-react";

function Education() {
  return (
    <section id="education" className="section section-elevated">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-kicker">
            <GraduationCap size={14} />
            Academic Background
          </span>
          <h2>Education</h2>
        </div>

        <div className="edu-grid">
          <article className="edu-card">
            <span className="exp-badge">09.2024 – 12.2026</span>
            <h3>Computer Engineering Technology</h3>
            <h4>Algonquin College • Ottawa, ON</h4>
            <p>
              Focused on software development, data structures, databases, web &amp; mobile
              development, software design and testing, embedded systems, Linux/QNX, and enterprise
              Java.
            </p>
          </article>

          <article className="edu-card">
            <span className="exp-badge">09.2014 – 06.2017</span>
            <h3>Bachelor of Engineering, Civil</h3>
            <h4>Carleton University • Ottawa, ON</h4>
            <p>
              Built strong analytical and engineering fundamentals in CAD tools, GIS, digital
              surveying, engineering modeling, calculus, linear algebra, and physics.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Education;
