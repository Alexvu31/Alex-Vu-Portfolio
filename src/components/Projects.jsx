import { Code2, ExternalLink, FolderGit2 } from "lucide-react";

const projects = [
  {
    title: "RiffAlong — Guitar Music Transposer",
    description:
      "Android app deployed on Google Play backed by a FastAPI service running Librosa CQT chroma with beat-synchronous framing and Viterbi decoding, trained with Sonic Visualizer .lab chord files.",
    technologies: ["Kotlin", "Android Studio", "FastAPI", "Librosa", "Python", "Azure"],
    github: "https://github.com/Alexvu31/RiffAlong",
    demo: "https://play.google.com/store/apps/details?id=riff.along.app",
    demoLabel: "Google Play"
  },
  {
    title: "Ottawa Food Bank — Wrap Around Support Dashboard",
    description:
      "Full-stack capstone web app improving data compilation workflows for the Ottawa Food Bank. Includes form submissions, success stories, challenges, audit log, admin panel, and MSAL/Google Direct Auth.",
    technologies: ["React", "Node.js", "Tailwind CSS", "MySQL", "Microsoft Azure", "Power BI"],
    github: "https://github.com/LBaas2/Wrap-Around-Support-Initiative-Data-Dashboard",
    demo: null
  },
  {
    title: "AI Security Chatbot (AWS CI/CD 2nd Place)",
    description:
      "Local multi-document AI chatbot with a RAG pipeline and integrated security & chaos testing dashboard. Awarded 2nd place at an AWS CI/CD hackathon for red-teaming the Ollama PDF-parsing chatbot.",
    technologies: ["React", "Flask", "Ollama", "RAG", "ChromaDB", "Python"],
    github: "https://github.com/CanadaDevOpsCommunity2025/DevOps-For-Gen-AI--Ottawa-2026--Team-1-The-Hallucinators",
    demo: null
  },
  {
    title: "Bob Logbook (CIPS/IBM 1st Place)",
    description:
      "Awarded 1st place at the CIPS/IBM hackathon: an application that captures every IBM Bob session into a git shadowbranch anyone can read, browse and build on in real time or asynchronously.",
    technologies: ["Hackathon Winner", "Shadow Branch", "IBM Bob"],
    github: "https://github.com/Alexvu31/Minhnions-IBM-Hackathon",
    demo: null
  },
  {
    title: "Structural — Civil Engineering DSL Compiler",
    description:
      "A compiler for a Prolog-based domain-specific language targeting civil engineering, featuring reader, scanner, parser, coder, and writer stages.",
    technologies: ["C", "Compilers", "Prolog", "DSL", "Visual Studio"],
    github: "https://github.com/wwwportal/Structural",
    demo: null
  },
  {
    title: "Bouncer Management System",
    description:
      "A Jakarta EE enterprise application featuring JSF pages, JPA persistence, REST services, authentication, and database integration.",
    technologies: ["Java", "Jakarta EE", "JSF", "JPA", "REST"],
    github: "https://github.com/JCoakeley/CST8128-Assignment-2",
    demo: null
  },
  {
    title: "Smart Room Automation",
    description:
      "An Arduino-based environmental monitoring and automation system using I2C sensors, displays, LEDs, a motor, and Node-RED.",
    technologies: ["Arduino", "C++", "I2C", "Sensors", "Node-RED"],
    github: "https://github.com/Alexvu31/Arduino-Smart-Room",
    demo: null
  },
  {
    title: "Inventory Management & QubitTouchdown",
    description:
      "Desktop and game software projects: a C++ Nana GUI inventory manager with JSON persistence, and an interactive Java card game backed by SQLite.",
    technologies: ["C++", "Nana GUI", "Java", "SQLite", "JSON"],
    github: "https://github.com/Alexvu31/Inventory-Management-System",
    demo: null
  }
];

function Projects() {
  return (
    <section id="projects" className="section section-elevated">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-kicker">
            <FolderGit2 size={14} />
            Selected Builds
          </span>
          <h2>Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div>
                <div className="project-top">
                  <span className="project-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <Code2 size={14} />
                      GitHub
                    </a>
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        <ExternalLink size={14} />
                        {project.demoLabel || "Live"}
                      </a>
                    )}
                  </div>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>

              <div className="project-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
