import { Terminal } from "lucide-react";

function About() {
  return (
    <section id="about" className="section section-elevated">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-kicker">
            <Terminal size={14} />
            whoami
          </span>
          <h2>About Me</h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p>
              I&apos;m a Computer Engineering Technology student at Algonquin College (09.2024 – 12.2026)
              with a prior Bachelor of Engineering in Civil Engineering from Carleton University. That
              engineering foundation shapes how I design, test, and debug full-stack web apps, mobile
              software, and embedded systems.
            </p>

            <p>
              I enjoy leading teams and shipping practical software—from serving as a 3-time Class
              Representative and Capstone Team Lead for the Ottawa Food Bank, to winning 1st place at
              the CIPS/IBM Hackathon and 2nd place at an AWS CI/CD Hackathon.
            </p>

            <p>
              When I&apos;m not coding or red-teaming AI pipelines, you&apos;ll find me arranging
              fingerstyle acoustic guitar covers or building music-tech tools like RiffAlong. I&apos;m
              also fluent in both English and French (oral, reading, and writing).
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-item">
              <span>Location</span>
              <strong>Ottawa, Ontario, Canada</strong>
            </div>

            <div className="about-card-item">
              <span>Languages Spoken</span>
              <strong>English &amp; French (Fluent)</strong>
            </div>

            <div className="about-card-item">
              <span>Hackathon Wins</span>
              <strong>1st Place CIPS/IBM &bull; 2nd Place AWS CI/CD</strong>
            </div>

            <div className="about-card-item">
              <span>Leadership</span>
              <strong>3x Class Rep &bull; Capstone Team Lead</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
